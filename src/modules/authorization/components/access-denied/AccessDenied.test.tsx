import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AccessDenied } from "./AccessDenied";

describe("AccessDenied", () => {
  it("explains missing club membership and points to sign-out", () => {
    render(
      <AccessDenied
        sessionUser={{
          uid: "uid-1",
          email: "ada@example.com",
          displayName: "Ada",
        }}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Sin acceso" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Ada \(ada@example.com\)/)).toBeInTheDocument();
    expect(
      screen.getByText(/no tienes acceso a este club/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/salir desde la cabecera/i)).toBeInTheDocument();
  });
});
