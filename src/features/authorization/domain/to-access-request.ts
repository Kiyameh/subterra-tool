import type { AccessRequest, AccessRequestDocument } from "../types";

export function toAccessRequest(
  document: AccessRequestDocument,
): AccessRequest {
  return {
    id: document._id.toString(),
    uid: document.uid,
    email: document.email ?? null,
    displayName: document.displayName ?? null,
    status: document.status,
  };
}
