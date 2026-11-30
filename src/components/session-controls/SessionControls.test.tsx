import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  signInWithGoogle,
  signOutCurrentUser,
  subscribeToAuthUser,
} from "@/lib/firebase-auth-client";
import { SessionControls } from "./SessionControls";

vi.mock("@/lib/firebase-auth-client", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@/lib/firebase-auth-client")>();

  return {
    ...actual,
    signInWithGoogle: vi.fn(),
    signOutCurrentUser: vi.fn(),
    subscribeToAuthUser: vi.fn(),
  };
});

const signInWithGoogleMock = vi.mocked(signInWithGoogle);
const signOutCurrentUserMock = vi.mocked(signOutCurrentUser);
const subscribeToAuthUserMock = vi.mocked(subscribeToAuthUser);

beforeEach(() => {
  signInWithGoogleMock.mockReset();
  signOutCurrentUserMock.mockReset();
  subscribeToAuthUserMock.mockReset();
  subscribeToAuthUserMock.mockImplementation((onUser) => {
    onUser(null);
    return () => undefined;
  });
});

describe("SessionControls", () => {
  it("offers Google sign-in when there is no session", async () => {
    const user = userEvent.setup();
    signInWithGoogleMock.mockResolvedValue(undefined);

    render(<SessionControls />);

    await user.click(screen.getByRole("button", { name: "Entrar con Google" }));

    expect(signInWithGoogleMock).toHaveBeenCalledOnce();
  });

  it("shows the signed-in identity and signs out", async () => {
    const user = userEvent.setup();
    subscribeToAuthUserMock.mockImplementation((onUser) => {
      onUser({
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
      });
      return () => undefined;
    });
    signOutCurrentUserMock.mockResolvedValue(undefined);

    render(<SessionControls />);

    expect(screen.getByText("Ada (ada@example.com)")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Salir" }));

    expect(signOutCurrentUserMock).toHaveBeenCalledOnce();
  });

  it("announces a visible error when sign-in fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    signInWithGoogleMock.mockRejectedValue({
      code: "auth/unauthorized-domain",
    });

    render(<SessionControls />);

    await user.click(screen.getByRole("button", { name: "Entrar con Google" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Este dominio no está autorizado en Firebase.",
    );
    vi.mocked(console.error).mockRestore();
  });

  it("announces missing Firebase config without blocking the header", () => {
    subscribeToAuthUserMock.mockImplementation((onUser, onError) => {
      onError?.("Falta NEXT_PUBLIC_FIREBASE_API_KEY.");
      onUser(null);
      return () => undefined;
    });

    render(<SessionControls />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Falta NEXT_PUBLIC_FIREBASE_API_KEY.",
    );
    expect(
      screen.getByRole("button", { name: "Entrar con Google" }),
    ).toBeDisabled();
  });
});
