import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { hasValidSession } from "@/lib/session";

/**
 * Data Access Layer entry point for auth. Every protected page/layout and
 * every mutation (Server Action, Route Handler) must call one of these —
 * `proxy.ts` only performs an optimistic redirect and must not be the sole
 * guard, per Next.js's Data Security guidance.
 */

/**
 * For Server Components (pages/layouts). Redirects to /unlock if there is
 * no valid session. Memoized per-request via React `cache` so multiple
 * components can call it without duplicate cookie/crypto work.
 */
export const verifySession = cache(async (): Promise<{ isAuth: true }> => {
  const valid = await hasValidSession();
  if (!valid) {
    redirect("/unlock");
  }
  return { isAuth: true };
});

/**
 * For Server Actions and Route Handlers, which are independent entry points
 * reachable directly (not just through a protected page) and must not rely
 * on a redirect. Throws "Unauthorized" instead.
 */
export async function requireSession(): Promise<void> {
  const valid = await hasValidSession();
  if (!valid) {
    throw new Error("Unauthorized");
  }
}
