import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { redeemOpenInvite } from "../../actions/redeem-open-invite";
import { RedeemInviteForm } from "./RedeemInviteForm";

const replaceMock = vi.fn();
const refreshMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock, refresh: refreshMock }),
}));

vi.mock("../../actions/redeem-open-invite", () => ({
  redeemOpenInvite: vi.fn(),
}));

const redeemOpenInviteMock = vi.mocked(redeemOpenInvite);

beforeEach(() => {
  replaceMock.mockReset();
  refreshMock.mockReset();
  redeemOpenInviteMock.mockReset();
});

describe("RedeemInviteForm", () => {
  it("canjea el token y va a inicio", async () => {
    const user = userEvent.setup();
    redeemOpenInviteMock.mockResolvedValue({ ok: true });

    render(<RedeemInviteForm token="abc" />);
    await user.click(screen.getByRole("button", { name: "Unirme al club" }));

    expect(redeemOpenInviteMock).toHaveBeenCalledWith("abc");
    expect(replaceMock).toHaveBeenCalledWith("/");
  });
});
