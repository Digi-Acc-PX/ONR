import crypto from "crypto";

/**
 * Local preview sign-in, used only when no database is connected. It stays off unless
 * DEMO_ADMIN_PASSWORD is set, and the session cookie is signed with that password.
 */
export const DEMO_COOKIE_NAME = "onr_demo_session";
export const DEMO_ADMIN_EMAIL = "admin@oneninerezo.com";

export function demoPassword(): string | null {
  const password = process.env.DEMO_ADMIN_PASSWORD || "";
  return password.length >= 8 ? password : null;
}

export function demoSessionToken(): string | null {
  const password = demoPassword();
  return password ? crypto.createHmac("sha256", password).update("onr-demo-session").digest("hex") : null;
}

export function isValidDemoSession(value: string | undefined): boolean {
  const expected = demoSessionToken();
  if (!expected || !value || value.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}
