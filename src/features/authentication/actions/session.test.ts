import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SYSTEM_ERROR_CODES } from "@/features/error-handling/error-handling.config";
import { reportError } from "@/features/error-handling/reportError";
import { SubterraError } from "@/features/error-handling/SubterraError";
import { report } from "@/features/logger/report";

import { createSession, destroySession } from "./session";

const getFirebaseAdminAuthMock = vi.hoisted(() => vi.fn());
const cookieStore = {
  set: vi.fn(),
  delete: vi.fn(),
};

vi.mock("@/features/error-handling/reportError", () => ({
  reportError: vi.fn(),
}));

vi.mock("@/features/logger/report", () => ({
  report: {
    event: vi.fn(),
    anomaly: vi.fn(),
  },
}));

vi.mock("../services/get-firebase-admin-auth", () => ({
  getFirebaseAdminAuth: getFirebaseAdminAuthMock,
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => cookieStore),
}));

const verifyIdTokenMock = vi.fn();
const createSessionCookieMock = vi.fn();
const reportEventMock = vi.mocked(report.event);
const reportAnomalyMock = vi.mocked(report.anomaly);
const reportErrorMock = vi.mocked(reportError);

beforeEach(() => {
  getFirebaseAdminAuthMock.mockReset();
  cookieStore.set.mockReset();
  cookieStore.delete.mockReset();
  verifyIdTokenMock.mockReset();
  createSessionCookieMock.mockReset();
  reportEventMock.mockReset();
  reportAnomalyMock.mockReset();
  reportErrorMock.mockReset();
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
    verifyIdTokenMock.mockResolvedValue({
      auth_time: authTime,
      uid: "uid-1",
    });
    createSessionCookieMock.mockResolvedValue("session-cookie");

    await expect(createSession("id-token")).resolves.toEqual({ ok: true });
    expect(reportEventMock).toHaveBeenCalledWith("auth.session.created", {
      uid: "uid-1",
    });
    expect(reportAnomalyMock).not.toHaveBeenCalled();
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
    expect(reportAnomalyMock).toHaveBeenCalledWith(
      "auth.session.create_failed",
      { reason: "empty_token" },
    );

    verifyIdTokenMock.mockResolvedValue({
      auth_time: Math.floor(Date.now() / 1000) - 10 * 60,
      uid: "uid-1",
    });

    await expect(createSession("id-token")).resolves.toEqual({
      ok: false,
      message: "La identificación ha caducado. Vuelve a entrar con Google.",
    });
    expect(reportAnomalyMock).toHaveBeenCalledWith(
      "auth.session.create_failed",
      { reason: "expired_token" },
    );
    expect(reportEventMock).not.toHaveBeenCalled();
  });

  it("returns Admin env failures without swallowing them", async () => {
    const envError = new SubterraError("Falta FIREBASE_PRIVATE_KEY.", {
      code: SYSTEM_ERROR_CODES.firebaseAdminEnv,
    });
    verifyIdTokenMock.mockRejectedValue(envError);
    reportErrorMock.mockReturnValue(envError);

    await expect(createSession("id-token")).resolves.toEqual({
      ok: false,
      message: "Falta FIREBASE_PRIVATE_KEY.",
    });
    expect(reportErrorMock).toHaveBeenCalledWith(envError);
    expect(reportAnomalyMock).not.toHaveBeenCalled();
  });
});

describe("destroySession", () => {
  it("clears the session cookie", async () => {
    await expect(destroySession()).resolves.toEqual({ ok: true });
    expect(cookieStore.delete).toHaveBeenCalledWith("session");
    expect(reportEventMock).toHaveBeenCalledWith("auth.session.destroyed", {});
  });

  it("no registra anomaly si falla el borrado de cookie", async () => {
    const failure = new Error("cookie store");
    cookieStore.delete.mockImplementation(() => {
      throw failure;
    });
    reportErrorMock.mockReturnValue(new SubterraError(failure.message));

    await expect(destroySession()).resolves.toEqual({
      ok: false,
      message: "No se pudo cerrar la sesión.",
    });
    expect(reportAnomalyMock).not.toHaveBeenCalled();
    expect(reportErrorMock).toHaveBeenCalledWith(failure);
  });
});
