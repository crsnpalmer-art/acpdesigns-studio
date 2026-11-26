import { NextResponse, type NextRequest } from "next/server";
import { hasValidSiteSession, SITE_COOKIE_NAME } from "@/lib/site-auth";

const PUBLIC_PATHS = new Set([
  "/unlock",
  "/api/site-auth",
  "/favicon.ico",
  "/apple-icon",
  "/manifest.webmanifest",
  "/robots.txt",
  "/studio/acp-logo-light.png",
  "/studio/acp-logo-ink.png",
]);

function isPublicPath(pathname: string): boolean {
  if (pathname.startsWith("/_next/")) return true;
  if (PUBLIC_PATHS.has(pathname)) return true;
  return false;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const sessionCookie = request.cookies.get(SITE_COOKIE_NAME)?.value;
  const unlocked = await hasValidSiteSession(sessionCookie);

  if (pathname === "/unlock") {
    if (unlocked) {
      const nextParam = request.nextUrl.searchParams.get("next") || "/";
      const safeNext =
        nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/";
      return NextResponse.redirect(new URL(safeNext, request.url));
    }
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  if (unlocked) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const unlockUrl = new URL("/unlock", request.url);
  const destination = `${pathname}${search}`;
  if (destination && destination !== "/") {
    unlockUrl.searchParams.set("next", destination);
  }
  const response = NextResponse.redirect(unlockUrl);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
