import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "rk_adm_sess";

/**
 * Derives the server-only admin key.
 * Uses ADMIN_SECRET if configured; otherwise derives a deterministic 32-char
 * secret from the server's private Razorpay/Delhivery key so users cannot guess it.
 */
export function getAdminSecretKey(): string {
  const explicit = process.env.ADMIN_SECRET?.trim();
  if (explicit && explicit.length >= 16) return explicit;

  const seed =
    process.env.RAZORPAY_KEY_SECRET?.trim() ||
    process.env.DELHIVERY_API_TOKEN?.trim() ||
    "local-dev-rajitha-admin-seed";

  return crypto
    .createHmac("sha256", seed)
    .update("rajitha-admin-portal-v1")
    .digest("hex")
    .slice(0, 32);
}

function safeEqual(a: string, b: string): boolean {
  if (!a || !b) return false;
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isValidAdminKey(candidate: string | undefined | null): boolean {
  if (!candidate) return false;
  return safeEqual(candidate.trim(), getAdminSecretKey());
}

export function signAdminSessionToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = String(exp);
  const sig = crypto
    .createHmac("sha256", getAdminSecretKey())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined | null
): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const exp = Number(payload);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expectedSig = crypto
    .createHmac("sha256", getAdminSecretKey())
    .update(payload)
    .digest("hex");
  return safeEqual(sig, expectedSig);
}

export async function isAuthorizedAdminRequest(
  keyParam?: string | null
): Promise<boolean> {
  if (isValidAdminKey(keyParam)) return true;
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(sessionCookie);
}
