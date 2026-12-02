"use server";

import { randomBytes } from "node:crypto";

import { INVITE_TOKEN_BYTE_LENGTH, INVITE_TTL_MS } from "../invites.config";
import type { GenerateInviteResult } from "../types";
import { requireClubAccess } from "../services/require-club-access";
import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";

import { buildInvitePath } from "../domain/build-invite-path";
import { getInviteModel } from "../services/get-invite-model";
import { hashInviteToken } from "../domain/hash-invite-token";

/**
 * @description Genera una invitación abierta de un uso y devuelve la ruta copiable.
 */
export async function generateOpenInvite(): Promise<GenerateInviteResult> {
  const access = await requireClubAccess("admin");
  if (!access.ok)
    return {
      ok: false,
      reason: access.reason,
      message: access.message,
    };

  const token = randomBytes(INVITE_TOKEN_BYTE_LENGTH).toString("base64url");
  const tokenHash = hashInviteToken(token);
  const now = new Date();

  await connectToMongodb();
  await getInviteModel().create({
    tokenHash,
    status: "pending",
    expiresAt: new Date(now.getTime() + INVITE_TTL_MS),
    createdByUid: access.session.uid,
    consumedByUid: null,
    createdAt: now,
    consumedAt: null,
  });

  return { ok: true, path: buildInvitePath(token) };
}
