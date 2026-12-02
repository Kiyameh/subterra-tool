import type { ClubActionDeniedReason } from "./AccessRequestForbidden";

export interface InviteForbidden {
  reason: ClubActionDeniedReason;
  uid?: string;
}
