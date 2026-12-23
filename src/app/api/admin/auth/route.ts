import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isAdminAuthenticated,
  isAdminPasswordConfigured,
  verifyAdminPassword,
} from "@/lib/adminAuth";
import { checkRateLimit, getClientIp, sanitizeText } from "@/lib/chatSecurity";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = isAdminPasswordConfigured();
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ configured, authenticated }, { status: 200 });
}

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0]?.trim() === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

export async function POST(request: Request) {
  if (!isAdminPasswordConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "ADMIN_PASSWORD is not set in environment variables (.env / Vercel Settings).",
      },
      { status: 503 }
    );
  }

  const ip = getClientIp(request);
  const rate = await checkRateLimit(`admin_login:${ip}`, 900_000, 10);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many login attempts. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request JSON." },
      { status: 400 }
    );
  }

  const password = sanitizeText((body as { password?: unknown })?.password, 200);
  if (!verifyAdminPassword(password)) {
    return NextResponse.json(
      { ok: false, error: "Incorrect admin password." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken();
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return response;
}

export async function DELETE(request: Request) {
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });
  return response;
}
