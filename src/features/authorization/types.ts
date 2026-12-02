import type { SessionUser } from "@/features/authentication/types";

export const CLUB_MEMBER_ROLES = ["admin", "reader"] as const;

export type ClubMemberRole = (typeof CLUB_MEMBER_ROLES)[number];

export const CLUB_ACCESS_MEMBER_REQUIREMENT = "member" as const;

export type ClubAccessRequirement =
  typeof CLUB_ACCESS_MEMBER_REQUIREMENT | ClubMemberRole;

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

export const ACCESS_REQUEST_STATUSES = ["pending", "accepted"] as const;

export type AccessRequestStatus = (typeof ACCESS_REQUEST_STATUSES)[number];

export interface AccessRequest {
  id: string;
  uid: string;
  email: string | null;
  displayName: string | null;
  status: AccessRequestStatus;
}

export interface AccessRequestDocument {
  _id: { toString(): string };
  uid: string;
  email?: string | null;
  displayName?: string | null;
  status: AccessRequestStatus;
  createdAt: Date;
  resolvedAt?: Date | null;
}

export type ClubAccessMutationResult =
  { ok: true } | { ok: false; reason: string; message: string };

export const INVITE_STATUSES = ["pending", "consumed"] as const;

export type InviteStatus = (typeof INVITE_STATUSES)[number];

export interface InviteDocument {
  _id: unknown;
  tokenHash: string;
  status: InviteStatus;
  expiresAt: Date;
  createdByUid: string;
  consumedByUid?: string | null;
  createdAt: Date;
  consumedAt?: Date | null;
}

export type GenerateInviteResult =
  { ok: true; path: string } | { ok: false; reason: string; message: string };
