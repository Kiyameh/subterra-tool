import { sessionUserLabel } from "@/features/authentication/domain/session-user-label";

import type { AccessRequest } from "../../types";
import { AcceptAccessRequestButton } from "../accept-access-request-button/AcceptAccessRequestButton";

interface PendingRequestsInboxProps {
  requests: AccessRequest[];
}

/**
 * @description Bandeja de peticiones pendientes para administración.
 */
export function PendingRequestsInbox({ requests }: PendingRequestsInboxProps) {
  return (
    <section aria-labelledby="peticiones-heading">
      <h1
        id="peticiones-heading"
        className="text-xl font-semibold tracking-tight"
      >
        Peticiones pendientes
      </h1>
      {requests.length === 0 ? (
        <p className="text-muted-foreground mt-3 text-sm">
          No hay peticiones pendientes.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {requests.map((request) => (
            <li
              key={request.uid}
              className="border-border bg-card flex flex-wrap items-center justify-between gap-3 rounded-md border p-3"
            >
              <div>
                <p className="text-sm font-medium">
                  {sessionUserLabel({
                    uid: request.uid,
                    email: request.email,
                    displayName: request.displayName,
                  })}
                </p>
                <p className="text-muted-foreground text-xs">{request.uid}</p>
              </div>
              <AcceptAccessRequestButton uid={request.uid} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
