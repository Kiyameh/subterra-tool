import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { MAIN_CONTENT_ID } from "@/components/skip-to-content/SkipToContent";

import { AppShell } from "./AppShell";

vi.mock("@/components/site-header/SiteHeader", () => ({
  SiteHeader: () => (
    <header>
      <span>Subterra</span>
      <nav aria-label="Principal">
        <span>Inicio</span>
      </nav>
      <button type="button">Entrar con Google</button>
    </header>
  ),
}));

describe("AppShell", () => {
  it("exposes skip link, banner chrome, and always renders children", () => {
    render(
      <AppShell>
        <p>Contenido de prueba</p>
      </AppShell>,
    );

    const skipLink = screen.getByRole("link", { name: "Saltar al contenido" });
    expect(skipLink).toHaveAttribute("href", `#${MAIN_CONTENT_ID}`);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByText("Subterra")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Principal" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Entrar con Google" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Contenido de prueba")).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", MAIN_CONTENT_ID);
  });
});
