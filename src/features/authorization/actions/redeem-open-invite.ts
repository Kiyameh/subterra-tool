"use server";

import { revalidatePath } from "next/cache";

import { getSessionUser } from "@/features/authentication/services/get-session-user";
import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";
import { reportError } from "@/features/error-handling/reportError";
import { report } from "@/features/logger/report";

import { HOME_HREF } from "../authorization.config";
import type { ClubAccessMutationResult, InviteDocument } from "../types";
import { ensureClubReaderGrant } from "../services/ensure-club-reader-grant";
import { getInviteModel } from "../services/get-invite-model";
import { hashInviteToken } from "../domain/hash-invite-token";

const UNAUTHENTICATED_MESSAGE = "Debes identificarte para continuar.";
const INVALID_INVITE_MESSAGE = "Esta invitación no es válida o ya se usó.";

/**
 * @description Canjea una invitación pendiente no caducada y otorga reader si el uid no tenía grant.
 */
export async function redeemOpenInvite(
  token: string,
): Promise<ClubAccessMutationResult> {
  const session = await getSessionUser();
  if (!session) {
    report.anomaly("invite.unauthenticated", {});
    return {
      ok: false,
      reason: "unauthenticated",
      message: UNAUTHENTICATED_MESSAGE,
    };
  }

  const trimmedToken = token.trim();
  if (!trimmedToken) {
    report.anomaly("invite.invalid", { uid: session.uid });
    return {
      ok: false,
      reason: "invalid",
      message: INVALID_INVITE_MESSAGE,
    };
  }

  await connectToMongodb();
  const tokenHash = hashInviteToken(trimmedToken);
  const consumed = (await getInviteModel()
    .findOneAndUpdate(
      {
        tokenHash,
        status: "pending",
        expiresAt: { $gt: new Date() },
      },
      {
        $set: {
          status: "consumed",
          consumedByUid: session.uid,
          consumedAt: new Date(),
        },
      },
      { new: true },
    )
    .lean()
    .exec()) as InviteDocument | null;

  if (!consumed) {
    report.anomaly("invite.invalid", { uid: session.uid });
    return {
      ok: false,
      reason: "invalid",
      message: INVALID_INVITE_MESSAGE,
    };
  }

  try {
    await ensureClubReaderGrant({
      uid: session.uid,
      email: session.email,
      displayName: session.displayName,
    });
  } catch (error: unknown) {
    reportError(error);
    await getInviteModel()
      .updateOne(
        {
          tokenHash,
          status: "consumed",
          consumedByUid: session.uid,
        },
        {
          $set: {
            status: "pending",
            consumedByUid: null,
            consumedAt: null,
          },
        },
      )
      .exec();
    return {
      ok: false,
      reason: "grant_failed",
      message: "No se pudo completar la invitación. Inténtalo de nuevo.",
    };
  }

  revalidatePath(HOME_HREF);
  report.event("invite.redeemed", { uid: session.uid });
  return { ok: true };
}
