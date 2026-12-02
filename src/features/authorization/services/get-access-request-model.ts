import "server-only";

import { Schema, model, models } from "mongoose";

import { ACCESS_REQUEST_STATUSES, type AccessRequestDocument } from "../types";

const accessRequestSchema = new Schema(
  {
    uid: { type: String, required: true },
    email: { type: String, default: null },
    displayName: { type: String, default: null },
    status: {
      type: String,
      required: true,
      enum: ACCESS_REQUEST_STATUSES,
    },
    createdAt: { type: Date, required: true },
    resolvedAt: { type: Date, default: null },
  },
  {
    collection: "access_requests",
    timestamps: false,
  },
);

accessRequestSchema.index(
  { uid: 1 },
  { unique: true, partialFilterExpression: { status: "pending" } },
);

export function getAccessRequestModel() {
  return (
    models.AccessRequest ??
    model<AccessRequestDocument>("AccessRequest", accessRequestSchema)
  );
}
