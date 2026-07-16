import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session-core";

/**
 * Optimistic route protection. Redirects unauthenticated requests to
 * /unlock for protected paths.
 *
 * This is NOT the only auth guard — it only reads the signed cookie
 * (no database round-trip), and every Server Action / Route Handler that
 * mutates or reads progress must independently call
 * `lib/auth/dal.ts`'s `requireSession()`. See the Data Security guide's
 * warning that a matcher change could silently drop proxy coverage.
 */
export function proxy(request: NextRequest) {
  const secret = process.env.SESSION_SECRET;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const isAuthenticated = Boolean(secret) && verifySessionToken(token, secret as string) !== null;

  if (!isAuthenticated) {
    const unlockUrl = new URL("/unlock", request.url);
    return NextResponse.redirect(unlockUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*", "/weeks", "/weeks/:path*", "/week/:path*", "/settings", "/api/:path*"],
};
