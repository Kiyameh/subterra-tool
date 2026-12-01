import { sessionUserLabel } from "@/modules/authentication/functions/session/session-user-label";
import type { SessionUser } from "@/modules/authentication/types";

interface AccessDeniedProps {
  sessionUser: SessionUser;
}

/**
 * @description Pantalla cuando hay sesión Firebase pero la identidad no es miembro de este club.
 */
export function AccessDenied({ sessionUser }: AccessDeniedProps) {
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
        acceso a este club. Si crees que deberías entrar, contacta con quien
        administra el despliegue. Puedes salir desde la cabecera.
      </p>
    </section>
  );
}
