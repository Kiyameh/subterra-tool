import "server-only";

import { getSessionUser } from "@/features/authentication/services/get-session-user";

import type {
  ClubAccessRequirement,
  ClubMemberAccess,
  ClubMemberRole,
} from "../types";
import { findMemberByUid } from "./find-member-by-uid";

const UNAUTHENTICATED_MESSAGE = "Debes identificarte para continuar.";
const FORBIDDEN_MESSAGE = "No tienes acceso a este club.";

function meetsRequirement(
  role: ClubMemberRole,
  requirement: ClubAccessRequirement,
): boolean {
  if (requirement === "member") return true;
  return role === requirement;
}

/**
 * @description Comprueba sesión y grant del club: cualquier miembro o un rol concreto.
 */
export async function requireClubAccess(
  requirement: ClubAccessRequirement,
): Promise<ClubMemberAccess> {
  const session = await getSessionUser();

  if (!session)
    return {
      ok: false,
      reason: "unauthenticated",
      message: UNAUTHENTICATED_MESSAGE,
    };

  const member = await findMemberByUid(session.uid);

  if (!member)
    return {
      ok: false,
      reason: "forbidden",
      session,
      message: FORBIDDEN_MESSAGE,
    };

  if (!meetsRequirement(member.role, requirement))
    return {
      ok: false,
      reason: "forbidden",
      session,
      message: FORBIDDEN_MESSAGE,
    };

  return { ok: true, session, member };
}
