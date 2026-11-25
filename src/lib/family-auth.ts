import crypto from "crypto";

export const FAMILY_COOKIE_NAME = "acp_family_access";

function getConfiguredPassword(): string | null {
  const pw = process.env.FAMILY_TREE_PASSWORD?.trim();
  return pw && pw.length > 0 ? pw : null;
}

export function isFamilyPasswordConfigured(): boolean {
  return getConfiguredPassword() !== null;
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function verifyFamilyPassword(candidate: string): boolean {
  const configured = getConfiguredPassword();
  if (!configured) return false;
  return crypto.timingSafeEqual(sha256(candidate.trim()), sha256(configured));
}

export function createFamilySessionToken(): string | null {
  const configured = getConfiguredPassword();
  if (!configured) return null;
  const secret = process.env.FAMILY_TREE_COOKIE_SECRET?.trim() || configured;
  return crypto
    .createHmac("sha256", secret)
    .update("acp-family-archive-v1")
    .digest("hex");
}

export function hasValidFamilySession(cookieValue?: string): boolean {
  if (!cookieValue) return false;
  const expected = createFamilySessionToken();
  if (!expected) return false;
  const a = Buffer.from(cookieValue, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
