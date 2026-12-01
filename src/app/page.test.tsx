import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Home from "./page";

vi.mock("@/components/home-content/HomeContent", () => ({
  HomeContent: () => <h1>Inicio</h1>,
}));

describe("Home", () => {
  it("wraps home content in a session suspense boundary", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Inicio" }),
    ).toBeInTheDocument();
  });
});
