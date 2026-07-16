import { describe, expect, it } from "vitest";
import { createSessionToken, verifySessionToken } from "@/lib/session-core";

const SECRET = "test-session-secret-do-not-use-in-production";

describe("session-core", () => {
  it("verifies a freshly created token", () => {
    const token = createSessionToken(SECRET);
    const payload = verifySessionToken(token, SECRET);
    expect(payload).not.toBeNull();
    expect(payload!.exp).toBeGreaterThan(Date.now());
  });

  it("rejects a token signed with a different secret", () => {
    const token = createSessionToken(SECRET);
    expect(verifySessionToken(token, "a-completely-different-secret")).toBeNull();
  });

  it("rejects a tampered payload (signature no longer matches)", () => {
    const token = createSessionToken(SECRET);
    const [, signature] = token.split(".");
    const forgedPayload = Buffer.from(JSON.stringify({ exp: Date.now() + 1_000_000 })).toString("base64url");
    const tamperedToken = `${forgedPayload}.${signature}`;
    expect(verifySessionToken(tamperedToken, SECRET)).toBeNull();
  });

  it("rejects an expired token", () => {
    const expiredToken = createSessionToken(SECRET, -10); // expired 10s ago
    expect(verifySessionToken(expiredToken, SECRET)).toBeNull();
  });

  it("rejects malformed or missing tokens", () => {
    expect(verifySessionToken("not-a-valid-token", SECRET)).toBeNull();
    expect(verifySessionToken("", SECRET)).toBeNull();
    expect(verifySessionToken(undefined, SECRET)).toBeNull();
    expect(verifySessionToken(null, SECRET)).toBeNull();
  });
});
