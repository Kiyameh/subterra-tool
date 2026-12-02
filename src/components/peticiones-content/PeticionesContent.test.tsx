import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { listPendingAccessRequests } from "@/features/authorization/services/list-pending-access-requests";
import { guardAdminPage } from "@/features/authorization/services/guard-admin-page";

import { PeticionesContent } from "./PeticionesContent";

vi.mock("@/features/authorization/services/guard-admin-page", () => ({
  guardAdminPage: vi.fn(),
}));

vi.mock(
  "@/features/authorization/services/list-pending-access-requests",
  () => ({
    listPendingAccessRequests: vi.fn(),
  }),
);

vi.mock(
  "@/features/authorization/components/pending-requests-inbox/PendingRequestsInbox",
  () => ({
    PendingRequestsInbox: ({ requests }: { requests: { uid: string }[] }) => (
      <h1>
        {requests.length === 0
          ? "Peticiones pendientes"
          : `Peticiones ${requests.length}`}
      </h1>
    ),
  }),
);

const guardAdminPageMock = vi.mocked(guardAdminPage);
const listPendingAccessRequestsMock = vi.mocked(listPendingAccessRequests);

beforeEach(() => {
  guardAdminPageMock.mockReset();
  listPendingAccessRequestsMock.mockReset();
});

describe("PeticionesContent", () => {
  it("muestra el denegado cuando la guarda admin falla", async () => {
    guardAdminPageMock.mockResolvedValue({
      ok: false,
      content: <h1>Sin permiso</h1>,
    });

    render(await PeticionesContent());

    expect(
      screen.getByRole("heading", { name: "Sin permiso" }),
    ).toBeInTheDocument();
    expect(listPendingAccessRequestsMock).not.toHaveBeenCalled();
  });

  it("lista las peticiones pendientes para un admin", async () => {
    guardAdminPageMock.mockResolvedValue({
      ok: true,
      session: {
        uid: "admin-1",
        email: "admin@example.com",
        displayName: "Admin",
      },
      member: {
        uid: "admin-1",
        email: "admin@example.com",
        displayName: "Admin",
        role: "admin",
      },
    });
    listPendingAccessRequestsMock.mockResolvedValue([
      {
        id: "req-1",
        uid: "uid-1",
        email: "ada@example.com",
        displayName: "Ada",
        status: "pending",
      },
    ]);

    render(await PeticionesContent());

    expect(
      screen.getByRole("heading", { name: "Peticiones 1" }),
    ).toBeInTheDocument();
  });
});
