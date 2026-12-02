import { sessionUserLabel } from "@/features/authentication/domain/session-user-label";
import type { SessionUser } from "@/features/authentication/types";

import { RequestAccessButton } from "../request-access-button/RequestAccessButton";

interface AccessDeniedProps {
  sessionUser: SessionUser;
  hasPendingRequest: boolean;
}

/**
 * @description Pantalla cuando hay sesión Firebase pero la identidad no es miembro de este club.
 */
export function AccessDenied({
  sessionUser,
  hasPendingRequest,
}: AccessDeniedProps) {
  return (
    <section aria-labelledby="acceso-denegado-heading">
      <h1
        id="acceso-denegado-heading"
        className="text-xl font-semibold tracking-tight"
      >
        Sin acceso
      </h1>
      <p className="text-muted-foreground mt-3 max-w-prose text-sm">
        Estás identificado como {sessionUserLabel(sessionUser)}, pero no tienes
        acceso a este club. Puedes salir desde la cabecera.
      </p>
      <p className="text-muted-foreground mt-2 max-w-prose text-sm">
        Identificador: {sessionUser.uid}
      </p>
      {hasPendingRequest ? (
        <p className="mt-4 max-w-prose text-sm" role="status">
          Tu petición está en espera de revisión.
        </p>
      ) : (
        <RequestAccessButton />
      )}
    </section>
  );
}
