import Link from "next/link";

import { SessionControls } from "@/components/session-controls/SessionControls";

const HOME_HREF = "/";

/**
 * @description Cabecera persistente: nombre del producto y la navegación principal (Inicio). Se usa en el app shell.
 */
export function SiteHeader() {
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
        <SessionControls />
      </div>
    </header>
  );
}
