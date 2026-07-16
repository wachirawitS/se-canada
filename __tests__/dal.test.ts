import { beforeEach, describe, expect, it, vi } from "vitest";

const cookieStore = new Map<string, { value: string }>();

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    set: (name: string, value: string) => cookieStore.set(name, { value }),
    get: (name: string) => cookieStore.get(name),
    delete: (name: string) => cookieStore.delete(name),
  })),
}));

function createMockQueryBuilder(result: { data: unknown; error: unknown }) {
  const builder: Record<string, unknown> = {};
  const chain = () => builder;
  Object.assign(builder, {
    select: chain,
    eq: chain,
    gte: chain,
    order: chain,
    upsert: chain,
    insert: chain,
    delete: chain,
    single: () => Promise.resolve(result),
    maybeSingle: () => Promise.resolve(result),
    then: (onFulfilled: (value: typeof result) => unknown, onRejected?: (reason: unknown) => unknown) =>
      Promise.resolve(result).then(onFulfilled, onRejected),
  });
  return builder;
}

let mockResult: { data: unknown; error: unknown } = { data: null, error: null };
const fromMock = vi.fn(() => createMockQueryBuilder(mockResult));

vi.mock("@/lib/supabase/server", () => ({
  getSupabaseServerClient: () => ({ from: fromMock }),
}));

const { requireSession } = await import("@/lib/auth/dal");
const { upsertWeeklyProgress } = await import("@/lib/data/weekly-progress");
const { createSessionToken, SESSION_COOKIE_NAME } = await import("@/lib/session-core");

const SECRET = "test-session-secret-do-not-use-in-production";

describe("DAL auth enforcement", () => {
  beforeEach(() => {
    cookieStore.clear();
    fromMock.mockClear();
    process.env.SESSION_SECRET = SECRET;
    mockResult = {
      data: {
        week_number: 1,
        listening_minutes: 10,
        speaking_minutes: 0,
        coding_problems: 0,
        mock_sessions: 0,
        applications: 0,
        deliverables: null,
        evidence_links: null,
        weekly_win: null,
        blocker_adjustment: null,
        updated_at: new Date().toISOString(),
      },
      error: null,
    };
  });

  it("requireSession throws when there is no session cookie", async () => {
    await expect(requireSession()).rejects.toThrow("Unauthorized");
  });

  it("rejects a protected mutation when there is no valid session, without touching the database", async () => {
    await expect(upsertWeeklyProgress(1, { listeningMinutes: 10 })).rejects.toThrow("Unauthorized");
    expect(fromMock).not.toHaveBeenCalled();
  });

  it("rejects a protected mutation when the session cookie is tampered", async () => {
    const token = createSessionToken(SECRET);
    const [, signature] = token.split(".");
    const forgedPayload = Buffer.from(JSON.stringify({ exp: Date.now() + 1_000_000 })).toString("base64url");
    cookieStore.set(SESSION_COOKIE_NAME, { value: `${forgedPayload}.${signature}` });

    await expect(upsertWeeklyProgress(1, { listeningMinutes: 10 })).rejects.toThrow("Unauthorized");
    expect(fromMock).not.toHaveBeenCalled();
  });

  it("allows a protected mutation with a valid session and reaches the database", async () => {
    cookieStore.set(SESSION_COOKIE_NAME, { value: createSessionToken(SECRET) });

    const result = await upsertWeeklyProgress(1, { listeningMinutes: 10 });

    expect(result.weekNumber).toBe(1);
    expect(fromMock).toHaveBeenCalledWith("weekly_progress");
  });
});
