import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteHeaderChrome } from "./SiteHeader";

describe("SiteHeaderChrome", () => {
  it("oculta Peticiones y Miembros si no es admin", () => {
    render(
      <SiteHeaderChrome isAdmin={false} sessionControls={<p>sesión</p>} />,
    );

    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Peticiones" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Miembros" }),
    ).not.toBeInTheDocument();
  });

  it("muestra Peticiones y Miembros para un admin", () => {
    render(<SiteHeaderChrome isAdmin={true} sessionControls={<p>sesión</p>} />);

    expect(screen.getByRole("link", { name: "Peticiones" })).toHaveAttribute(
      "href",
      "/peticiones",
    );
    expect(screen.getByRole("link", { name: "Miembros" })).toHaveAttribute(
      "href",
      "/miembros",
    );
  });
});
