import "server-only";

import { Schema, model, models } from "mongoose";

import { INVITE_STATUSES, type InviteDocument } from "../types";

const inviteSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true, index: true },
    status: {
      type: String,
      required: true,
      enum: INVITE_STATUSES,
    },
    expiresAt: { type: Date, required: true },
    createdByUid: { type: String, required: true },
    consumedByUid: { type: String, default: null },
    createdAt: { type: Date, required: true },
    consumedAt: { type: Date, default: null },
  },
  {
    collection: "invites",
    timestamps: false,
  },
);

export function getInviteModel() {
  return models.Invite ?? model<InviteDocument>("Invite", inviteSchema);
}
