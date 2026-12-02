import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getSessionUser } from "@/features/authentication/services/get-session-user";

import { InvitarContent } from "./InvitarContent";

vi.mock("@/features/authentication/services/get-session-user", () => ({
  getSessionUser: vi.fn(),
}));

vi.mock(
  "@/features/authentication/components/google-sign-in-button/GoogleSignInButton",
  () => ({
    GoogleSignInButton: () => <button type="button">Entrar con Google</button>,
  }),
);

vi.mock(
  "@/features/authorization/components/redeem-invite-form/RedeemInviteForm",
  () => ({
    RedeemInviteForm: () => <button type="button">Unirme al club</button>,
  }),
);

const getSessionUserMock = vi.mocked(getSessionUser);

beforeEach(() => {
  getSessionUserMock.mockReset();
});

describe("InvitarContent", () => {
  it("pide identificación sin sesión y conserva el código", async () => {
    getSessionUserMock.mockResolvedValue(null);

    render(
      await InvitarContent({
        searchParams: Promise.resolve({ codigo: "abc" }),
      }),
    );

    expect(
      screen.getByRole("button", { name: "Entrar con Google" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Unirme al club" }),
    ).not.toBeInTheDocument();
  });

  it("ofrece canjear cuando hay sesión y código", async () => {
    getSessionUserMock.mockResolvedValue({
      uid: "uid-1",
      email: "ada@example.com",
      displayName: "Ada",
    });

    render(
      await InvitarContent({
        searchParams: Promise.resolve({ codigo: "abc" }),
      }),
    );

    expect(
      screen.getByRole("button", { name: "Unirme al club" }),
    ).toBeInTheDocument();
  });
});
