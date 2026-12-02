export type MemberRemoveForbiddenReason =
  "unauthenticated" | "forbidden" | "admin";

export interface MemberRemoveForbidden {
  reason: MemberRemoveForbiddenReason;
  uid?: string;
  targetUid: string;
}
