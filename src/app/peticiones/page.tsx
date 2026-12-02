import { Suspense } from "react";

import { PeticionesContent } from "@/components/peticiones-content/PeticionesContent";

export default function PeticionesPage() {
  return (
    <Suspense
      fallback={
        <p className="text-muted-foreground text-sm" aria-live="polite">
          Comprobando sesión…
        </p>
      }
    >
      <PeticionesContent />
    </Suspense>
  );
}
