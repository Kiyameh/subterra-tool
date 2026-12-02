import { SessionIdentify } from "@/features/authentication/components/session-identify/SessionIdentify";
import { AccessDenied } from "@/features/authorization/components/access-denied/AccessDenied";
import { findPendingAccessRequestByUid } from "@/features/authorization/services/find-pending-access-request-by-uid";
import { requireClubAccess } from "@/features/authorization/services/require-club-access";
import { DatabaseConnectionCheck } from "@/features/database-connection/components/database-connection-check/DatabaseConnectionCheck";

/**
 * @description Contenido de Inicio según sesión de servidor y membresía local del club.
 */
export async function HomeContent() {
  const access = await requireClubAccess("member");

  if (!access.ok && access.reason === "unauthenticated")
    return <SessionIdentify />;

  if (!access.ok) {
    const pending = await findPendingAccessRequestByUid(access.session.uid);
    return (
      <AccessDenied
        sessionUser={access.session}
        hasPendingRequest={pending !== null}
      />
    );
  }

  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Inicio</h1>
      <DatabaseConnectionCheck />
    </>
  );
}
