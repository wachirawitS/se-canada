import "server-only";

/**
 * Best-effort in-memory backoff for failed /unlock attempts.
 *
 * This is intentionally simple (no Redis/external store) since the app is
 * single-user and low-traffic. It resets on cold start and does not
 * coordinate across serverless instances — acceptable here because its goal
 * is to slow down casual brute-forcing, not to be a hard security boundary.
 */

const BASE_DELAY_MS = 1000;
const MAX_DELAY_MS = 30_000;
const ENTRY_TTL_MS = 60 * 60 * 1000; // 1 hour

interface AttemptState {
  failureCount: number;
  blockedUntil: number;
  lastAttempt: number;
}

const attempts = new Map<string, AttemptState>();

function cleanupStale(): void {
  const now = Date.now();
  for (const [key, state] of attempts) {
    if (now - state.lastAttempt > ENTRY_TTL_MS) {
      attempts.delete(key);
    }
  }
}

export function checkRateLimit(key: string): { allowed: boolean; retryAfterMs: number } {
  cleanupStale();
  const state = attempts.get(key);
  if (!state) return { allowed: true, retryAfterMs: 0 };

  const now = Date.now();
  if (now < state.blockedUntil) {
    return { allowed: false, retryAfterMs: state.blockedUntil - now };
  }
  return { allowed: true, retryAfterMs: 0 };
}

export function recordFailedAttempt(key: string): void {
  const now = Date.now();
  const state = attempts.get(key) ?? { failureCount: 0, blockedUntil: 0, lastAttempt: now };
  state.failureCount += 1;
  state.lastAttempt = now;
  const delay = Math.min(MAX_DELAY_MS, BASE_DELAY_MS * 2 ** (state.failureCount - 1));
  state.blockedUntil = now + delay;
  attempts.set(key, state);
}

export function recordSuccessfulAttempt(key: string): void {
  attempts.delete(key);
}
