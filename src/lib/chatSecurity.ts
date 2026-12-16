import crypto from "node:crypto";
import { CHAT_LIMITS } from "./chatConfig";

export interface ChatTurnInput {
  role: "user" | "model";
  text: string;
}

export interface ValidatedLeadPayload {
  name: string;
  email: string | null;
  phone: string | null;
  contactRaw: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  consentConfirmed: boolean;
}

interface RateBucket {
  timestamps: number[];
}

const globalRateStore = globalThis as typeof globalThis & {
  __nivasAiRateStore?: Map<string, RateBucket>;
  __nivasAiSecret?: string;
};

function getRateStore(): Map<string, RateBucket> {
  if (!globalRateStore.__nivasAiRateStore) {
    globalRateStore.__nivasAiRateStore = new Map();
  }
  return globalRateStore.__nivasAiRateStore;
}

function getSessionSecret(): string {
  const configured = process.env.CHAT_SESSION_SECRET?.trim();
  if (configured) return configured;

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    return crypto.createHash("sha256").update(geminiKey).digest("hex");
  }

  if (!globalRateStore.__nivasAiSecret) {
    globalRateStore.__nivasAiSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalRateStore.__nivasAiSecret;
}

/** Issues a short-lived signed timestamp token on widget load to verify non-bot timing. */
export function issueSessionChallenge(): string {
  const issuedAt = Date.now().toString();
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(issuedAt)
    .digest("hex")
    .slice(0, 24);
  return `${issuedAt}.${sig}`;
}

export function verifySessionChallenge(token: unknown): boolean {
  if (typeof token !== "string" || !token.includes(".")) return false;
  const [issuedAtStr, sig] = token.split(".");
  const issuedAt = Number(issuedAtStr);
  if (!Number.isFinite(issuedAt) || !sig) return false;

  const expected = crypto
    .createHmac("sha256", getSessionSecret())
    .update(issuedAtStr)
    .digest("hex")
    .slice(0, 24);

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  const ageMs = Date.now() - issuedAt;
  // Require at least 800ms since session started and reject tokens older than 12 hours.
  return ageMs >= 800 && ageMs <= 12 * 3_600_000;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

/** Sliding-window limiter: uses Upstash Redis REST when configured, else atomic in-memory Map. */
export async function checkRateLimit(
  bucketKey: string,
  windowMs: number,
  maxRequests: number
): Promise<{ allowed: boolean; remaining: number }> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken) {
    try {
      const key = `nivas_ai:${bucketKey}`;
      const windowSec = Math.ceil(windowMs / 1000);
      const res = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, windowSec, "NX"],
        ]),
        cache: "no-store",
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const count = Number(data[0]?.result ?? 1);
        return {
          allowed: count <= maxRequests,
          remaining: Math.max(0, maxRequests - count),
        };
      }
    } catch {
      // Fall through cleanly to in-memory limiter if Upstash is temporarily unreachable.
    }
  }

  const now = Date.now();
  const store = getRateStore();
  const entry = store.get(bucketKey) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < windowMs);

  if (entry.timestamps.length >= maxRequests) {
    store.set(bucketKey, entry);
    return { allowed: false, remaining: 0 };
  }

  entry.timestamps.push(now);
  store.set(bucketKey, entry);
  return { allowed: true, remaining: Math.max(0, maxRequests - entry.timestamps.length) };
}

export function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

export function sanitizeHistory(raw: unknown): ChatTurnInput[] {
  if (!Array.isArray(raw)) return [];

  const sliced = raw.slice(-CHAT_LIMITS.maxHistoryMessages);
  const cleaned: ChatTurnInput[] = [];

  for (const item of sliced) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const text = sanitizeText(
      (item as { text?: unknown }).text,
      CHAT_LIMITS.maxHistoryItemLength
    );
    if ((role !== "user" && role !== "model") || text.length === 0) continue;

    // Skip leading assistant turns so conversation always starts with a user turn.
    if (cleaned.length === 0 && role === "model") continue;

    const prev = cleaned[cleaned.length - 1];
    if (prev && prev.role === role) {
      prev.text = `${prev.text}\n${text}`.slice(
        0,
        CHAT_LIMITS.maxHistoryItemLength
      );
    } else {
      cleaned.push({ role, text });
    }
  }

  // Current user message is appended next; avoid consecutive trailing user turns.
  if (cleaned[cleaned.length - 1]?.role === "user") {
    cleaned.pop();
  }

  return cleaned;
}

const CONSENT_AFFIRMATION_REGEX =
  /\b(yes|yeah|yep|yup|sure|ok|okay|confirm|confirmed|proceed|go ahead|submit|send|send it|please do|do it|seri|aama|aamam|podu|anuppu)\b|ஆம்|சரி|அனுப்பு/i;

export function hasExplicitUserConsent(
  latestMessage: string,
  consentFromButton?: boolean
): boolean {
  if (consentFromButton === true) return true;
  return CONSENT_AFFIRMATION_REGEX.test(latestMessage);
}

export function validateLeadPayload(raw: unknown): {
  valid: boolean;
  data?: ValidatedLeadPayload;
  error?: string;
} {
  if (!raw || typeof raw !== "object") {
    return { valid: false, error: "Invalid lead details." };
  }

  const obj = raw as Record<string, unknown>;
  const name = sanitizeText(obj.name, 80);
  const contactRaw = sanitizeText(obj.contact ?? obj.email ?? obj.phone, 120);
  const service = sanitizeText(obj.service, 80);
  const budget = sanitizeText(obj.budget, 60) || "Not specified";
  const timeline = sanitizeText(obj.timeline, 60) || "Not specified";
  const message = sanitizeText(obj.message, 500);
  const consentConfirmed = obj.consentConfirmed === true;

  if (name.length < 2) {
    return { valid: false, error: "Visitor name must be at least 2 characters." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = contactRaw.replace(/[^\d]/g, "");

  let email: string | null = null;
  let phone: string | null = null;

  // Support either email or phone (or both separated by comma/space).
  const emailMatch = contactRaw.match(/[^\s,;]+@[^\s,;]+\.[^\s,;]+/);
  if (emailMatch && emailRegex.test(emailMatch[0])) {
    email = emailMatch[0];
  }
  if (phoneDigits.length >= 7 && phoneDigits.length <= 15) {
    phone = contactRaw.replace(/[^+\d\s-]/g, "").trim() || phoneDigits;
  }

  if (!email && !phone) {
    return {
      valid: false,
      error: "Please provide a valid email address or phone number.",
    };
  }

  if (service.length < 2) {
    return { valid: false, error: "Please specify which service is needed." };
  }

  if (message.length < 5) {
    return {
      valid: false,
      error: "Please include a brief description of the project requirements.",
    };
  }

  if (!consentConfirmed) {
    return {
      valid: false,
      error: "Explicit visitor confirmation is required before saving the lead.",
    };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      phone,
      contactRaw,
      service,
      budget,
      timeline,
      message,
      consentConfirmed,
    },
  };
}

/** Optional Google reCAPTCHA verification if CHAT_RECAPTCHA_SECRET_KEY is configured on server. */
export async function verifyRecaptchaIfConfigured(
  token: unknown
): Promise<{ ok: boolean; error?: string }> {
  const secret = process.env.CHAT_RECAPTCHA_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true };
  }
  if (typeof token !== "string" || token.trim().length === 0) {
    return { ok: false, error: "reCAPTCHA verification is required to save your enquiry." };
  }

  try {
    const params = new URLSearchParams({
      secret,
      response: token.trim(),
    });
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
      cache: "no-store",
    });

    if (!res.ok) {
      return { ok: false, error: "Could not verify reCAPTCHA right now." };
    }
    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return { ok: false, error: "reCAPTCHA check failed. Please try again." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "reCAPTCHA verification timed out." };
  }
}
