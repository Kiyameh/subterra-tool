import "server-only";

import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";

import type { ClubMember, ClubMemberDocument } from "../types";
import { getClubMemberModel } from "./get-club-member-model";
import { toClubMember } from "../domain/to-club-member";

export async function findMemberByUid(uid: string): Promise<ClubMember | null> {
  await connectToMongodb();
  const document = await getClubMemberModel().findOne({ uid }).lean().exec();

  if (!document) return null;

  return toClubMember(document as ClubMemberDocument);
}
