import { NextResponse, type NextRequest } from "next/server";
import { hasValidSiteSession, SITE_COOKIE_NAME } from "@/lib/site-auth";

const PROTECTED_PAGE_PREFIXES = ["/3d", "/family"];

const PROTECTED_RENDER_PATHS = [
  "/studio/barndominium-twilight.webp",
  "/studio/barndominium-kitchen.webp",
  "/studio/barndominium-cutaway.webp",
  "/studio/barndominium-mep.webp",
  "/studio/pinnacle-dusk.webp",
  "/studio/pinnacle-aerial.webp",
  "/studio/first-and-main-3d.webp",
  "/studio/the-station-dusk.webp",
];

/**
 * Decode percent-encoding (up to 3 rounds), collapse slashes, and lowercase
 * so encoded variants like `/studio/%62arndominium-twilight.webp` or `/%33d`
 * cannot slip past prefix or path checks.
 */
function normalizePath(raw: string): string {
  let decoded = raw;
  for (let i = 0; i < 3; i++) {
    try {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
    } catch {
      break;
    }
  }
  const collapsed = decoded.replace(/\/{2,}/g, "/");
  const trimmed = collapsed.length > 1 ? collapsed.replace(/\/+$/, "") : collapsed;
  return trimmed.toLowerCase();
}

function isProtectedPage(pathname: string): boolean {
  const normalized = normalizePath(pathname);
  return PROTECTED_PAGE_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
}

function isProtectedRenderAsset(pathname: string, searchParams: URLSearchParams): boolean {
  const normalized = normalizePath(pathname);
  if (normalized === "/api/studio" || normalized.startsWith("/api/studio/")) {
    return true;
  }
  if (PROTECTED_RENDER_PATHS.some((asset) => normalized === asset)) {
    return true;
  }
  if (normalized === "/_next/image") {
    const targetUrl = normalizePath(searchParams.get("url") || "");
    return (
      targetUrl.startsWith("/api/studio/") ||
      PROTECTED_RENDER_PATHS.some((asset) => targetUrl.startsWith(asset))
    );
  }
  return false;
}

export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const sessionCookie = request.cookies.get(SITE_COOKIE_NAME)?.value;

  if (normalizePath(pathname) === "/unlock") {
    const unlocked = await hasValidSiteSession(sessionCookie);
    if (unlocked) {
      const nextParam = searchParams.get("next") || "/3d";
      const safeNext =
        nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/3d";
      return NextResponse.redirect(new URL(safeNext, request.url));
    }
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  const needsPageAuth = isProtectedPage(pathname);
  const needsAssetAuth = isProtectedRenderAsset(pathname, searchParams);

  if (!needsPageAuth && !needsAssetAuth) {
    return NextResponse.next();
  }

  const unlocked = await hasValidSiteSession(sessionCookie);

  if (unlocked) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    if (needsPageAuth) {
      res.headers.set("Cache-Control", "private, no-store");
    }
    return res;
  }

  if (needsAssetAuth) {
    return new NextResponse("Unauthorized", {
      status: 401,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const unlockUrl = new URL("/unlock", request.url);
  const destination = `${pathname}${search}`;
  if (destination) {
    unlockUrl.searchParams.set("next", destination);
  }
  const response = NextResponse.redirect(unlockUrl);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static).*)"],
};
