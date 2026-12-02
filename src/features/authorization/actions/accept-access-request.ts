"use server";

import { revalidatePath } from "next/cache";

import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";
import { report } from "@/features/logger/report";

import type { AccessRequestDocument, ClubAccessMutationResult } from "../types";
import { ensureClubReaderGrant } from "../services/ensure-club-reader-grant";
import { requireClubAccess } from "../services/require-club-access";
import { getAccessRequestModel } from "../services/get-access-request-model";

const PETICIONES_PATH = "/peticiones";
const HOME_PATH = "/";
const MIEMBROS_PATH = "/miembros";

/**
 * @description Acepta una petición pendiente y crea un grant reader si no existe.
 */
export async function acceptAccessRequest(
  uid: string,
): Promise<ClubAccessMutationResult> {
  const access = await requireClubAccess("admin");
  if (!access.ok) {
    report.anomaly("access.request.forbidden", {
      reason: access.reason,
      uid: access.reason === "forbidden" ? access.session.uid : undefined,
    });
    return {
      ok: false,
      reason: access.reason,
      message: access.message,
    };
  }

  await connectToMongodb();
  const model = getAccessRequestModel();
  const pending = (await model
    .findOne({ uid, status: "pending" })
    .lean()
    .exec()) as AccessRequestDocument | null;

  if (!pending)
    return {
      ok: false,
      reason: "not_found",
      message: "No hay una petición pendiente para ese usuario.",
    };

  await ensureClubReaderGrant({
    uid: pending.uid,
    email: pending.email ?? null,
    displayName: pending.displayName ?? null,
  });

  await model
    .updateOne(
      { uid, status: "pending" },
      { $set: { status: "accepted", resolvedAt: new Date() } },
    )
    .exec();

  revalidatePath(PETICIONES_PATH);
  revalidatePath(HOME_PATH);
  revalidatePath(MIEMBROS_PATH);
  report.event("access.request.accepted", { uid: pending.uid });
  return { ok: true };
}
