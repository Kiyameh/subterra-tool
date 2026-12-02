import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { requireClubAccess } from "@/features/authorization/services/require-club-access";

import { HomeContent } from "./HomeContent";

vi.mock("@/features/authorization/services/require-club-access", () => ({
  requireClubAccess: vi.fn(),
}));

vi.mock(
  "@/features/authorization/services/find-pending-access-request-by-uid",
  () => ({
    findPendingAccessRequestByUid: vi.fn().mockResolvedValue(null),
  }),
);

vi.mock(
  "@/features/authentication/components/session-identify/SessionIdentify",
  () => ({
    SessionIdentify: () => <h1>Identificación</h1>,
  }),
);

vi.mock(
  "@/features/authorization/components/access-denied/AccessDenied",
  () => ({
    AccessDenied: () => <h1>Sin acceso</h1>,
  }),
);

vi.mock(
  "@/features/database-connection/components/database-connection-check/DatabaseConnectionCheck",
  () => ({
    DatabaseConnectionCheck: () => (
      <button type="button">Comprobar conexión</button>
    ),
  }),
);

const requireClubAccessMock = vi.mocked(requireClubAccess);

beforeEach(() => {
  requireClubAccessMock.mockReset();
});

describe("HomeContent", () => {
  it("shows identification without a server session", async () => {
    requireClubAccessMock.mockResolvedValue({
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

    render(await HomeContent());

    expect(
      screen.getByRole("heading", { name: "Sin acceso" }),
    ).toBeInTheDocument();
  });

  it("shows the tool home for club members", async () => {
    requireClubAccessMock.mockResolvedValue({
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
