import { afterEach, describe, expect, it, vi } from "vitest";

import { requireClubMember } from "@/modules/authorization/functions/require-club-member";

import { MongodbEnvError } from "../MongodbEnvError";
import { pingDatabase } from "./ping-database";
import { pingMongodb } from "./ping-mongodb";

vi.mock("./ping-mongodb", () => ({
  pingMongodb: vi.fn(),
}));

vi.mock("@/modules/authorization/functions/require-club-member", () => ({
  requireClubMember: vi.fn(),
}));

const pingMongodbMock = vi.mocked(pingMongodb);
const requireClubMemberMock = vi.mocked(requireClubMember);
const idle = { status: "idle" } as const;
const emptyForm = new FormData();

afterEach(() => {
  pingMongodbMock.mockReset();
  requireClubMemberMock.mockReset();
});

describe("pingDatabase", () => {
  it("rejects callers without club membership", async () => {
    requireClubMemberMock.mockResolvedValue({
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
    requireClubMemberMock.mockResolvedValue({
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
        role: "editor",
      },
    });
    pingMongodbMock.mockResolvedValue("desarrollo");

    await expect(pingDatabase(idle, emptyForm)).resolves.toEqual({
      status: "ok",
      databaseName: "desarrollo",
    });
  });

  it("returns a visible configuration error without swallowing it", async () => {
    requireClubMemberMock.mockResolvedValue({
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
        role: "editor",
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
