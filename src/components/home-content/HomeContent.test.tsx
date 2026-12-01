import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { requireClubMember } from "@/modules/authorization/functions/require-club-member";

import { HomeContent } from "./HomeContent";

vi.mock("@/modules/authorization/functions/require-club-member", () => ({
  requireClubMember: vi.fn(),
}));

vi.mock(
  "@/modules/authentication/components/session-identify/SessionIdentify",
  () => ({
    SessionIdentify: () => <h1>Identificación</h1>,
  }),
);

vi.mock(
  "@/modules/authorization/components/access-denied/AccessDenied",
  () => ({
    AccessDenied: () => <h1>Sin acceso</h1>,
  }),
);

vi.mock(
  "@/modules/database/components/database-connection-check/DatabaseConnectionCheck",
  () => ({
    DatabaseConnectionCheck: () => (
      <button type="button">Comprobar conexión</button>
    ),
  }),
);

const requireClubMemberMock = vi.mocked(requireClubMember);

beforeEach(() => {
  requireClubMemberMock.mockReset();
});

describe("HomeContent", () => {
  it("shows identification without a server session", async () => {
    requireClubMemberMock.mockResolvedValue({
      ok: false,
      reason: "unauthenticated",
      message: "Debes identificarte para continuar.",
    });

    render(await HomeContent());

    expect(
      screen.getByRole("heading", { name: "Identificación" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Comprobar conexión" }),
    ).not.toBeInTheDocument();
  });

  it("shows access denied when the session is not a club member", async () => {
    requireClubMemberMock.mockResolvedValue({
      ok: false,
      reason: "forbidden",
      session: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      },
      message: "No tienes acceso a este club.",
    });

    render(await HomeContent());

    expect(
      screen.getByRole("heading", { name: "Sin acceso" }),
    ).toBeInTheDocument();
  });

  it("shows the tool home for club members", async () => {
    requireClubMemberMock.mockResolvedValue({
      ok: true,
      session: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      },
      member: {
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
        role: "admin",
      },
    });

    render(await HomeContent());

    expect(
      screen.getByRole("heading", { level: 1, name: "Inicio" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Comprobar conexión" }),
    ).toBeInTheDocument();
  });
});
