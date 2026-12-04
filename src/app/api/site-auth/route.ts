import { NextResponse } from "next/server";
import {
  createSiteSessionToken,
  isSitePasswordConfigured,
  SITE_COOKIE_NAME,
  verifySitePassword,
} from "@/lib/site-auth";

const MAX_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// Per-isolate failed-attempt tracker to slow automated password guessing.
const attempts = new Map<string, { count: number; resetAt: number }>();

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const entry = attempts.get(clientKey);
  if (!entry || now >= entry.resetAt) return false;
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(clientKey: string): void {
  const now = Date.now();
  const entry = attempts.get(clientKey);
  if (!entry || now >= entry.resetAt) {
    attempts.set(clientKey, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailures(clientKey: string): void {
  attempts.delete(clientKey);
}

export async function POST(request: Request) {
  if (!isSitePasswordConfigured()) {
    return NextResponse.json(
      { error: "Site password is not configured on this deployment." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { error: "Too many incorrect attempts. Please wait 15 minutes and try again." },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": "900",
        },
      },
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    if (typeof body.password === "string") {
      password = body.password;
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const valid = await verifySitePassword(password);
  if (!valid) {
    recordFailure(clientKey);
    return NextResponse.json(
      { error: "Incorrect password. Please try again." },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  clearFailures(clientKey);
  const token = await createSiteSessionToken();
  if (!token) {
    return NextResponse.json(
      { error: "Unable to create session." },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }

  const response = NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
  response.cookies.set(SITE_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
  response.cookies.set(SITE_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
