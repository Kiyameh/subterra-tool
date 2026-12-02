import type { AccessRequestAccepted } from "./interfaces/AccessRequestAccepted";
import type { AccessRequestAlreadyMember } from "./interfaces/AccessRequestAlreadyMember";
import type { AccessRequestDuplicateAbsorbed } from "./interfaces/AccessRequestDuplicateAbsorbed";
import type { AccessRequestForbidden } from "./interfaces/AccessRequestForbidden";
import type { AccessRequestSubmitted } from "./interfaces/AccessRequestSubmitted";
import type { AccessRequestUnauthenticated } from "./interfaces/AccessRequestUnauthenticated";
import type { AuthSessionCreateFailed } from "./interfaces/AuthSessionCreateFailed";
import type { AuthSessionCreated } from "./interfaces/AuthSessionCreated";
import type { AuthSessionDestroyFailed } from "./interfaces/AuthSessionDestroyFailed";
import type { AuthSessionDestroyed } from "./interfaces/AuthSessionDestroyed";
import type { InviteForbidden } from "./interfaces/InviteForbidden";
import type { InviteGenerated } from "./interfaces/InviteGenerated";
import type { InviteInvalid } from "./interfaces/InviteInvalid";
import type { InviteRedeemed } from "./interfaces/InviteRedeemed";
import type { InviteUnauthenticated } from "./interfaces/InviteUnauthenticated";
import type { MemberReaderRemoved } from "./interfaces/MemberReaderRemoved";
import type { MemberRemoveForbidden } from "./interfaces/MemberRemoveForbidden";

export interface LogEventMap {
  "auth.session.created": AuthSessionCreated;
  "auth.session.destroyed": AuthSessionDestroyed;
  "access.request.submitted": AccessRequestSubmitted;
  "access.request.accepted": AccessRequestAccepted;
  "invite.generated": InviteGenerated;
  "invite.redeemed": InviteRedeemed;
  "member.reader.removed": MemberReaderRemoved;
}

export interface LogAnomalyMap {
  "auth.session.create_failed": AuthSessionCreateFailed;
  "auth.session.destroy_failed": AuthSessionDestroyFailed;
  "access.request.unauthenticated": AccessRequestUnauthenticated;
  "access.request.already_member": AccessRequestAlreadyMember;
  "access.request.duplicate_absorbed": AccessRequestDuplicateAbsorbed;
  "access.request.forbidden": AccessRequestForbidden;
  "invite.invalid": InviteInvalid;
  "invite.unauthenticated": InviteUnauthenticated;
  "invite.forbidden": InviteForbidden;
  "member.remove.forbidden": MemberRemoveForbidden;
}
