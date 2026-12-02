import { beforeEach, describe, expect, it, vi } from "vitest";

import { getClubMemberModel } from "./get-club-member-model";
import { removeClubReader } from "./remove-club-reader";

vi.mock("@/features/database-connection/connection/connect-to-mongodb", () => ({
  connectToMongodb: vi.fn(),
}));

vi.mock("./get-club-member-model", () => ({
  getClubMemberModel: vi.fn(),
}));

const getClubMemberModelMock = vi.mocked(getClubMemberModel);

beforeEach(() => {
  getClubMemberModelMock.mockReset();
});

describe("removeClubReader", () => {
  it("borra un grant reader", async () => {
    const deleteOne = vi
      .fn()
      .mockReturnValue({ exec: vi.fn().mockResolvedValue({}) });
    getClubMemberModelMock.mockReturnValue({
      findOne: () => ({
        lean: () => ({
          exec: vi.fn().mockResolvedValue({
            uid: "uid-reader",
            role: "reader",
          }),
        }),
      }),
      deleteOne,
    } as never);

    await expect(removeClubReader("uid-reader")).resolves.toEqual({ ok: true });
    expect(deleteOne).toHaveBeenCalledWith({ uid: "uid-reader" });
  });

  it("rechaza borrar un admin y no toca el documento", async () => {
    const deleteOne = vi.fn();
    getClubMemberModelMock.mockReturnValue({
      findOne: () => ({
        lean: () => ({
          exec: vi.fn().mockResolvedValue({
            uid: "uid-admin",
            role: "admin",
          }),
        }),
      }),
      deleteOne,
    } as never);

    await expect(removeClubReader("uid-admin")).resolves.toEqual({
      ok: false,
      reason: "admin",
    });
    expect(deleteOne).not.toHaveBeenCalled();
  });

  it("indica no encontrado si el uid no existe", async () => {
    getClubMemberModelMock.mockReturnValue({
      findOne: () => ({
        lean: () => ({ exec: vi.fn().mockResolvedValue(null) }),
      }),
      deleteOne: vi.fn(),
    } as never);

    await expect(removeClubReader("missing")).resolves.toEqual({
      ok: false,
      reason: "not_found",
    });
  });
});
