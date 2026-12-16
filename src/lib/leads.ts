import { SITE_CONFIG } from "@/data/site";
import type { ValidatedLeadPayload } from "./chatSecurity";

export interface LeadSaveResult {
  ok: boolean;
  stored: boolean;
  emailed: boolean;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function storeLeadInSupabase(
  lead: ValidatedLeadPayload
): Promise<{ ok: boolean; error?: string }> {
  const supabaseUrl = (
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    ""
  ).replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    return {
      ok: false,
      error: "Supabase lead database environment variables are not configured.",
    };
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        contact_raw: lead.contactRaw,
        service: lead.service,
        budget: lead.budget,
        timeline: lead.timeline,
        message: lead.message,
        source: "nivas-ai-chat",
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      return {
        ok: false,
        error: `Supabase insert failed (${response.status}): ${errBody.slice(0, 140)}`,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to connect to Supabase.",
    };
  }
}

async function sendLeadEmailWithResend(
  lead: ValidatedLeadPayload
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.LEAD_TO_EMAIL?.trim() || SITE_CONFIG.email;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "Nivas AI <onboarding@resend.dev>";

  if (!apiKey) {
    return {
      ok: false,
      error: "RESEND_API_KEY environment variable is not configured.",
    };
  }

  const subject = `[Nivas AI Lead] ${lead.service} — ${lead.name}`;
  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:#0B0C10;color:#F3F4F6;padding:24px;border-radius:12px;max-width:600px;">
      <p style="margin:0 0 8px;color:#FF6B1A;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;">New Portfolio Lead via Nivas AI</p>
      <h2 style="margin:0 0 18px;font-size:20px;color:#FFFFFF;">${escapeHtml(lead.service)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;color:#9CA3AF;width:120px;">Name</td><td style="padding:8px 0;color:#FFFFFF;font-weight:600;">${escapeHtml(lead.name)}</td></tr>
        <tr><td style="padding:8px 0;color:#9CA3AF;">Contact</td><td style="padding:8px 0;color:#FFFFFF;">${escapeHtml(lead.contactRaw)}</td></tr>
        <tr><td style="padding:8px 0;color:#9CA3AF;">Service</td><td style="padding:8px 0;color:#FFFFFF;">${escapeHtml(lead.service)}</td></tr>
        <tr><td style="padding:8px 0;color:#9CA3AF;">Budget</td><td style="padding:8px 0;color:#FFFFFF;">${escapeHtml(lead.budget)}</td></tr>
        <tr><td style="padding:8px 0;color:#9CA3AF;">Timeline</td><td style="padding:8px 0;color:#FFFFFF;">${escapeHtml(lead.timeline)}</td></tr>
      </table>
      <div style="margin-top:16px;padding:14px;background:#12141C;border:1px solid rgba(255,255,255,0.1);border-radius:8px;">
        <p style="margin:0 0 6px;color:#9CA3AF;font-size:12px;text-transform:uppercase;">Project Requirements</p>
        <p style="margin:0;color:#E5E7EB;line-height:1.5;white-space:pre-wrap;">${escapeHtml(lead.message)}</p>
      </div>
    </div>
  `.trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        ...(lead.email ? { reply_to: lead.email } : {}),
        subject,
        html,
        text: [
          `New Lead via Nivas AI`,
          `Name: ${lead.name}`,
          `Contact: ${lead.contactRaw}`,
          `Service: ${lead.service}`,
          `Budget: ${lead.budget}`,
          `Timeline: ${lead.timeline}`,
          `Message: ${lead.message}`,
        ].join("\n"),
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      return {
        ok: false,
        error: `Resend failed (${response.status}): ${errBody.slice(0, 140)}`,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : "Failed to send email via Resend.",
    };
  }
}

/** Saves lead to Supabase AND sends notification email via Resend; confirms success only when both succeed. */
export async function persistAndNotifyLead(
  lead: ValidatedLeadPayload
): Promise<LeadSaveResult> {
  const [dbResult, emailResult] = await Promise.all([
    storeLeadInSupabase(lead),
    sendLeadEmailWithResend(lead),
  ]);

  const ok = dbResult.ok && emailResult.ok;
  const errors = [
    !dbResult.ok ? dbResult.error : null,
    !emailResult.ok ? emailResult.error : null,
  ].filter(Boolean);

  return {
    ok,
    stored: dbResult.ok,
    emailed: emailResult.ok,
    ...(errors.length > 0 ? { error: errors.join(" | ") } : {}),
  };
}
