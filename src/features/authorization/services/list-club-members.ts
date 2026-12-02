import "server-only";

import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";

import type { ClubMember, ClubMemberDocument } from "../types";
import { getClubMemberModel } from "./get-club-member-model";
import { toClubMember } from "../domain/to-club-member";

/**
 * @description Devuelve todos los grants de este club.
 */
export async function listClubMembers(): Promise<ClubMember[]> {
  await connectToMongodb();
  const documents = await getClubMemberModel().find().lean().exec();

  return (documents as ClubMemberDocument[]).map(toClubMember);
}
