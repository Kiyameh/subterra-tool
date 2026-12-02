import { PendingRequestsInbox } from "@/features/authorization/components/pending-requests-inbox/PendingRequestsInbox";
import { listPendingAccessRequests } from "@/features/authorization/services/list-pending-access-requests";
import { guardAdminPage } from "@/features/authorization/services/guard-admin-page";

/**
 * @description Contenido de Peticiones según sesión y rol de administración.
 */
export async function PeticionesContent() {
  const access = await guardAdminPage();
  if (!access.ok) return access.content;

  const requests = await listPendingAccessRequests();
  return <PendingRequestsInbox requests={requests} />;
}
