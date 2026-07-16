import { beforeEach, describe, expect, it, vi } from "vitest";

const cookieStore = new Map<string, { value: string }>();

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    set: (name: string, value: string) => cookieStore.set(name, { value }),
    get: (name: string) => cookieStore.get(name),
    delete: (name: string) => cookieStore.delete(name),
  })),
  headers: vi.fn(async () => new Headers()),
}));

vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
}));

const { unlock } = await import("@/app/unlock/actions");
const { SESSION_COOKIE_NAME } = await import("@/lib/session-core");

function formDataWith(password: string): FormData {
  const formData = new FormData();
  formData.set("password", password);
  return formData;
}

describe("unlock server action", () => {
  beforeEach(() => {
    cookieStore.clear();
    process.env.APP_PASSWORD = "correct-horse-battery-staple";
    process.env.SESSION_SECRET = "test-session-secret-do-not-use-in-production";
  });

  it("creates a signed session and redirects to /dashboard on the correct password", async () => {
    await expect(unlock({}, formDataWith("correct-horse-battery-staple"))).rejects.toThrow(
      "NEXT_REDIRECT:/dashboard"
    );
    expect(cookieStore.has(SESSION_COOKIE_NAME)).toBe(true);
  });

  it("does not create a session on an incorrect password", async () => {
    const result = await unlock({}, formDataWith("totally-wrong-password"));
    expect(result.error).toBeTruthy();
    expect(cookieStore.has(SESSION_COOKIE_NAME)).toBe(false);
  });

  it("returns a configuration error when APP_PASSWORD/SESSION_SECRET are missing", async () => {
    delete process.env.APP_PASSWORD;
    const result = await unlock({}, formDataWith("anything"));
    expect(result.error).toMatch(/configuration/i);
    expect(cookieStore.has(SESSION_COOKIE_NAME)).toBe(false);
  });
});
