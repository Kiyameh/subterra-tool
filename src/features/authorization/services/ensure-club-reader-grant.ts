import "server-only";

import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";

import type { ClubMember, ClubMemberDocument } from "../types";
import { findMemberByUid } from "./find-member-by-uid";
import { getClubMemberModel } from "./get-club-member-model";
import { toClubMember } from "../domain/to-club-member";

interface EnsureClubReaderGrantInput {
  uid: string;
  email: string | null;
  displayName: string | null;
}

/**
 * @description Crea un grant reader si el uid no existe; no duplica ni cambia un rol existente.
 */
export async function ensureClubReaderGrant(
  input: EnsureClubReaderGrantInput,
): Promise<ClubMember> {
  await connectToMongodb();
  const existing = await findMemberByUid(input.uid);
  if (existing) return existing;

  const created = await getClubMemberModel().create({
    uid: input.uid,
    email: input.email,
    displayName: input.displayName,
    role: "reader",
  });

  return toClubMember(created.toObject() as ClubMemberDocument);
}
