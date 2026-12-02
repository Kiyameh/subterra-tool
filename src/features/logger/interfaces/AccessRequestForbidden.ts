export type ClubActionDeniedReason = "unauthenticated" | "forbidden";

export interface AccessRequestForbidden {
  reason: ClubActionDeniedReason;
  uid?: string;
}
