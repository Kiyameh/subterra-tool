import Link from "next/link";
import { Suspense, type ReactNode } from "react";

import { SessionControls } from "@/modules/authentication/components/session-controls/SessionControls";
import { getSessionUser } from "@/modules/authentication/functions/session/get-session-user";

const HOME_HREF = "/";

function SiteHeaderChrome({ sessionControls }: { sessionControls: ReactNode }) {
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
                aria-current="page"
                className="text-foreground text-sm font-medium"
              >
                Inicio
              </Link>
            </li>
          </ul>
        </nav>
        {sessionControls}
      </div>
    </header>
  );
}

async function SiteHeaderSession() {
  const sessionUser = await getSessionUser();
  return <SessionControls sessionUser={sessionUser} />;
}

/**
 * @description Cabecera persistente: marca, navegación principal e identidad de sesión de servidor.
 */
export function SiteHeader() {
  return (
    <SiteHeaderChrome
      sessionControls={
        <Suspense
          fallback={
            <p
              className="text-muted-foreground ml-auto text-sm"
              aria-live="polite"
            >
              Comprobando sesión…
            </p>
          }
        >
          <SiteHeaderSession />
        </Suspense>
      }
    />
  );
}
