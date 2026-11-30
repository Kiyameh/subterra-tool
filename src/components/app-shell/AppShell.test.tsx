import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MAIN_CONTENT_ID } from "@/components/skip-to-content/SkipToContent";

import { AppShell } from "./AppShell";

describe("AppShell", () => {
  it("exposes skip link, banner, main navigation, and main content", () => {
    render(
      <AppShell>
        <p>Contenido de prueba</p>
      </AppShell>,
    );

    const skipLink = screen.getByRole("link", { name: "Saltar al contenido" });
    expect(skipLink).toHaveAttribute("href", `#${MAIN_CONTENT_ID}`);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Subterra" })).toHaveAttribute(
      "href",
      "/",
    );

    const navigation = screen.getByRole("navigation", { name: "Principal" });
    expect(navigation).toBeInTheDocument();
    const homeLink = screen.getByRole("link", { name: "Inicio" });
    expect(homeLink).toHaveAttribute("href", "/");
    expect(homeLink).toHaveAttribute("aria-current", "page");
    expect(screen.getAllByRole("link", { name: "Inicio" })).toHaveLength(1);

    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", MAIN_CONTENT_ID);
    expect(main).toHaveTextContent("Contenido de prueba");
  });
});
