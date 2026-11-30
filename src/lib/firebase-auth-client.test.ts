import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  signInWithGoogle,
  signOutCurrentUser,
  subscribeToAuthUser,
  toSignInErrorMessage,
} from "./firebase-auth-client";
import { FirebaseEnvError } from "./firebase-env";

const getFirebaseAuthMock = vi.hoisted(() => vi.fn());
const onAuthStateChangedMock = vi.hoisted(() => vi.fn());
const signInWithPopupMock = vi.hoisted(() => vi.fn());
const signOutMock = vi.hoisted(() => vi.fn());
const googleAuthProviderMock = vi.hoisted(() => vi.fn());

vi.mock("./firebase-app", () => ({
  getFirebaseAuth: getFirebaseAuthMock,
}));

vi.mock("firebase/auth", () => ({
  GoogleAuthProvider: googleAuthProviderMock,
  onAuthStateChanged: onAuthStateChangedMock,
  signInWithPopup: signInWithPopupMock,
  signOut: signOutMock,
}));

const authHandle = { name: "auth" };

function stubFirebaseWebEnv() {
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "test-api-key");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "demo.firebaseapp.com");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "demo-project");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "1:123:web:abc");
}

beforeEach(() => {
  stubFirebaseWebEnv();
  getFirebaseAuthMock.mockReset();
  onAuthStateChangedMock.mockReset();
  signInWithPopupMock.mockReset();
  signOutMock.mockReset();
  googleAuthProviderMock.mockReset();
  getFirebaseAuthMock.mockReturnValue(authHandle);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("toSignInErrorMessage", () => {
  it("returns env messages and maps known Firebase codes", () => {
    expect(toSignInErrorMessage(new FirebaseEnvError("Falta clave."))).toBe(
      "Falta clave.",
    );
    expect(toSignInErrorMessage({ code: "auth/popup-closed-by-user" })).toBe(
      "Inicio de sesión cancelado.",
    );
    expect(toSignInErrorMessage({ code: "auth/popup-blocked" })).toBe(
      "El navegador bloqueó la ventana de Google.",
    );
    expect(toSignInErrorMessage({ code: "auth/unauthorized-domain" })).toBe(
      "Este dominio no está autorizado en Firebase.",
    );
    expect(toSignInErrorMessage(new Error("boom"))).toBe(
      "No se pudo iniciar sesión.",
    );
  });
});

describe("subscribeToAuthUser", () => {
  it("maps the Firebase user to a public identity", () => {
    const onUser = vi.fn();
    const unsubscribe = vi.fn();
    onAuthStateChangedMock.mockImplementation((_auth, callback) => {
      callback({
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      });
      return unsubscribe;
    });

    const stop = subscribeToAuthUser(onUser);

    expect(onAuthStateChangedMock).toHaveBeenCalledWith(
      authHandle,
      expect.any(Function),
    );
    expect(onUser).toHaveBeenCalledWith({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
    });
    stop();
    expect(unsubscribe).toHaveBeenCalledOnce();
  });

  it("reports env failures without throwing", () => {
    const onUser = vi.fn();
    const onError = vi.fn();
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "");

    const stop = subscribeToAuthUser(onUser, onError);

    expect(onError).toHaveBeenCalledWith(
      expect.stringContaining("Falta NEXT_PUBLIC_FIREBASE_API_KEY."),
    );
    expect(onUser).toHaveBeenCalledWith(null);
    expect(getFirebaseAuthMock).not.toHaveBeenCalled();
    stop();
  });
});

describe("signInWithGoogle", () => {
  it("opens a Google popup on the current auth instance", async () => {
    const provider = { providerId: "google.com" };
    googleAuthProviderMock.mockReturnValue(provider);
    signInWithPopupMock.mockResolvedValue({});

    await signInWithGoogle();

    expect(signInWithPopupMock).toHaveBeenCalledWith(authHandle, provider);
  });
});

describe("signOutCurrentUser", () => {
  it("signs out of the current auth instance", async () => {
    signOutMock.mockResolvedValue(undefined);

    await signOutCurrentUser();

    expect(signOutMock).toHaveBeenCalledWith(authHandle);
  });
});
