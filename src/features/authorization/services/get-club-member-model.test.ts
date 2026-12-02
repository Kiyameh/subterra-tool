import mongoose from "mongoose";
import { afterEach, describe, expect, it } from "vitest";

import { CLUB_MEMBER_ROLES } from "../types";
import { getClubMemberModel } from "./get-club-member-model";

afterEach(() => {
  if (mongoose.models.ClubMember) mongoose.deleteModel("ClubMember");
});

describe("getClubMemberModel", () => {
  it("acepta reader y admin en el enum de rol", () => {
    const model = getClubMemberModel();
    const enumValues = (model.schema.paths.role as { enumValues?: string[] })
      .enumValues;

    expect(enumValues).toEqual(expect.arrayContaining([...CLUB_MEMBER_ROLES]));
    expect(enumValues).toContain("reader");
    expect(enumValues).not.toContain("editor");
  });

  it("recompila el modelo si el enum en caché es el anterior", () => {
    const stale = new mongoose.Schema({
      uid: String,
      role: { type: String, enum: ["admin", "editor"] },
    });
    mongoose.model("ClubMember", stale);

    const model = getClubMemberModel();
    const enumValues = (model.schema.paths.role as { enumValues?: string[] })
      .enumValues;

    expect(enumValues).toContain("reader");
    expect(enumValues).not.toContain("editor");
  });
});
