import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PendingRequestsInbox } from "./PendingRequestsInbox";

vi.mock("../accept-access-request-button/AcceptAccessRequestButton", () => ({
  AcceptAccessRequestButton: ({ uid }: { uid: string }) => (
    <button type="button">Aceptar {uid}</button>
  ),
}));

describe("PendingRequestsInbox", () => {
  it("muestra estado vacío", () => {
    render(<PendingRequestsInbox requests={[]} />);

    expect(
      screen.getByRole("heading", { name: "Peticiones pendientes" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("No hay peticiones pendientes."),
    ).toBeInTheDocument();
  });

  it("lista peticiones con etiqueta y acción de aceptar", () => {
    render(
      <PendingRequestsInbox
        requests={[
          {
            id: "req-1",
            uid: "uid-1",
            email: "ada@example.com",
            displayName: "Ada",
            status: "pending",
          },
        ]}
      />,
    );

    expect(screen.getByText(/Ada \(ada@example.com\)/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Aceptar uid-1" }),
    ).toBeInTheDocument();
  });
});
