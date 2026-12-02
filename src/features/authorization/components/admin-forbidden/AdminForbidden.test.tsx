import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AdminForbidden } from "./AdminForbidden";

describe("AdminForbidden", () => {
  it("explica que la vista es solo de administración", () => {
    render(<AdminForbidden />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Sin permiso" }),
    ).toBeInTheDocument();
  });
});
