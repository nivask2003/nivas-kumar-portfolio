import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIp,
  sanitizeText,
  validateLeadPayload,
} from "@/lib/chatSecurity";
import { persistAndNotifyLead } from "@/lib/leads";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid form submission payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const obj = body as Record<string, unknown>;
  if (sanitizeText(obj.botcheck, 40).length > 0) {
    return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
  }

  const ip = getClientIp(request);
  const rate = await checkRateLimit(`blog_hire:${ip}`, 600_000, 5);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many enquiries sent recently. Please try again shortly.",
      },
      { status: 429 }
    );
  }

  const validated = validateLeadPayload({
    name: obj.name,
    contact: obj.email,
    service: obj.service,
    budget: "Via Blog Hire Sidebar",
    timeline: "Flexible",
    message: obj.message,
    consentConfirmed: true,
  });

  if (!validated.valid || !validated.data) {
    return NextResponse.json(
      { ok: false, error: validated.error || "Please complete all fields." },
      { status: 400 }
    );
  }

  const result = await persistAndNotifyLead(validated.data);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        stored: result.stored,
        emailed: result.emailed,
        error:
          result.error ||
          "Could not deliver your enquiry via server email right now.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      stored: result.stored,
      emailed: result.emailed,
    },
    { status: 200 }
  );
}
