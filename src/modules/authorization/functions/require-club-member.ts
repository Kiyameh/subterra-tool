import "server-only";

import { getSessionUser } from "@/modules/authentication/functions/session/get-session-user";

import type { ClubMemberAccess } from "../types";
import { findMemberByUid } from "./find-member-by-uid";

export async function requireClubMember(): Promise<ClubMemberAccess> {
  const session = await getSessionUser();

  if (!session)
    return {
      ok: false,
      reason: "unauthenticated",
      message: "Debes identificarte para continuar.",
    };

  const member = await findMemberByUid(session.uid);

  if (!member)
    return {
      ok: false,
      reason: "forbidden",
      session,
      message: "No tienes acceso a este club.",
    };

  return { ok: true, session, member };
}
