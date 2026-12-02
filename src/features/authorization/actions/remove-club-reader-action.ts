"use server";

import { revalidatePath } from "next/cache";

import { MIEMBROS_HREF } from "../authorization.config";
import type { ClubAccessMutationResult } from "../types";
import { removeClubReader } from "../services/remove-club-reader";
import { requireClubAccess } from "../services/require-club-access";

/**
 * @description Quita un reader; exige admin en la propia action.
 */
export async function removeClubReaderAction(
  uid: string,
): Promise<ClubAccessMutationResult> {
  const access = await requireClubAccess("admin");
  if (!access.ok)
    return {
      ok: false,
      reason: access.reason,
      message: access.message,
    };

  const result = await removeClubReader(uid);
  if (!result.ok) {
    if (result.reason === "admin")
      return {
        ok: false,
        reason: "admin",
        message: "No se puede eliminar a un administrador.",
      };
    return {
      ok: false,
      reason: "not_found",
      message: "No se encontró ese lector.",
    };
  }

  revalidatePath(MIEMBROS_HREF);
  return { ok: true };
}
