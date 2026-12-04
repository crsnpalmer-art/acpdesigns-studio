import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { hasValidSiteSession, SITE_COOKIE_NAME } from "@/lib/site-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_RENDERS = new Set([
  "barndominium-twilight.webp",
  "barndominium-kitchen.webp",
  "barndominium-cutaway.webp",
  "barndominium-mep.webp",
  "pinnacle-dusk.webp",
  "pinnacle-aerial.webp",
  "first-and-main-3d.webp",
  "the-station-dusk.webp",
]);

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ file: string }> },
) {
  const sessionCookie = request.cookies.get(SITE_COOKIE_NAME)?.value;
  const unlocked = await hasValidSiteSession(sessionCookie);

  if (!unlocked) {
    return new NextResponse("Unauthorized", {
      status: 401,
      headers: PRIVATE_HEADERS,
    });
  }

  const { file } = await context.params;
  if (!ALLOWED_RENDERS.has(file)) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: PRIVATE_HEADERS,
    });
  }

  const filePath = join(process.cwd(), "src/private-studio", file);
  const bytes = await readFile(filePath);

  return new NextResponse(bytes, {
    status: 200,
    headers: {
      ...PRIVATE_HEADERS,
      "Content-Type": "image/webp",
    },
  });
}
