import { INVITAR_HREF, INVITE_QUERY_PARAM } from "../authorization.config";

/**
 * @description Construye la ruta de canje sin el origen absoluto.
 */
export function buildInvitePath(token: string): string {
  const params = new URLSearchParams({ [INVITE_QUERY_PARAM]: token });
  return `${INVITAR_HREF}?${params.toString()}`;
}
