import "server-only";

import { cookies } from "next/headers";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  getSessionSecret,
  verifySessionToken,
} from "@/lib/session-core";

/**
 * Server-only cookie I/O for the single-user application session.
 *
 * Never stores the raw APP_PASSWORD — only a signed, expiring token. Cookie
 * is httpOnly + secure (in production) + sameSite=lax, per the app's
 * single-user access protection design.
 */

export async function createSession(): Promise<void> {
  const secret = getSessionSecret();
  const token = createSessionToken(secret);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: "/",
  });
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/** Returns true only if the session cookie is present, signed correctly, and unexpired. */
export async function hasValidSession(): Promise<boolean> {
  const secret = getSessionSecret();
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token, secret) !== null;
}
