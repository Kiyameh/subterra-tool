import type { SessionUser } from "../../types";

/**
 * @description Texto corto de identidad para cabecera y pantallas de acceso.
 */
export function sessionUserLabel(user: SessionUser): string {
  if (user.displayName && user.email)
    return `${user.displayName} (${user.email})`;

  return user.displayName ?? user.email ?? "Cuenta";
}
