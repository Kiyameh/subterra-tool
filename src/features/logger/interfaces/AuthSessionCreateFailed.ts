export type AuthSessionCreateFailedReason = "empty_token" | "expired_token";

export interface AuthSessionCreateFailed {
  reason: AuthSessionCreateFailedReason;
}
