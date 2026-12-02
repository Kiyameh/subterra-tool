import "server-only";

import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";

import type { AccessRequest, AccessRequestDocument } from "../types";
import { getAccessRequestModel } from "./get-access-request-model";
import { toAccessRequest } from "../domain/to-access-request";

/**
 * @description Busca la petición pendiente de un uid, si existe.
 */
export async function findPendingAccessRequestByUid(
  uid: string,
): Promise<AccessRequest | null> {
  await connectToMongodb();
  const document = (await getAccessRequestModel()
    .findOne({ uid, status: "pending" })
    .lean()
    .exec()) as AccessRequestDocument | null;

  if (!document) return null;
  return toAccessRequest(document);
}
