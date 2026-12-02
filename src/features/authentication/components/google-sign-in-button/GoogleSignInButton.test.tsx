import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { signInWithGoogle } from "../../services/firebase-web-user";
import { createSession } from "../../actions/session";

import { GoogleSignInButton } from "./GoogleSignInButton";

const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("../../actions/session", () => ({
  createSession: vi.fn(),
}));

vi.mock("../../services/firebase-web-user", () => ({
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

  it("muestra el error de Google sin console.error", async () => {
    const user = userEvent.setup();
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    signInWithGoogleMock.mockRejectedValue({
      code: "auth/popup-closed-by-user",
    });

    render(<GoogleSignInButton />);

    await user.click(screen.getByRole("button", { name: "Entrar con Google" }));

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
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
