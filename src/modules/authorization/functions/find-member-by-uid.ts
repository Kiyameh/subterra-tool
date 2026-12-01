import "server-only";

import { connectToMongodb } from "@/modules/database/connection/connect-to-mongodb";

import type { ClubMember, ClubMemberDocument } from "../types";
import { getClubMemberModel } from "./get-club-member-model";
import { toClubMember } from "./to-club-member";

export async function findMemberByUid(uid: string): Promise<ClubMember | null> {
  await connectToMongodb();
  const document = await getClubMemberModel().findOne({ uid }).lean().exec();

  if (!document) return null;

  return toClubMember(document as ClubMemberDocument);
}
