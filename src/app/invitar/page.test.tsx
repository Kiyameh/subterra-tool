import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import InvitarPage from "./page";

vi.mock("@/components/invitar-content/InvitarContent", () => ({
  InvitarContent: () => <p>Canje</p>,
}));

describe("InvitarPage", () => {
  it("pinta el título estático y envuelve el canje en Suspense", () => {
    render(<InvitarPage searchParams={Promise.resolve({ codigo: "abc" })} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Invitación al club" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Canje")).toBeInTheDocument();
  });
});
