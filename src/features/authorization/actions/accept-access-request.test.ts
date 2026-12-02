import { beforeEach, describe, expect, it, vi } from "vitest";

import { report } from "@/features/logger/report";

import { ensureClubReaderGrant } from "../services/ensure-club-reader-grant";
import { requireClubAccess } from "../services/require-club-access";
import { acceptAccessRequest } from "./accept-access-request";
import { getAccessRequestModel } from "../services/get-access-request-model";

vi.mock("@/features/logger/report", () => ({
  report: {
    event: vi.fn(),
    anomaly: vi.fn(),
  },
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/features/database-connection/connection/connect-to-mongodb", () => ({
  connectToMongodb: vi.fn(),
}));

vi.mock("../services/require-club-access", () => ({
  requireClubAccess: vi.fn(),
}));

vi.mock("../services/ensure-club-reader-grant", () => ({
  ensureClubReaderGrant: vi.fn(),
}));

vi.mock("../services/get-access-request-model", () => ({
  getAccessRequestModel: vi.fn(),
}));

const requireClubAccessMock = vi.mocked(requireClubAccess);
const ensureClubReaderGrantMock = vi.mocked(ensureClubReaderGrant);
const getAccessRequestModelMock = vi.mocked(getAccessRequestModel);
const reportEventMock = vi.mocked(report.event);
const reportAnomalyMock = vi.mocked(report.anomaly);

const adminAccess = {
  ok: true as const,
  session: {
    uid: "admin-1",
    email: "admin@example.com",
    displayName: "Admin",
  },
  member: {
    uid: "admin-1",
    email: "admin@example.com",
    displayName: "Admin",
    role: "admin" as const,
  },
};

beforeEach(() => {
  requireClubAccessMock.mockReset();
  ensureClubReaderGrantMock.mockReset();
  getAccessRequestModelMock.mockReset();
  reportEventMock.mockReset();
  reportAnomalyMock.mockReset();
});

describe("acceptAccessRequest", () => {
  it("rechaza a quien no es admin", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: false,
      reason: "forbidden",
      session: adminAccess.session,
      message: "No tienes acceso a este club.",
    });
    const updateOne = vi.fn();
    getAccessRequestModelMock.mockReturnValue({ updateOne } as never);

    await expect(acceptAccessRequest("uid-1")).resolves.toMatchObject({
      ok: false,
      reason: "forbidden",
    });
    expect(ensureClubReaderGrantMock).not.toHaveBeenCalled();
    expect(updateOne).not.toHaveBeenCalled();
    expect(reportAnomalyMock).toHaveBeenCalledWith("access.request.forbidden", {
      reason: "forbidden",
      uid: "admin-1",
    });
  });

  it("crea un reader y cierra la petición pendiente", async () => {
    requireClubAccessMock.mockResolvedValue(adminAccess);
    ensureClubReaderGrantMock.mockResolvedValue({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader",
    });
    const updateOne = vi.fn().mockReturnValue({ exec: vi.fn() });
    getAccessRequestModelMock.mockReturnValue({
      findOne: () => ({
        lean: () => ({
          exec: vi.fn().mockResolvedValue({
            _id: { toString: () => "req-1" },
            uid: "uid-1",
            email: "ada@example.com",
            displayName: "Ada",
            status: "pending",
          }),
        }),
      }),
      updateOne,
    } as never);

    await expect(acceptAccessRequest("uid-1")).resolves.toEqual({ ok: true });
    expect(reportEventMock).toHaveBeenCalledWith("access.request.accepted", {
      uid: "uid-1",
    });
    expect(ensureClubReaderGrantMock).toHaveBeenCalledWith({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
    });
    expect(updateOne).toHaveBeenCalledWith(
      { uid: "uid-1", status: "pending" },
      expect.objectContaining({
        $set: expect.objectContaining({ status: "accepted" }),
      }),
    );
  });

  it("cierra la petición si el uid ya tenía grant sin crear otro", async () => {
    requireClubAccessMock.mockResolvedValue(adminAccess);
    ensureClubReaderGrantMock.mockResolvedValue({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "admin",
    });
    const updateOne = vi.fn().mockReturnValue({ exec: vi.fn() });
    getAccessRequestModelMock.mockReturnValue({
      findOne: () => ({
        lean: () => ({
          exec: vi.fn().mockResolvedValue({
            _id: { toString: () => "req-1" },
            uid: "uid-1",
            email: "ada@example.com",
            displayName: "Ada",
            status: "pending",
          }),
        }),
      }),
      updateOne,
    } as never);

    await expect(acceptAccessRequest("uid-1")).resolves.toEqual({ ok: true });
    expect(ensureClubReaderGrantMock).toHaveBeenCalledTimes(1);
    expect(updateOne).toHaveBeenCalled();
  });
});
