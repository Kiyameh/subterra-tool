import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { findPendingAccessRequestByUid } from "./find-pending-access-request-by-uid";
import { findMemberByUid } from "./find-member-by-uid";
import { guardAdminPage } from "./guard-admin-page";
import { requireClubAccess } from "./require-club-access";

vi.mock(
  "@/features/authentication/components/session-identify/SessionIdentify",
  () => ({
    SessionIdentify: () => <h1>Identificación</h1>,
  }),
);

vi.mock("../components/access-denied/AccessDenied", () => ({
  AccessDenied: () => <h1>Sin acceso</h1>,
}));

vi.mock("../components/admin-forbidden/AdminForbidden", () => ({
  AdminForbidden: () => <h1>Sin permiso</h1>,
}));

vi.mock("./require-club-access", () => ({
  requireClubAccess: vi.fn(),
}));

vi.mock("./find-member-by-uid", () => ({
  findMemberByUid: vi.fn(),
}));

vi.mock("./find-pending-access-request-by-uid", () => ({
  findPendingAccessRequestByUid: vi.fn(),
}));

const requireClubAccessMock = vi.mocked(requireClubAccess);
const findMemberByUidMock = vi.mocked(findMemberByUid);
const findPendingAccessRequestByUidMock = vi.mocked(
  findPendingAccessRequestByUid,
);

const session = {
  uid: "uid-1",
  email: "ada@example.com",
  displayName: "Ada",
};

beforeEach(() => {
  requireClubAccessMock.mockReset();
  findMemberByUidMock.mockReset();
  findPendingAccessRequestByUidMock.mockReset();
});

describe("guardAdminPage", () => {
  it("permite a un admin", async () => {
    const member = {
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "admin" as const,
    };
    requireClubAccessMock.mockResolvedValue({
      ok: true,
      session,
      member,
    });

    await expect(guardAdminPage()).resolves.toEqual({
      ok: true,
      session,
      member,
    });
  });

  it("deniega a un reader", async () => {
    requireClubAccessMock.mockResolvedValue({
      ok: false,
      reason: "forbidden",
      session,
      message: "No tienes acceso a este club.",
    });
    findMemberByUidMock.mockResolvedValue({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
      role: "reader",
    });

    const result = await guardAdminPage();
    expect(result.ok).toBe(false);
    if (result.ok) return;
    render(result.content);
    expect(
      screen.getByRole("heading", { name: "Sin permiso" }),
    ).toBeInTheDocument();
  });
});
