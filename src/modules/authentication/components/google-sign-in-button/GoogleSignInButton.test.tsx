import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { signInWithGoogle } from "../../functions/client/firebase-web-user";
import { createSession } from "../../functions/session/session";

import { GoogleSignInButton } from "./GoogleSignInButton";

const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("../../functions/session/session", () => ({
  createSession: vi.fn(),
}));

vi.mock("../../functions/client/firebase-web-user", () => ({
  signInWithGoogle: vi.fn(),
}));

const createSessionMock = vi.mocked(createSession);
const signInWithGoogleMock = vi.mocked(signInWithGoogle);

beforeEach(() => {
  refreshMock.mockReset();
  createSessionMock.mockReset();
  signInWithGoogleMock.mockReset();
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "test-api-key");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "demo.firebaseapp.com");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "demo-project");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "1:123:web:abc");
});

describe("GoogleSignInButton", () => {
  it("creates a server session after Google sign-in", async () => {
    const user = userEvent.setup();
    signInWithGoogleMock.mockResolvedValue("id-token");
    createSessionMock.mockResolvedValue({ ok: true });

    render(<GoogleSignInButton />);

    await user.click(screen.getByRole("button", { name: "Entrar con Google" }));

    expect(signInWithGoogleMock).toHaveBeenCalledOnce();
    expect(createSessionMock).toHaveBeenCalledWith("id-token");
    expect(refreshMock).toHaveBeenCalledOnce();
  });

  it("announces a visible error when the server rejects the session", async () => {
    const user = userEvent.setup();
    signInWithGoogleMock.mockResolvedValue("id-token");
    createSessionMock.mockResolvedValue({
      ok: false,
      message: "No se pudo iniciar la sesión en el servidor.",
    });

    render(<GoogleSignInButton />);

    await user.click(screen.getByRole("button", { name: "Entrar con Google" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No se pudo iniciar la sesión en el servidor.",
    );
    expect(refreshMock).not.toHaveBeenCalled();
  });
});
