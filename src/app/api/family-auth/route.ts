import { NextResponse } from "next/server";
import {
  createFamilySessionToken,
  FAMILY_COOKIE_NAME,
  isFamilyPasswordConfigured,
  verifyFamilyPassword,
} from "@/lib/family-auth";

export async function POST(request: Request) {
  if (!isFamilyPasswordConfigured()) {
    return NextResponse.json(
      {
        error:
          "Family archive access is not configured yet. Set FAMILY_TREE_PASSWORD in the environment.",
      },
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

  if (!verifyFamilyPassword(password)) {
    return NextResponse.json(
      { error: "That password didn’t match. Try again or ask Carson for access." },
      { status: 401 },
    );
  }

  const token = createFamilySessionToken();
  if (!token) {
    return NextResponse.json({ error: "Unable to create session." }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(FAMILY_COOKIE_NAME, token, {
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
  response.cookies.set(FAMILY_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
