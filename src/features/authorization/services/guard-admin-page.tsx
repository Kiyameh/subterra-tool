import type { ReactNode } from "react";

import { SessionIdentify } from "@/features/authentication/components/session-identify/SessionIdentify";
import type { SessionUser } from "@/features/authentication/types";

import { AccessDenied } from "../components/access-denied/AccessDenied";
import { AdminForbidden } from "../components/admin-forbidden/AdminForbidden";
import type { ClubMember } from "../types";
import { findPendingAccessRequestByUid } from "./find-pending-access-request-by-uid";
import { findMemberByUid } from "./find-member-by-uid";
import { requireClubAccess } from "./require-club-access";

export type AdminPageAccess =
  | { ok: true; session: SessionUser; member: ClubMember }
  | { ok: false; content: ReactNode };

/**
 * @description Resuelve una página de admin: login, sin membresía, reader o grant admin.
 */
export async function guardAdminPage(): Promise<AdminPageAccess> {
  const access = await requireClubAccess("admin");

  if (access.ok) return access;

  if (access.reason === "unauthenticated")
    return { ok: false, content: <SessionIdentify /> };

  const member = await findMemberByUid(access.session.uid);
  if (member) return { ok: false, content: <AdminForbidden /> };

  const pending = await findPendingAccessRequestByUid(access.session.uid);
  return {
    ok: false,
    content: (
      <AccessDenied
        sessionUser={access.session}
        hasPendingRequest={pending !== null}
      />
    ),
  };
}
