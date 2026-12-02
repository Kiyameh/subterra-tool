import type { ClubMember, ClubMemberDocument, ClubMemberRole } from "../types";

export function toClubMember(document: ClubMemberDocument): ClubMember {
  return {
    uid: document.uid,
    email: document.email ?? null,
    displayName: document.displayName ?? null,
    role: document.role as ClubMemberRole,
  };
}
