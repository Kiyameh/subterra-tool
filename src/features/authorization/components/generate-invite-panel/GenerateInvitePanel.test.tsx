import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { generateOpenInvite } from "../../actions/generate-open-invite";
import { GenerateInvitePanel } from "./GenerateInvitePanel";

vi.mock("../../actions/generate-open-invite", () => ({
  generateOpenInvite: vi.fn(),
}));

const generateOpenInviteMock = vi.mocked(generateOpenInvite);

beforeEach(() => {
  generateOpenInviteMock.mockReset();
});

describe("GenerateInvitePanel", () => {
  it("genera y copia el enlace sin enviar correo", async () => {
    const user = userEvent.setup();
    generateOpenInviteMock.mockResolvedValue({
      ok: true,
      path: "/invitar?codigo=abc",
    });

    render(<GenerateInvitePanel />);
    await user.click(
      screen.getByRole("button", { name: "Generar invitación" }),
    );

    const input = screen.getByLabelText("Enlace de invitación");
    expect(input).toHaveValue(`${window.location.origin}/invitar?codigo=abc`);

    await user.click(screen.getByRole("button", { name: "Copiar enlace" }));
    expect(screen.getByRole("status")).toHaveTextContent("Enlace copiado.");
  });
});
