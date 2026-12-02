import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { submitAccessRequest } from "../../actions/submit-access-request";
import { RequestAccessButton } from "./RequestAccessButton";

const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("../../actions/submit-access-request", () => ({
  submitAccessRequest: vi.fn(),
}));

const submitAccessRequestMock = vi.mocked(submitAccessRequest);

beforeEach(() => {
  refreshMock.mockReset();
  submitAccessRequestMock.mockReset();
});

describe("RequestAccessButton", () => {
  it("envía la petición y refresca al completar", async () => {
    const user = userEvent.setup();
    submitAccessRequestMock.mockResolvedValue({ ok: true });

    render(<RequestAccessButton />);
    await user.click(screen.getByRole("button", { name: "Solicitar acceso" }));

    expect(submitAccessRequestMock).toHaveBeenCalled();
    expect(refreshMock).toHaveBeenCalled();
  });

  it("muestra el error si la petición falla", async () => {
    const user = userEvent.setup();
    submitAccessRequestMock.mockResolvedValue({
      ok: false,
      reason: "unauthenticated",
      message: "Debes identificarte para continuar.",
    });

    render(<RequestAccessButton />);
    await user.click(screen.getByRole("button", { name: "Solicitar acceso" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Debes identificarte para continuar.",
    );
    expect(refreshMock).not.toHaveBeenCalled();
  });
});
