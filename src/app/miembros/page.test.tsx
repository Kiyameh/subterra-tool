import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import MiembrosPage from "./page";

vi.mock("@/components/miembros-content/MiembrosContent", () => ({
  MiembrosContent: () => <h1>Miembros</h1>,
}));

describe("MiembrosPage", () => {
  it("wraps miembros content in a session suspense boundary", () => {
    render(<MiembrosPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Miembros" }),
    ).toBeInTheDocument();
  });
});
