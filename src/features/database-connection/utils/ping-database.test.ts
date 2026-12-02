import { afterEach, describe, expect, it, vi } from "vitest";

import { requireClubAccess } from "@/features/authorization/services/require-club-access";

import { SYSTEM_ERROR_CODES } from "@/features/error-handling/error-handling.config";
import { reportError } from "@/features/error-handling/reportError";
import { SubterraError } from "@/features/error-handling/SubterraError";

import { pingDatabase } from "./ping-database";
import { pingMongodb } from "./ping-mongodb";

vi.mock("@/features/error-handling/reportError", () => ({
  reportError: vi.fn(),
}));

vi.mock("./ping-mongodb", () => ({
  pingMongodb: vi.fn(),
}));

vi.mock("@/features/authorization/services/require-club-access", () => ({
  requireClubAccess: vi.fn(),
}));

const pingMongodbMock = vi.mocked(pingMongodb);
const requireClubAccessMock = vi.mocked(requireClubAccess);
const reportErrorMock = vi.mocked(reportError);
const idle = { status: "idle" } as const;
const emptyForm = new FormData();

afterEach(() => {
  pingMongodbMock.mockReset();
  requireClubAccessMock.mockReset();
  reportErrorMock.mockReset();
});

describe("pingDatabase", () => {
  it("rejects callers without club membership", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: false,
      reason: "unauthenticated",
      message: "Debes identificarte para continuar.",
    });

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "error",
      message: "Debes identificarte para continuar.",
    });
    expect(pingMongodbMock).not.toHaveBeenCalled();
  });

  it("returns the database name used by this environment", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: true,
      session: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      },
      member: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
        role: "reader",
      },
    });
    pingMongodbMock.mockResolvedValue("desarrollo");

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "ok",
      databaseName: "desarrollo",
    });
  });

  it("returns a visible configuration error without swallowing it", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: true,
      session: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      },
      member: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
        role: "reader",
      },
    });
    const envError = new SubterraError("Falta MONGODB_URI.", {
      code: SYSTEM_ERROR_CODES.mongodbEnv,
    });
    pingMongodbMock.mockRejectedValue(envError);
    reportErrorMock.mockReturnValue(envError);

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "error",
      message: "Falta MONGODB_URI.",
    });
    expect(reportErrorMock).toHaveBeenCalledWith(envError);
  });

  it("devuelve un mensaje genérico si el fallo no es de env", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: true,
      session: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      },
      member: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
        role: "reader",
      },
    });
    const failure = new Error("timeout");
    pingMongodbMock.mockRejectedValue(failure);
    reportErrorMock.mockReturnValue(new SubterraError(failure.message));

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "error",
      message: "No se pudo conectar a la base de datos.",
    });
    expect(reportErrorMock).toHaveBeenCalledWith(failure);
  });
});
