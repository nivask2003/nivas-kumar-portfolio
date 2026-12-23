import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "nivas_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getConfiguredPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "";
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    getConfiguredPassword() ||
    process.env.CHAT_SESSION_SECRET?.trim() ||
    ""
  );
}

export function isAdminPasswordConfigured(): boolean {
  return getConfiguredPassword().length > 0;
}

/** Constant-time password comparison via SHA-256 digests so buffer lengths never leak. */
export function verifyAdminPassword(candidate: string): boolean {
  const configured = getConfiguredPassword();
  if (!configured || !candidate) return false;

  const a = crypto.createHash("sha256").update(candidate).digest();
  const b = crypto.createHash("sha256").update(configured).digest();
  return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("ADMIN_PASSWORD is not configured.");
  }
  const expiresAt = (Date.now() + SESSION_TTL_MS).toString();
  const sig = crypto
    .createHmac("sha256", secret)
    .update(`nivas_admin:${expiresAt}`)
    .digest("hex");
  return `${expiresAt}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token || !token.includes(".")) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const [expiresStr, sig] = token.split(".");
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now() || !sig) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`nivas_admin:${expiresStr}`)
    .digest("hex");

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminPasswordConfigured()) return false;
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
