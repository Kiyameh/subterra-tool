import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { MembersList } from "./MembersList";

vi.mock("../remove-reader-button/RemoveReaderButton", () => ({
  RemoveReaderButton: ({ uid }: { uid: string }) => (
    <button type="button">Quitar {uid}</button>
  ),
}));

describe("MembersList", () => {
  it("lista roles y solo permite quitar readers", () => {
    render(
      <MembersList
        members={[
          {
            uid: "admin-1",
            email: "admin@example.com",
            displayName: "Admin",
            role: "admin",
          },
          {
            uid: "reader-1",
            email: "ada@example.com",
            displayName: "Ada",
            role: "reader",
          },
        ]}
      />,
    );

    expect(screen.getByText(/Administración/)).toBeInTheDocument();
    expect(screen.getByText(/Lector/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Quitar reader-1" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Quitar admin-1" }),
    ).not.toBeInTheDocument();
  });
});
