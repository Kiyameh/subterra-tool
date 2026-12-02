import { beforeEach, describe, expect, it, vi } from "vitest";

import { getSessionUser } from "@/features/authentication/services/get-session-user";
import { reportError } from "@/features/error-handling/reportError";
import { report } from "@/features/logger/report";

import { ensureClubReaderGrant } from "../services/ensure-club-reader-grant";
import { getInviteModel } from "../services/get-invite-model";
import { hashInviteToken } from "../domain/hash-invite-token";
import { redeemOpenInvite } from "./redeem-open-invite";

vi.mock("@/features/error-handling/reportError", () => ({
  reportError: vi.fn(),
}));

vi.mock("@/features/logger/report", () => ({
  report: {
    event: vi.fn(),
    anomaly: vi.fn(),
  },
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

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

vi.mock("../services/ensure-club-reader-grant", () => ({
  ensureClubReaderGrant: vi.fn(),
}));

vi.mock("../services/get-invite-model", () => ({
  getInviteModel: vi.fn(),
}));

const getSessionUserMock = vi.mocked(getSessionUser);
const ensureClubReaderGrantMock = vi.mocked(ensureClubReaderGrant);
const getInviteModelMock = vi.mocked(getInviteModel);
const reportEventMock = vi.mocked(report.event);
const reportAnomalyMock = vi.mocked(report.anomaly);
const reportErrorMock = vi.mocked(reportError);

const session = {
  uid: "uid-1",
  email: "ada@example.com",
  displayName: "Ada",
};

function mockFindOneAndUpdate(result: unknown) {
  const exec = vi.fn().mockResolvedValue(result);
  const findOneAndUpdate = vi.fn().mockReturnValue({
    lean: () => ({ exec }),
  });
  const updateOne = vi.fn().mockReturnValue({ exec: vi.fn() });
  getInviteModelMock.mockReturnValue({ findOneAndUpdate, updateOne } as never);
  return { findOneAndUpdate, updateOne };
}

beforeEach(() => {
  getSessionUserMock.mockReset();
  ensureClubReaderGrantMock.mockReset();
  getInviteModelMock.mockReset();
  reportEventMock.mockReset();
  reportAnomalyMock.mockReset();
  reportErrorMock.mockReset();
});

describe("redeemOpenInvite", () => {
  it("no otorga membresía sin sesión", async () => {
    getSessionUserMock.mockResolvedValue(null);
    const { findOneAndUpdate } = mockFindOneAndUpdate(null);

    await expect(redeemOpenInvite("token")).resolves.toMatchObject({
      ok: false,
      reason: "unauthenticated",
    });
    expect(findOneAndUpdate).not.toHaveBeenCalled();
    expect(ensureClubReaderGrantMock).not.toHaveBeenCalled();
    expect(reportAnomalyMock).toHaveBeenCalledWith(
      "invite.unauthenticated",
      {},
    );
  });

  it("crea reader cuando el canje atómico encuentra la invitación", async () => {
    getSessionUserMock.mockResolvedValue(session);
    ensureClubReaderGrantMock.mockResolvedValue({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader",
    });
    const { findOneAndUpdate } = mockFindOneAndUpdate({
      tokenHash: hashInviteToken("token"),
      status: "consumed",
      consumedByUid: "uid-1",
    });

    await expect(redeemOpenInvite("token")).resolves.toEqual({ ok: true });
    expect(reportEventMock).toHaveBeenCalledWith("invite.redeemed", {
      uid: "uid-1",
    });
    expect(findOneAndUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        tokenHash: hashInviteToken("token"),
        status: "pending",
      }),
      expect.objectContaining({
        $set: expect.objectContaining({
          status: "consumed",
          consumedByUid: "uid-1",
        }),
      }),
      { new: true },
    );
    expect(ensureClubReaderGrantMock).toHaveBeenCalledWith({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
    });
  });

  it("no crea grant en un segundo canje si findOneAndUpdate no actualiza", async () => {
    getSessionUserMock.mockResolvedValue({
      uid: "uid-2",
      email: "other@example.com",
      displayName: "Other",
    });
    mockFindOneAndUpdate(null);

    await expect(redeemOpenInvite("token")).resolves.toMatchObject({
      ok: false,
      reason: "invalid",
    });
    expect(ensureClubReaderGrantMock).not.toHaveBeenCalled();
    expect(reportAnomalyMock).toHaveBeenCalledWith("invite.invalid", {
      uid: "uid-2",
    });
  });

  it("no cambia el rol de un admin al canjear", async () => {
    getSessionUserMock.mockResolvedValue(session);
    ensureClubReaderGrantMock.mockResolvedValue({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "admin",
    });
    mockFindOneAndUpdate({ status: "consumed" });

    await expect(redeemOpenInvite("token")).resolves.toEqual({ ok: true });
    expect(ensureClubReaderGrantMock).toHaveBeenCalled();
  });

  it("rechaza una invitación caducada (filtro expiresAt)", async () => {
    getSessionUserMock.mockResolvedValue(session);
    const { findOneAndUpdate } = mockFindOneAndUpdate(null);

    await expect(redeemOpenInvite("token")).resolves.toMatchObject({
      ok: false,
      reason: "invalid",
    });
    expect(findOneAndUpdate.mock.calls[0]?.[0]).toEqual(
      expect.objectContaining({
        expiresAt: { $gt: expect.any(Date) },
      }),
    );
  });

  it("devuelve la invitación a pending si el grant falla", async () => {
    getSessionUserMock.mockResolvedValue(session);
    const failure = new Error("ClubMember validation failed");
    ensureClubReaderGrantMock.mockRejectedValue(failure);
    const updateExec = vi.fn().mockResolvedValue({ modifiedCount: 1 });
    const { updateOne } = mockFindOneAndUpdate({
      tokenHash: hashInviteToken("token"),
      status: "consumed",
      consumedByUid: "uid-1",
    });
    updateOne.mockReturnValue({ exec: updateExec });

    await expect(redeemOpenInvite("token")).resolves.toMatchObject({
      ok: false,
      reason: "grant_failed",
    });
    expect(updateOne).toHaveBeenCalledWith(
      {
        tokenHash: hashInviteToken("token"),
        status: "consumed",
        consumedByUid: "uid-1",
      },
      {
        $set: {
          status: "pending",
          consumedByUid: null,
          consumedAt: null,
        },
      },
    );
    expect(updateExec).toHaveBeenCalled();
    expect(reportEventMock).not.toHaveBeenCalled();
    expect(reportErrorMock).toHaveBeenCalledWith(failure);
  });
});
