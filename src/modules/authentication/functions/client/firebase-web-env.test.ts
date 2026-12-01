import { afterEach, describe, expect, it, vi } from "vitest";

import { FirebaseEnvError } from "../../FirebaseEnvError";
import { getFirebaseWebEnv, parseFirebaseWebEnv } from "./firebase-web-env";

afterEach(() => {
  vi.unstubAllEnvs();
});

function stubFirebaseWebEnv() {
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "test-api-key");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "demo.firebaseapp.com");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "demo-project");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "1:123:web:abc");
}

describe("parseFirebaseWebEnv", () => {
  it("returns an error result without throwing when keys are missing", () => {
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "");

    const parsed = parseFirebaseWebEnv();

    expect(parsed.ok).toBe(false);
    if (parsed.ok) throw new Error("expected missing Firebase env");
    expect(parsed.error).toBeInstanceOf(FirebaseEnvError);
  });
});

describe("getFirebaseWebEnv", () => {
  it("returns the public Firebase web config from the environment", () => {
    stubFirebaseWebEnv();

    expect(getFirebaseWebEnv()).toEqual({
      apiKey: "test-api-key",
      authDomain: "demo.firebaseapp.com",
      projectId: "demo-project",
      appId: "1:123:web:abc",
    });
  });

  it("fails when public Firebase keys are missing", () => {
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "");

    expect(() => getFirebaseWebEnv()).toThrow(FirebaseEnvError);
    expect(() => getFirebaseWebEnv()).toThrow(/NEXT_PUBLIC_FIREBASE_API_KEY/);
    expect(() => getFirebaseWebEnv()).toThrow(
      /NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN/,
    );
    expect(() => getFirebaseWebEnv()).toThrow(
      /NEXT_PUBLIC_FIREBASE_PROJECT_ID/,
    );
    expect(() => getFirebaseWebEnv()).toThrow(/NEXT_PUBLIC_FIREBASE_APP_ID/);
  });

  it("fails when public Firebase keys are unset", () => {
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", undefined as unknown as string);
    vi.stubEnv(
      "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
      undefined as unknown as string,
    );
    vi.stubEnv(
      "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
      undefined as unknown as string,
    );
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", undefined as unknown as string);
    delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    delete process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
    delete process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    delete process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

    expect(() => getFirebaseWebEnv()).toThrow(
      "Falta NEXT_PUBLIC_FIREBASE_API_KEY.",
    );
    expect(() => getFirebaseWebEnv()).toThrow(
      "Falta NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN.",
    );
    expect(() => getFirebaseWebEnv()).toThrow(
      "Falta NEXT_PUBLIC_FIREBASE_PROJECT_ID.",
    );
    expect(() => getFirebaseWebEnv()).toThrow(
      "Falta NEXT_PUBLIC_FIREBASE_APP_ID.",
    );
  });
});
