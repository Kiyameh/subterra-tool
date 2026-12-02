import { beforeEach, describe, expect, it, vi } from "vitest";

import { getSessionUser } from "@/features/authentication/services/get-session-user";

import { findMemberByUid } from "./find-member-by-uid";
import { requireClubAccess } from "./require-club-access";

vi.mock(
  "@/features/authentication/services/get-session-user",
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import("@/features/authentication/services/get-session-user")
      >();
    return {
      ...actual,
      getSessionUser: vi.fn(),
    };
  },
);

vi.mock("./find-member-by-uid", () => ({
  findMemberByUid: vi.fn(),
}));

const getSessionUserMock = vi.mocked(getSessionUser);
const findMemberByUidMock = vi.mocked(findMemberByUid);

const session = {
  uid: "uid-1",
  email: "ada@example.com",
  displayName: "Ada",
};

beforeEach(() => {
  getSessionUserMock.mockReset();
  findMemberByUidMock.mockReset();
});

describe("requireClubAccess", () => {
  it("rechaza cuando no hay sesión de servidor", async () => {
    getSessionUserMock.mockResolvedValue(null);

    await expect(requireClubAccess("member")).resolves.toEqual({
      ok: false,
      reason: "unauthenticated",
      message: "Debes identificarte para continuar.",
    });
    expect(findMemberByUidMock).not.toHaveBeenCalled();
  });

  it("rechaza cuando el uid de sesión no tiene grant", async () => {
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(null);

    await expect(requireClubAccess("member")).resolves.toEqual({
      ok: false,
      reason: "forbidden",
      session,
      message: "No tienes acceso a este club.",
    });
  });

  it("permite a un reader con requisito member", async () => {
    const member = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader" as const,
    };
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(member);

    await expect(requireClubAccess("member")).resolves.toEqual({
      ok: true,
      session,
      member,
    });
  });

  it("permite a un admin con requisito member", async () => {
    const member = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "admin" as const,
    };
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(member);

    await expect(requireClubAccess("member")).resolves.toEqual({
      ok: true,
      session,
      member,
    });
  });

  it("rechaza a un reader con requisito admin", async () => {
    const member = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader" as const,
    };
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(member);

    await expect(requireClubAccess("admin")).resolves.toEqual({
      ok: false,
      reason: "forbidden",
      session,
      message: "No tienes acceso a este club.",
    });
  });

  it("permite a un admin con requisito admin", async () => {
    const member = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "admin" as const,
    };
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(member);

    await expect(requireClubAccess("admin")).resolves.toEqual({
      ok: true,
      session,
      member,
    });
  });
});
