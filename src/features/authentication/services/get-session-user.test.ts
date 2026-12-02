import { beforeEach, describe, expect, it, vi } from "vitest";

import { SYSTEM_ERROR_CODES } from "@/features/error-handling/error-handling.config";
import { reportError } from "@/features/error-handling/reportError";
import { SubterraError } from "@/features/error-handling/SubterraError";

import { getSessionUser } from "./get-session-user";

const getFirebaseAdminAuthMock = vi.hoisted(() => vi.fn());
const cookieGetMock = vi.hoisted(() => vi.fn());

vi.mock("@/features/error-handling/reportError", () => ({
  reportError: vi.fn(),
}));

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return { ...actual, cache: <Fn>(fn: Fn) => fn };
});

vi.mock("next/cache", () => ({
  io: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: cookieGetMock,
  })),
}));

vi.mock("./get-firebase-admin-auth", () => ({
  getFirebaseAdminAuth: getFirebaseAdminAuthMock,
}));

const reportErrorMock = vi.mocked(reportError);
const verifySessionCookieMock = vi.fn();

beforeEach(() => {
  cookieGetMock.mockReset();
  getFirebaseAdminAuthMock.mockReset();
  verifySessionCookieMock.mockReset();
  reportErrorMock.mockReset();
  getFirebaseAdminAuthMock.mockReturnValue({
    verifySessionCookie: verifySessionCookieMock,
  });
});

describe("getSessionUser", () => {
  it("reporta solo fallos de env admin", async () => {
    cookieGetMock.mockReturnValue({ value: "session-cookie" });
    const envError = new SubterraError("Falta FIREBASE_PRIVATE_KEY.", {
      code: SYSTEM_ERROR_CODES.firebaseAdminEnv,
    });
    verifySessionCookieMock.mockRejectedValue(envError);

    await expect(getSessionUser()).resolves.toBeNull();
    expect(reportErrorMock).toHaveBeenCalledWith(envError);
  });

  it("no reporta una cookie caducada", async () => {
    cookieGetMock.mockReturnValue({ value: "session-cookie" });
    verifySessionCookieMock.mockRejectedValue(new Error("expired"));

    await expect(getSessionUser()).resolves.toBeNull();
    expect(reportErrorMock).not.toHaveBeenCalled();
  });
});
