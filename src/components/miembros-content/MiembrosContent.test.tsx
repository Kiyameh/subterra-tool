import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { guardAdminPage } from "@/features/authorization/services/guard-admin-page";
import { listClubMembers } from "@/features/authorization/services/list-club-members";

import { MiembrosContent } from "./MiembrosContent";

vi.mock("@/features/authorization/services/guard-admin-page", () => ({
  guardAdminPage: vi.fn(),
}));

vi.mock("@/features/authorization/services/list-club-members", () => ({
  listClubMembers: vi.fn(),
}));

vi.mock("@/features/authorization/components/members-list/MembersList", () => ({
  MembersList: () => <h1>Miembros</h1>,
}));

vi.mock(
  "@/features/authorization/components/generate-invite-panel/GenerateInvitePanel",
  () => ({
    GenerateInvitePanel: () => (
      <button type="button">Generar invitación</button>
    ),
  }),
);

const guardAdminPageMock = vi.mocked(guardAdminPage);
const listClubMembersMock = vi.mocked(listClubMembers);

beforeEach(() => {
  guardAdminPageMock.mockReset();
  listClubMembersMock.mockReset();
});

describe("MiembrosContent", () => {
  it("deniega a quien no es admin", async () => {
    guardAdminPageMock.mockResolvedValue({
      ok: false,
      content: <h1>Sin permiso</h1>,
    });

    render(await MiembrosContent());

    expect(
      screen.getByRole("heading", { name: "Sin permiso" }),
    ).toBeInTheDocument();
    expect(listClubMembersMock).not.toHaveBeenCalled();
  });

  it("muestra listado e invitaciones para un admin", async () => {
    guardAdminPageMock.mockResolvedValue({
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
    listClubMembersMock.mockResolvedValue([]);

    render(await MiembrosContent());

    expect(
      screen.getByRole("heading", { name: "Miembros" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Generar invitación" }),
    ).toBeInTheDocument();
  });
});
