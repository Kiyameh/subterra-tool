import { createHash } from "node:crypto";

/**
 * @description Hash SHA-256 del secreto de invitación; no persistir el token en claro.
 */
export function hashInviteToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
