import { Suspense } from "react";

import { MiembrosContent } from "@/components/miembros-content/MiembrosContent";

export default function MiembrosPage() {
  return (
    <Suspense
      fallback={
        <p className="text-muted-foreground text-sm" aria-live="polite">
          Comprobando sesión…
        </p>
      }
    >
      <MiembrosContent />
    </Suspense>
  );
}
