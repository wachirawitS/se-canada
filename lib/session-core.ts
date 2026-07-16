import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Pure, framework-agnostic session token sign/verify.
 *
 * Deliberately has no dependency on `next/headers` so it can be shared
 * between `proxy.ts` (which reads cookies off `NextRequest`) and the
 * server-only cookie helpers in `lib/session.ts` (which use the
 * `next/headers` `cookies()` API available in Server Actions/Components).
 */

export const SESSION_COOKIE_NAME = "ge_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export interface SessionPayload {
  exp: number; // epoch ms
}

function base64url(input: Buffer | string): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf.toString("base64url");
}

function sign(payloadB64: string, secret: string): string {
  return base64url(createHmac("sha256", secret).update(payloadB64).digest());
}

export function createSessionToken(secret: string, maxAgeSeconds = SESSION_MAX_AGE_SECONDS): string {
  const payload: SessionPayload = { exp: Date.now() + maxAgeSeconds * 1000 };
  const payloadB64 = base64url(JSON.stringify(payload));
  const signature = sign(payloadB64, secret);
  return `${payloadB64}.${signature}`;
}

/**
 * Verifies a session token's signature and expiry. Never throws — returns
 * `null` for any malformed, tampered, or expired token.
 */
export function verifySessionToken(token: string | undefined | null, secret: string): SessionPayload | null {
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, signature] = parts;

  const expectedSignature = sign(payloadB64, secret);
  const actual = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);
  if (actual.length !== expected.length) return null;
  if (!timingSafeEqual(actual, expected)) return null;

  let payload: SessionPayload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return null;
  }

  if (typeof payload.exp !== "number" || payload.exp <= Date.now()) return null;

  return payload;
}

/** Reads SESSION_SECRET from the environment, failing fast if it's missing. */
export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "Missing SESSION_SECRET environment variable. Generate one with `openssl rand -base64 48` and set it in your environment."
    );
  }
  return secret;
}
