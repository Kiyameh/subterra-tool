import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SessionIdentify } from "./SessionIdentify";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

describe("SessionIdentify", () => {
  it("offers Google sign-in in the main identification copy", () => {
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "test-api-key");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", "demo.firebaseapp.com");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "demo-project");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "1:123:web:abc");

    render(<SessionIdentify />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Identificación" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Entrar con Google" }),
    ).toBeInTheDocument();
  });
});
