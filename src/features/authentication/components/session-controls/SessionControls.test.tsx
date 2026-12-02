import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { signOutCurrentUser } from "../../services/firebase-web-user";
import { destroySession } from "../../actions/session";

import { SessionControls } from "./SessionControls";

const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("../../actions/session", () => ({
  destroySession: vi.fn(),
}));

vi.mock("../../services/firebase-web-user", () => ({
  signOutCurrentUser: vi.fn(),
}));

const destroySessionMock = vi.mocked(destroySession);
const signOutCurrentUserMock = vi.mocked(signOutCurrentUser);

beforeEach(() => {
  refreshMock.mockReset();
  destroySessionMock.mockReset();
  signOutCurrentUserMock.mockReset();
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "test-api-key");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "demo.firebaseapp.com");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "demo-project");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "1:123:web:abc");
});

describe("SessionControls", () => {
  it("shows Google sign-in when there is no server session", () => {
    render(<SessionControls sessionUser={null} />);

    expect(
      screen.getByRole("button", { name: "Entrar con Google" }),
    ).toBeInTheDocument();
  });

  it("shows the server identity and clears the session on sign-out", async () => {
    const user = userEvent.setup();
    destroySessionMock.mockResolvedValue({ ok: true });
    signOutCurrentUserMock.mockResolvedValue(undefined);

    render(
      <SessionControls
        sessionUser={{
          uid: "uid-1",
          email: "ada@example.com",
          displayName: "Ada",
        }}
      />,
    );

    expect(screen.getByText("Ada (ada@example.com)")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Salir" }));

    expect(destroySessionMock).toHaveBeenCalledOnce();
    expect(signOutCurrentUserMock).toHaveBeenCalledOnce();
    expect(refreshMock).toHaveBeenCalledOnce();
  });

  it("refresca aunque falle el sign-out de Firebase y no usa console.error", async () => {
    const user = userEvent.setup();
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    destroySessionMock.mockResolvedValue({ ok: true });
    signOutCurrentUserMock.mockRejectedValue(new Error("client sign-out"));

    render(
      <SessionControls
        sessionUser={{
          uid: "uid-1",
          email: "ada@example.com",
          displayName: "Ada",
        }}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Salir" }));

    expect(refreshMock).toHaveBeenCalledOnce();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
