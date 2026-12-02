import { beforeEach, describe, expect, it, vi } from "vitest";

import { ensureClubReaderGrant } from "./ensure-club-reader-grant";
import { findMemberByUid } from "./find-member-by-uid";
import { getClubMemberModel } from "./get-club-member-model";

vi.mock("@/features/database-connection/connection/connect-to-mongodb", () => ({
  connectToMongodb: vi.fn(),
}));

vi.mock("./find-member-by-uid", () => ({
  findMemberByUid: vi.fn(),
}));

vi.mock("./get-club-member-model", () => ({
  getClubMemberModel: vi.fn(),
}));

const findMemberByUidMock = vi.mocked(findMemberByUid);
const getClubMemberModelMock = vi.mocked(getClubMemberModel);

const input = {
  uid: "uid-1",
  email: "ada@example.com",
  displayName: "Ada",
};

beforeEach(() => {
  findMemberByUidMock.mockReset();
  getClubMemberModelMock.mockReset();
});

describe("ensureClubReaderGrant", () => {
  it("no duplica el uid si ya existe un grant", async () => {
    const existing = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "admin" as const,
    };
    findMemberByUidMock.mockResolvedValue(existing);
    const create = vi.fn();
    getClubMemberModelMock.mockReturnValue({ create } as never);

    await expect(ensureClubReaderGrant(input)).resolves.toEqual(existing);
    expect(create).not.toHaveBeenCalled();
  });

  it("crea un reader cuando el uid no tiene grant", async () => {
    findMemberByUidMock.mockResolvedValue(null);
    const create = vi.fn().mockResolvedValue({
      toObject: () => ({
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
        role: "reader",
      }),
    });
    getClubMemberModelMock.mockReturnValue({ create } as never);

    await expect(ensureClubReaderGrant(input)).resolves.toEqual({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader",
    });
    expect(create).toHaveBeenCalledWith({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader",
    });
  });
});
