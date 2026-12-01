import { beforeEach, describe, expect, it, vi } from "vitest";

import { getSessionUser } from "@/modules/authentication/functions/session/get-session-user";

import { findMemberByUid } from "./find-member-by-uid";
import { requireClubMember } from "./require-club-member";

vi.mock(
  "@/modules/authentication/functions/session/get-session-user",
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import("@/modules/authentication/functions/session/get-session-user")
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

beforeEach(() => {
  getSessionUserMock.mockReset();
  findMemberByUidMock.mockReset();
});

describe("requireClubMember", () => {
  it("rejects when there is no server session", async () => {
    getSessionUserMock.mockResolvedValue(null);

    await expect(requireClubMember()).resolves.toEqual({
      ok: false,
      reason: "unauthenticated",
      message: "Debes identificarte para continuar.",
    });
    expect(findMemberByUidMock).not.toHaveBeenCalled();
  });

  it("rejects when the session uid is not a club member", async () => {
    const session = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
    };
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(null);

    await expect(requireClubMember()).resolves.toEqual({
      ok: false,
      reason: "forbidden",
      session,
      message: "No tienes acceso a este club.",
    });
  });

  it("allows a signed-in club member", async () => {
    const session = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
    };
    const member = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "admin" as const,
    };
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(member);

    await expect(requireClubMember()).resolves.toEqual({
      ok: true,
      session,
      member,
    });
  });
});
