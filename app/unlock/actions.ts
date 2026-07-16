"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";
import { createSession } from "@/lib/session";
import { checkRateLimit, recordFailedAttempt, recordSuccessfulAttempt } from "@/lib/rate-limit";

export interface UnlockState {
  error?: string;
}

/** Fixed-length digest compare so mismatched password lengths can't leak via timing. */
function passwordsMatch(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a, "utf8").digest();
  const hashB = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(hashA, hashB);
}

async function getClientKey(): Promise<string> {
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export async function unlock(_prevState: UnlockState, formData: FormData): Promise<UnlockState> {
  const appPassword = process.env.APP_PASSWORD;
  const sessionSecret = process.env.SESSION_SECRET;

  if (!appPassword || !sessionSecret) {
    return { error: "Server is missing required configuration (APP_PASSWORD / SESSION_SECRET)." };
  }

  const clientKey = await getClientKey();
  const { allowed, retryAfterMs } = checkRateLimit(clientKey);
  if (!allowed) {
    const seconds = Math.ceil(retryAfterMs / 1000);
    return { error: `Too many attempts. Try again in ${seconds}s.` };
  }

  const submittedPassword = formData.get("password");
  if (typeof submittedPassword !== "string" || submittedPassword.length === 0) {
    return { error: "Enter the application password." };
  }

  if (!passwordsMatch(submittedPassword, appPassword)) {
    recordFailedAttempt(clientKey);
    return { error: "Incorrect password." };
  }

  recordSuccessfulAttempt(clientKey);
  await createSession();
  redirect("/dashboard");
}
