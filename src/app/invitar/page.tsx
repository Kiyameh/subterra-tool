import { Suspense } from "react";

import { InvitarContent } from "@/components/invitar-content/InvitarContent";
import { INVITE_QUERY_PARAM } from "@/features/authorization/authorization.config";

interface InvitarPageProps {
  searchParams: Promise<{ [INVITE_QUERY_PARAM]?: string | string[] }>;
}

export default function InvitarPage({ searchParams }: InvitarPageProps) {
  return (
    <section aria-labelledby="invitar-heading">
      <h1 id="invitar-heading" className="text-xl font-semibold tracking-tight">
        Invitación al club
      </h1>
      <Suspense
        fallback={
          <p className="text-muted-foreground mt-3 text-sm" aria-live="polite">
            Comprobando sesión…
          </p>
        }
      >
        <InvitarContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
