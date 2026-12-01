import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FirebaseAdminEnvError } from "../../FirebaseAdminEnvError";
import { createSession, destroySession } from "./session";

const getFirebaseAdminAuthMock = vi.hoisted(() => vi.fn());
const cookieStore = {
  set: vi.fn(),
  delete: vi.fn(),
};

vi.mock("../server/get-firebase-admin-auth", () => ({
  getFirebaseAdminAuth: getFirebaseAdminAuthMock,
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => cookieStore),
}));

const verifyIdTokenMock = vi.fn();
const createSessionCookieMock = vi.fn();

beforeEach(() => {
  getFirebaseAdminAuthMock.mockReset();
  cookieStore.set.mockReset();
  cookieStore.delete.mockReset();
  verifyIdTokenMock.mockReset();
  createSessionCookieMock.mockReset();
  getFirebaseAdminAuthMock.mockReturnValue({
    verifyIdToken: verifyIdTokenMock,
    createSessionCookie: createSessionCookieMock,
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("createSession", () => {
  it("mints a session cookie for a recent ID token", async () => {
    const authTime = Math.floor(Date.now() / 1000) - 30;
    verifyIdTokenMock.mockResolvedValue({ auth_time: authTime });
    createSessionCookieMock.mockResolvedValue("session-cookie");

    await expect(createSession("id-token")).resolves.toEqual({ ok: true });
    expect(createSessionCookieMock).toHaveBeenCalledWith("id-token", {
      expiresIn: 14 * 24 * 60 * 60 * 1000,
    });
    expect(cookieStore.set).toHaveBeenCalledWith(
      "session",
      "session-cookie",
      expect.objectContaining({
        httpOnly: true,
        path: "/",
      }),
    );
  });

  it("rejects empty tokens and stale auth_time", async () => {
    await expect(createSession("  ")).resolves.toEqual({
      ok: false,
      message: "Falta el token de identificación.",
    });

    verifyIdTokenMock.mockResolvedValue({
      auth_time: Math.floor(Date.now() / 1000) - 10 * 60,
    });

    await expect(createSession("id-token")).resolves.toEqual({
      ok: false,
      message: "La identificación ha caducado. Vuelve a entrar con Google.",
    });
  });

  it("returns Admin env failures without swallowing them", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    verifyIdTokenMock.mockRejectedValue(
      new FirebaseAdminEnvError("Falta FIREBASE_PRIVATE_KEY."),
    );

    await expect(createSession("id-token")).resolves.toEqual({
      ok: false,
      message: "Falta FIREBASE_PRIVATE_KEY.",
    });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});

describe("destroySession", () => {
  it("clears the session cookie", async () => {
    await expect(destroySession()).resolves.toEqual({ ok: true });
    expect(cookieStore.delete).toHaveBeenCalledWith("session");
  });
});
