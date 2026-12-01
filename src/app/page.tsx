import { Suspense } from "react";

import { HomeContent } from "@/components/home-content/HomeContent";

export default function Home() {
  return (
    <Suspense
      fallback={
        <p className="text-muted-foreground text-sm" aria-live="polite">
          Comprobando sesión…
        </p>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
