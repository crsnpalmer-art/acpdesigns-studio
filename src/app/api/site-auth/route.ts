import { NextResponse } from "next/server";
import {
  createSiteSessionToken,
  isSitePasswordConfigured,
  SITE_COOKIE_NAME,
  verifySitePassword,
} from "@/lib/site-auth";

export async function POST(request: Request) {
  if (!isSitePasswordConfigured()) {
    return NextResponse.json(
      { error: "Site password is not configured on this deployment." },
      { status: 503 },
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    if (typeof body.password === "string") {
      password = body.password;
    }
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const valid = await verifySitePassword(password);
  if (!valid) {
    return NextResponse.json(
      { error: "Incorrect password. Please try again." },
      { status: 401 },
    );
  }

  const token = await createSiteSessionToken();
  if (!token) {
    return NextResponse.json({ error: "Unable to create session." }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true });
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
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SITE_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
