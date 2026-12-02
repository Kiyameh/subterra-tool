import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { signInWithGoogle, signOutCurrentUser } from "./firebase-web-user";

const getFirebaseAuthMock = vi.hoisted(() => vi.fn());
const signInWithPopupMock = vi.hoisted(() => vi.fn());
const googleAuthProviderMock = vi.hoisted(() => vi.fn());
const signOutMock = vi.hoisted(() => vi.fn());

vi.mock("./get-firebase-auth", () => ({
  getFirebaseAuth: getFirebaseAuthMock,
}));

vi.mock("firebase/auth", () => ({
  GoogleAuthProvider: googleAuthProviderMock,
  signInWithPopup: signInWithPopupMock,
  signOut: signOutMock,
}));

const authHandle = { name: "auth" };

beforeEach(() => {
  getFirebaseAuthMock.mockReset();
  signInWithPopupMock.mockReset();
  googleAuthProviderMock.mockReset();
  signOutMock.mockReset();
  getFirebaseAuthMock.mockReturnValue(authHandle);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("signInWithGoogle", () => {
  it("opens a Google popup and returns an ID token", async () => {
    const provider = { providerId: "google.com" };
    const getIdToken = vi.fn().mockResolvedValue("id-token");
    googleAuthProviderMock.mockReturnValue(provider);
    signInWithPopupMock.mockResolvedValue({
      user: { getIdToken },
    });

    await expect(signInWithGoogle()).resolves.toBe("id-token");
    expect(signInWithPopupMock).toHaveBeenCalledWith(authHandle, provider);
    expect(getIdToken).toHaveBeenCalledOnce();
  });
});

describe("signOutCurrentUser", () => {
  it("signs out of the current auth instance", async () => {
    signOutMock.mockResolvedValue(undefined);

    await signOutCurrentUser();

    expect(signOutMock).toHaveBeenCalledWith(authHandle);
  });
});
