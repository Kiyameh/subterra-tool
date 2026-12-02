import Link from "next/link";
import { Suspense, type ReactNode } from "react";

import { SessionControls } from "@/features/authentication/components/session-controls/SessionControls";
import { getSessionUser } from "@/features/authentication/services/get-session-user";
import {
  HOME_HREF,
  MIEMBROS_HREF,
  PETICIONES_HREF,
} from "@/features/authorization/authorization.config";
import { findMemberByUid } from "@/features/authorization/services/find-member-by-uid";

interface SiteHeaderChromeProps {
  sessionControls: ReactNode;
  isAdmin: boolean;
}

/**
 * @description Marco visual de la cabecera; `isAdmin` controla los enlaces de administración.
 */
export function SiteHeaderChrome({
  sessionControls,
  isAdmin,
}: SiteHeaderChromeProps) {
  return (
    <header className="border-border bg-card border-b">
      <div className="flex flex-wrap items-start gap-4 px-4 py-3">
        <Link
          href={HOME_HREF}
          className="text-foreground text-sm font-semibold"
        >
          Subterra
        </Link>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-3">
            <li>
              <Link
                href={HOME_HREF}
                className="text-foreground text-sm font-medium"
              >
                Inicio
              </Link>
            </li>
            {isAdmin ? (
              <>
                <li>
                  <Link
                    href={PETICIONES_HREF}
                    className="text-foreground text-sm font-medium"
                  >
                    Peticiones
                  </Link>
                </li>
                <li>
                  <Link
                    href={MIEMBROS_HREF}
                    className="text-foreground text-sm font-medium"
                  >
                    Miembros
                  </Link>
                </li>
              </>
            ) : null}
          </ul>
        </nav>
        {sessionControls}
      </div>
    </header>
  );
}

async function SiteHeaderSession() {
  const sessionUser = await getSessionUser();
  const member = sessionUser ? await findMemberByUid(sessionUser.uid) : null;

  return (
    <SiteHeaderChrome
      isAdmin={member?.role === "admin"}
      sessionControls={<SessionControls sessionUser={sessionUser} />}
    />
  );
}

const sessionFallback = (
  <SiteHeaderChrome
    isAdmin={false}
    sessionControls={
      <p className="text-muted-foreground ml-auto text-sm" aria-live="polite">
        Comprobando sesión…
      </p>
    }
  />
);

/**
 * @description Cabecera persistente: marca, navegación principal e identidad de sesión de servidor.
 */
export function SiteHeader() {
  return (
    <Suspense fallback={sessionFallback}>{<SiteHeaderSession />}</Suspense>
  );
}
