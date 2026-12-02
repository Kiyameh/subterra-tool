import { beforeEach, describe, expect, it, vi } from "vitest";

import { removeClubReader } from "../services/remove-club-reader";
import { removeClubReaderAction } from "./remove-club-reader-action";
import { requireClubAccess } from "../services/require-club-access";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("../services/require-club-access", () => ({
  requireClubAccess: vi.fn(),
}));

vi.mock("../services/remove-club-reader", () => ({
  removeClubReader: vi.fn(),
}));

const requireClubAccessMock = vi.mocked(requireClubAccess);
const removeClubReaderMock = vi.mocked(removeClubReader);

beforeEach(() => {
  requireClubAccessMock.mockReset();
  removeClubReaderMock.mockReset();
});

describe("removeClubReaderAction", () => {
  it("rechaza a un reader y no borra", async () => {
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

    await expect(removeClubReaderAction("uid-2")).resolves.toMatchObject({
      ok: false,
      reason: "forbidden",
    });
    expect(removeClubReaderMock).not.toHaveBeenCalled();
  });

  it("no elimina un admin", async () => {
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
    removeClubReaderMock.mockResolvedValue({ ok: false, reason: "admin" });

    await expect(removeClubReaderAction("admin-2")).resolves.toMatchObject({
      ok: false,
      reason: "admin",
    });
  });
});
