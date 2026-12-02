import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import PeticionesPage from "./page";

vi.mock("@/components/peticiones-content/PeticionesContent", () => ({
  PeticionesContent: () => <h1>Peticiones pendientes</h1>,
}));

describe("PeticionesPage", () => {
  it("wraps peticiones content in a session suspense boundary", () => {
    render(<PeticionesPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Peticiones pendientes" }),
    ).toBeInTheDocument();
  });
});
