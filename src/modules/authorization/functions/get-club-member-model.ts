import "server-only";

import { Schema, model, models } from "mongoose";

import { CLUB_MEMBER_ROLES, type ClubMemberDocument } from "../types";

const clubMemberSchema = new Schema(
  {
    uid: { type: String, required: true, unique: true, index: true },
    email: { type: String, default: null },
    displayName: { type: String, default: null },
    role: {
      type: String,
      required: true,
      enum: CLUB_MEMBER_ROLES,
    },
  },
  {
    collection: "members",
    timestamps: false,
  },
);

export function getClubMemberModel() {
  return (
    models.ClubMember ??
    model<ClubMemberDocument>("ClubMember", clubMemberSchema)
  );
}
