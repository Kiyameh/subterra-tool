import "server-only";

import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";

import type { AccessRequest, AccessRequestDocument } from "../types";
import { getAccessRequestModel } from "./get-access-request-model";
import { toAccessRequest } from "../domain/to-access-request";

/**
 * @description Lista las peticiones pendientes de este club.
 */
export async function listPendingAccessRequests(): Promise<AccessRequest[]> {
  await connectToMongodb();
  const documents = (await getAccessRequestModel()
    .find({ status: "pending" })
    .sort({ createdAt: 1 })
    .lean()
    .exec()) as AccessRequestDocument[];

  return documents.map(toAccessRequest);
}
