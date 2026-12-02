import { beforeEach, describe, expect, it, vi } from "vitest";

import { getSessionUser } from "@/features/authentication/services/get-session-user";

import { findMemberByUid } from "../services/find-member-by-uid";
import { findPendingAccessRequestByUid } from "../services/find-pending-access-request-by-uid";
import { getAccessRequestModel } from "../services/get-access-request-model";
import { submitAccessRequest } from "./submit-access-request";

vi.mock(
  "@/features/authentication/services/get-session-user",
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import("@/features/authentication/services/get-session-user")
      >();
    return { ...actual, getSessionUser: vi.fn() };
  },
);

vi.mock("@/features/database-connection/connection/connect-to-mongodb", () => ({
  connectToMongodb: vi.fn(),
}));

vi.mock("../services/find-member-by-uid", () => ({
  findMemberByUid: vi.fn(),
}));

vi.mock("../services/find-pending-access-request-by-uid", () => ({
  findPendingAccessRequestByUid: vi.fn(),
}));

vi.mock("../services/get-access-request-model", () => ({
  getAccessRequestModel: vi.fn(),
}));

const getSessionUserMock = vi.mocked(getSessionUser);
const findMemberByUidMock = vi.mocked(findMemberByUid);
const findPendingAccessRequestByUidMock = vi.mocked(
  findPendingAccessRequestByUid,
);
const getAccessRequestModelMock = vi.mocked(getAccessRequestModel);

const session = {
  uid: "uid-1",
  email: "ada@example.com",
  displayName: "Ada",
};

beforeEach(() => {
  getSessionUserMock.mockReset();
  findMemberByUidMock.mockReset();
  findPendingAccessRequestByUidMock.mockReset();
  getAccessRequestModelMock.mockReset();
});

describe("submitAccessRequest", () => {
  it("no crea petición sin sesión", async () => {
    getSessionUserMock.mockResolvedValue(null);
    const create = vi.fn();
    getAccessRequestModelMock.mockReturnValue({ create } as never);

    await expect(submitAccessRequest()).resolves.toMatchObject({
      ok: false,
      reason: "unauthenticated",
    });
    expect(create).not.toHaveBeenCalled();
  });

  it("no crea petición si el uid ya es miembro", async () => {
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader",
    });
    const create = vi.fn();
    getAccessRequestModelMock.mockReturnValue({ create } as never);

    await expect(submitAccessRequest()).resolves.toMatchObject({
      ok: false,
      reason: "already_member",
    });
    expect(create).not.toHaveBeenCalled();
  });

  it("deja una sola pendiente si ya existe", async () => {
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(null);
    findPendingAccessRequestByUidMock.mockResolvedValue({
      id: "req-1",
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      status: "pending",
    });
    const create = vi.fn();
    getAccessRequestModelMock.mockReturnValue({ create } as never);

    await expect(submitAccessRequest()).resolves.toEqual({ ok: true });
    expect(create).not.toHaveBeenCalled();
  });

  it("crea la primera petición pendiente", async () => {
    getSessionUserMock.mockResolvedValue(session);
    findMemberByUidMock.mockResolvedValue(null);
    findPendingAccessRequestByUidMock.mockResolvedValue(null);
    const create = vi.fn().mockResolvedValue({});
    getAccessRequestModelMock.mockReturnValue({ create } as never);

    await expect(submitAccessRequest()).resolves.toEqual({ ok: true });
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
        status: "pending",
      }),
    );
  });
});
