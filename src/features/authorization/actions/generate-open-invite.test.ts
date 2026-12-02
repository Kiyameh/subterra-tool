import { beforeEach, describe, expect, it, vi } from "vitest";

import { report } from "@/features/logger/report";

import { requireClubAccess } from "../services/require-club-access";
import { generateOpenInvite } from "./generate-open-invite";
import { getInviteModel } from "../services/get-invite-model";

vi.mock("@/features/logger/report", () => ({
  report: {
    event: vi.fn(),
    anomaly: vi.fn(),
  },
}));

vi.mock("node:crypto", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:crypto")>();
  return {
    ...actual,
    randomBytes: vi.fn(() => Buffer.from("a".repeat(32))),
  };
});

vi.mock("@/features/database-connection/connection/connect-to-mongodb", () => ({
  connectToMongodb: vi.fn(),
}));

vi.mock("../services/require-club-access", () => ({
  requireClubAccess: vi.fn(),
}));

vi.mock("../services/get-invite-model", () => ({
  getInviteModel: vi.fn(),
}));

const requireClubAccessMock = vi.mocked(requireClubAccess);
const getInviteModelMock = vi.mocked(getInviteModel);
const reportEventMock = vi.mocked(report.event);
const reportAnomalyMock = vi.mocked(report.anomaly);

beforeEach(() => {
  requireClubAccessMock.mockReset();
  getInviteModelMock.mockReset();
  reportEventMock.mockReset();
  reportAnomalyMock.mockReset();
});

describe("generateOpenInvite", () => {
  it("no crea invitación si el caller no es admin", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: false,
      reason: "forbidden",
      session: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      },
      message: "No tienes acceso a este club.",
    });
    const create = vi.fn();
    getInviteModelMock.mockReturnValue({ create } as never);

    await expect(generateOpenInvite()).resolves.toMatchObject({
      ok: false,
      reason: "forbidden",
    });
    expect(create).not.toHaveBeenCalled();
    expect(reportAnomalyMock).toHaveBeenCalledWith("invite.forbidden", {
      reason: "forbidden",
      uid: "uid-1",
    });
  });

  it("crea una invitación pendiente y devuelve la ruta", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: true,
      session: {
        uid: "admin-1",
        email: "admin@example.com",
        displayName: "Admin",
      },
      member: {
        uid: "admin-1",
        email: "admin@example.com",
        displayName: "Admin",
        role: "admin",
      },
    });
    const create = vi.fn().mockResolvedValue({});
    getInviteModelMock.mockReturnValue({ create } as never);

    const result = await generateOpenInvite();
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.path).toMatch(/^\/invitar\?codigo=/);
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "pending",
        createdByUid: "admin-1",
      }),
    );
    expect(reportEventMock).toHaveBeenCalledWith("invite.generated", {
      createdByUid: "admin-1",
    });
  });
});
