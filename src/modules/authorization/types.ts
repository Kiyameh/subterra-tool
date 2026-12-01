import type { SessionUser } from "@/modules/authentication/types";

export const CLUB_MEMBER_ROLES = ["admin", "editor"] as const;

export type ClubMemberRole = (typeof CLUB_MEMBER_ROLES)[number];

export interface ClubMember {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: ClubMemberRole;
}

export interface ClubMemberDocument {
  _id: unknown;
  uid: string;
  email?: string | null;
  displayName?: string | null;
  role: ClubMemberRole;
}

export type ClubMemberAccess =
  | { ok: true; session: SessionUser; member: ClubMember }
  | { ok: false; reason: "unauthenticated"; message: string }
  | {
      ok: false;
      reason: "forbidden";
      session: SessionUser;
      message: string;
    };
