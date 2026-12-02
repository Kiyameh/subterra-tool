import { sessionUserLabel } from "@/features/authentication/domain/session-user-label";

import type { ClubMember } from "../../types";
import { RemoveReaderButton } from "../remove-reader-button/RemoveReaderButton";

interface MembersListProps {
  members: ClubMember[];
}

const ROLE_LABEL: Record<ClubMember["role"], string> = {
  admin: "Administración",
  reader: "Lector",
};

/**
 * @description Listado de grants del club; solo se puede quitar a lectores.
 */
export function MembersList({ members }: MembersListProps) {
  return (
    <section aria-labelledby="miembros-heading">
      <h1
        id="miembros-heading"
        className="text-xl font-semibold tracking-tight"
      >
        Miembros
      </h1>
      <ul className="mt-4 space-y-3">
        {members.map((member) => (
          <li
            key={member.uid}
            className="border-border bg-card flex flex-wrap items-center justify-between gap-3 rounded-md border p-3"
          >
            <div>
              <p className="text-sm font-medium">
                {sessionUserLabel({
                  uid: member.uid,
                  email: member.email,
                  displayName: member.displayName,
                })}
              </p>
              <p className="text-muted-foreground text-xs">
                {ROLE_LABEL[member.role]} · {member.uid}
              </p>
            </div>
            {member.role === "reader" ? (
              <RemoveReaderButton uid={member.uid} />
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
