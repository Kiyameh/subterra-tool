import { SessionIdentify } from "@/modules/authentication/components/session-identify/SessionIdentify";
import { AccessDenied } from "@/modules/authorization/components/access-denied/AccessDenied";
import { requireClubMember } from "@/modules/authorization/functions/require-club-member";
import { DatabaseConnectionCheck } from "@/modules/database/components/database-connection-check/DatabaseConnectionCheck";

/**
 * @description Contenido de Inicio según sesión de servidor y membresía local del club.
 */
export async function HomeContent() {
  const access = await requireClubMember();

  if (!access.ok && access.reason === "unauthenticated")
    return <SessionIdentify />;

  if (!access.ok) return <AccessDenied sessionUser={access.session} />;

  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Inicio</h1>
      <DatabaseConnectionCheck />
    </>
  );
}
