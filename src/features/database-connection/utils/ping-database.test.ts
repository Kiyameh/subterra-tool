import { afterEach, describe, expect, it, vi } from "vitest";

import { requireClubAccess } from "@/features/authorization/services/require-club-access";

import { MongodbEnvError } from "../MongodbEnvError";
import { pingDatabase } from "./ping-database";
import { pingMongodb } from "./ping-mongodb";

vi.mock("./ping-mongodb", () => ({
  pingMongodb: vi.fn(),
}));

vi.mock("@/features/authorization/services/require-club-access", () => ({
  requireClubAccess: vi.fn(),
}));

const pingMongodbMock = vi.mocked(pingMongodb);
const requireClubAccessMock = vi.mocked(requireClubAccess);
const idle = { status: "idle" } as const;
const emptyForm = new FormData();

afterEach(() => {
  pingMongodbMock.mockReset();
  requireClubAccessMock.mockReset();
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
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    pingMongodbMock.mockRejectedValue(
      new MongodbEnvError("Falta MONGODB_URI."),
    );

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "error",
      message: "Falta MONGODB_URI.",
    });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
