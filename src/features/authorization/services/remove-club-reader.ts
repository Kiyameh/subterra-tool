import "server-only";

import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";

import type { ClubMemberDocument } from "../types";
import { getClubMemberModel } from "./get-club-member-model";

export type RemoveClubReaderResult =
  { ok: true } | { ok: false; reason: "not_found" | "admin" };

/**
 * @description Borra un grant reader por uid; rechaza borrar un admin.
 */
export async function removeClubReader(
  uid: string,
): Promise<RemoveClubReaderResult> {
  await connectToMongodb();
  const model = getClubMemberModel();
  const document = (await model
    .findOne({ uid })
    .lean()
    .exec()) as ClubMemberDocument | null;

  if (!document) return { ok: false, reason: "not_found" };
  if (document.role === "admin") return { ok: false, reason: "admin" };

  await model.deleteOne({ uid }).exec();
  return { ok: true };
}
