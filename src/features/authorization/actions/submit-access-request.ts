"use server";

import { getSessionUser } from "@/features/authentication/services/get-session-user";
import { connectToMongodb } from "@/features/database-connection/connection/connect-to-mongodb";
import { reportError } from "@/features/error-handling/reportError";
import { report } from "@/features/logger/report";

import type { ClubAccessMutationResult } from "../types";
import { findMemberByUid } from "../services/find-member-by-uid";
import { findPendingAccessRequestByUid } from "../services/find-pending-access-request-by-uid";
import { getAccessRequestModel } from "../services/get-access-request-model";

const UNAUTHENTICATED_MESSAGE = "Debes identificarte para continuar.";

/**
 * @description Crea una petición pendiente para el uid de sesión, sin duplicar.
 */
export async function submitAccessRequest(): Promise<ClubAccessMutationResult> {
  const session = await getSessionUser();
  if (!session) {
    report.anomaly("access.request.unauthenticated", {});
    return {
      ok: false,
      reason: "unauthenticated",
      message: UNAUTHENTICATED_MESSAGE,
    };
  }

  const member = await findMemberByUid(session.uid);
  if (member) {
    report.anomaly("access.request.already_member", { uid: session.uid });
    return {
      ok: false,
      reason: "already_member",
      message: "Ya tienes acceso a este club.",
    };
  }

  const pending = await findPendingAccessRequestByUid(session.uid);
  if (pending) {
    report.anomaly("access.request.duplicate_absorbed", {
      uid: session.uid,
      source: "pending",
    });
    return { ok: true };
  }

  await connectToMongodb();

  try {
    await getAccessRequestModel().create({
      uid: session.uid,
      email: session.email,
      displayName: session.displayName,
      status: "pending",
      createdAt: new Date(),
      resolvedAt: null,
    });
  } catch (error: unknown) {
    if (isDuplicateKeyError(error)) {
      report.anomaly("access.request.duplicate_absorbed", {
        uid: session.uid,
        source: "duplicate_key",
      });
      return { ok: true };
    }
    reportError(error);
    return {
      ok: false,
      reason: "unknown",
      message: "No se pudo enviar la petición.",
    };
  }

  report.event("access.request.submitted", {
    uid: session.uid,
    email: session.email,
    displayName: session.displayName,
  });
  return { ok: true };
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}
