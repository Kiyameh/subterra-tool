import { afterEach, describe, expect, it, vi } from "vitest";

import { FirebaseAdminEnvError } from "../../FirebaseAdminEnvError";
import { getFirebaseAdminEnv } from "./firebase-admin-env";

afterEach(() => {
  vi.unstubAllEnvs();
});

function stubFirebaseAdminEnv() {
  vi.stubEnv("FIREBASE_PROJECT_ID", "demo-project");
  vi.stubEnv("FIREBASE_CLIENT_EMAIL", "admin@demo.iam.gserviceaccount.com");
  vi.stubEnv(
    "FIREBASE_PRIVATE_KEY",
    "-----BEGIN PRIVATE KEY-----\\nline\\n-----END PRIVATE KEY-----\\n",
  );
}

describe("getFirebaseAdminEnv", () => {
  it("returns Admin credentials and normalizes escaped newlines", () => {
    stubFirebaseAdminEnv();

    expect(getFirebaseAdminEnv()).toEqual({
      projectId: "demo-project",
      clientEmail: "admin@demo.iam.gserviceaccount.com",
      privateKey:
        "-----BEGIN PRIVATE KEY-----\nline\n-----END PRIVATE KEY-----\n",
    });
  });

  it("throws when Admin credentials are missing", () => {
    vi.stubEnv("FIREBASE_PROJECT_ID", "");
    vi.stubEnv("FIREBASE_CLIENT_EMAIL", "");
    vi.stubEnv("FIREBASE_PRIVATE_KEY", "");

    expect(() => getFirebaseAdminEnv()).toThrow(FirebaseAdminEnvError);
    expect(() => getFirebaseAdminEnv()).toThrow(/Falta FIREBASE_PROJECT_ID/);
  });
});
