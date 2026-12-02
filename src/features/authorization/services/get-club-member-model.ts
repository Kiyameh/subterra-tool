import "server-only";

import mongoose, {
  Schema,
  model,
  models,
  type Model,
  type SchemaType,
} from "mongoose";

import { CLUB_MEMBER_ROLES, type ClubMemberDocument } from "../types";

const CLUB_MEMBER_MODEL_NAME = "ClubMember";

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

function rolePathEnumValues(schema: Schema): readonly string[] {
  const path = schema.paths.role as SchemaType & {
    enumValues?: string[];
    options?: { enum?: readonly string[] };
  };
  if (Array.isArray(path?.enumValues) && path.enumValues.length > 0)
    return path.enumValues;
  if (Array.isArray(path?.options?.enum)) return path.options.enum;
  return [];
}

function schemaUsesCurrentRoles(schema: Schema): boolean {
  const values = new Set(rolePathEnumValues(schema));
  return (
    CLUB_MEMBER_ROLES.length === values.size &&
    CLUB_MEMBER_ROLES.every((role) => values.has(role))
  );
}

export function getClubMemberModel(): Model<ClubMemberDocument> {
  const existing = models[CLUB_MEMBER_MODEL_NAME] as
    Model<ClubMemberDocument> | undefined;
  if (existing && schemaUsesCurrentRoles(existing.schema)) return existing;

  if (existing) mongoose.deleteModel(CLUB_MEMBER_MODEL_NAME);

  return model<ClubMemberDocument>(CLUB_MEMBER_MODEL_NAME, clubMemberSchema);
}
