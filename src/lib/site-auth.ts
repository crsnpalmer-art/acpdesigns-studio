export const SITE_COOKIE_NAME = "acp_site_access";

function getConfiguredPassword(): string | null {
  const pw = (
    process.env.SITE_ACCESS_PASSWORD ||
    process.env.FAMILY_TREE_PASSWORD ||
    ""
  ).trim();
  return pw.length > 0 ? pw : null;
}

export function isSitePasswordConfigured(): boolean {
  return getConfiguredPassword() !== null;
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await globalThis.crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function verifySitePassword(candidate: string): Promise<boolean> {
  const configured = getConfiguredPassword();
  if (!configured) return false;
  const [a, b] = await Promise.all([
    hmacHex(configured, candidate.trim()),
    hmacHex(configured, configured),
  ]);
  return timingSafeEqualString(a, b);
}

export async function createSiteSessionToken(): Promise<string | null> {
  const configured = getConfiguredPassword();
  if (!configured) return null;
  const secret = (process.env.SITE_COOKIE_SECRET || configured).trim();
  return hmacHex(secret, "acp-site-access-v1");
}

export async function hasValidSiteSession(cookieValue?: string): Promise<boolean> {
  if (!cookieValue) return false;
  const expected = await createSiteSessionToken();
  if (!expected) return false;
  return timingSafeEqualString(cookieValue, expected);
}
