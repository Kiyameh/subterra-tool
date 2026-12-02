import { beforeEach, describe, expect, it, vi } from "vitest";

import { getClubMemberModel } from "./get-club-member-model";
import { listClubMembers } from "./list-club-members";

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

describe("listClubMembers", () => {
  it("devuelve todos los grants mapeados", async () => {
    const exec = vi.fn().mockResolvedValue([
      {
        uid: "uid-admin",
        email: "admin@example.com",
        displayName: "Admin",
        role: "admin",
      },
      {
        uid: "uid-reader",
        email: null,
        displayName: null,
        role: "reader",
      },
    ]);
    getClubMemberModelMock.mockReturnValue({
      find: () => ({ lean: () => ({ exec }) }),
    } as never);

    await expect(listClubMembers()).resolves.toEqual([
      {
        uid: "uid-admin",
        email: "admin@example.com",
        displayName: "Admin",
        role: "admin",
      },
      {
        uid: "uid-reader",
        email: null,
        displayName: null,
        role: "reader",
      },
    ]);
  });
});
