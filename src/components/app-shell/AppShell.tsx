import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header/SiteHeader";
import {
  MAIN_CONTENT_ID,
  SkipToContent,
} from "@/components/skip-to-content/SkipToContent";

interface AppShellProps {
  children: ReactNode;
}

/**
 * @description Marco persistente de la herramienta: enlace de salto, cabecera y el contenido de cada página.
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <>
      <SkipToContent />
      <SiteHeader />
      <main id={MAIN_CONTENT_ID} className="px-4 py-6">
        {children}
      </main>
    </>
  );
}
