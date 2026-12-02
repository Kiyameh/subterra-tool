import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AccessDenied } from "./AccessDenied";

vi.mock("../request-access-button/RequestAccessButton", () => ({
  RequestAccessButton: () => <button type="button">Solicitar acceso</button>,
}));

const sessionUser = {
  uid: "uid-1",
  email: "ada@example.com",
  displayName: "Ada",
};

describe("AccessDenied", () => {
  it("ofrece solicitar acceso cuando no hay petición pendiente", () => {
    render(
      <AccessDenied sessionUser={sessionUser} hasPendingRequest={false} />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Sin acceso" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Ada \(ada@example.com\)/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Solicitar acceso" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("indica que la petición está en espera y no invita a enviar otra", () => {
    render(<AccessDenied sessionUser={sessionUser} hasPendingRequest={true} />);

    expect(screen.getByRole("status")).toHaveTextContent(
      /petición está en espera/i,
    );
    expect(
      screen.queryByRole("button", { name: "Solicitar acceso" }),
    ).not.toBeInTheDocument();
  });
});
