import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { pingDatabase } from "../../utils/ping-database";

import { DatabaseConnectionCheck } from "./DatabaseConnectionCheck";

vi.mock("../../utils/ping-database", () => ({
  pingDatabase: vi.fn(),
}));

const pingDatabaseMock = vi.mocked(pingDatabase);

beforeEach(() => {
  pingDatabaseMock.mockReset();
});

describe("DatabaseConnectionCheck", () => {
  it("shows the selected database name after a successful ping", async () => {
    const user = userEvent.setup();
    pingDatabaseMock.mockResolvedValue({
      status: "ok",
      databaseName: "desarrollo",
    });

    render(<DatabaseConnectionCheck />);

    await user.click(
      screen.getByRole("button", { name: "Comprobar conexión" }),
    );

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Conectado a desarrollo",
    );
  });

  it("announces a visible error when the ping fails", async () => {
    const user = userEvent.setup();
    pingDatabaseMock.mockResolvedValue({
      status: "error",
      message: "Falta MONGODB_URI.",
    });

    render(<DatabaseConnectionCheck />);

    await user.click(
      screen.getByRole("button", { name: "Comprobar conexión" }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Falta MONGODB_URI.",
    );
  });
});
