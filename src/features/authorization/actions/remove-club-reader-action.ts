"use server";

import { revalidatePath } from "next/cache";

import { report } from "@/features/logger/report";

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
  if (!access.ok) {
    report.anomaly("member.remove.forbidden", {
      reason: access.reason,
      uid: access.reason === "forbidden" ? access.session.uid : undefined,
      targetUid: uid,
    });
    return {
      ok: false,
      reason: access.reason,
      message: access.message,
    };
  }

  const result = await removeClubReader(uid);
  if (!result.ok) {
    if (result.reason === "admin") {
      report.anomaly("member.remove.forbidden", {
        reason: "admin",
        uid: access.session.uid,
        targetUid: uid,
      });
      return {
        ok: false,
        reason: "admin",
        message: "No se puede eliminar a un administrador.",
      };
    }
    return {
      ok: false,
      reason: "not_found",
      message: "No se encontró ese lector.",
    };
  }

  revalidatePath(MIEMBROS_HREF);
  report.event("member.reader.removed", {
    uid,
    actorUid: access.session.uid,
  });
  return { ok: true };
}
