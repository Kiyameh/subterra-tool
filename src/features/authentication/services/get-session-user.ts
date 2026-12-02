import "server-only";

import { io } from "next/cache";
import { cookies } from "next/headers";
import { cache } from "react";

import { SYSTEM_ERROR_CODES } from "@/features/error-handling/error-handling.config";
import { reportError } from "@/features/error-handling/reportError";
import { SubterraError } from "@/features/error-handling/SubterraError";

import type { SessionUser } from "../types";
import { SESSION_COOKIE_NAME } from "../session.config";
import { getFirebaseAdminAuth } from "./get-firebase-admin-auth";

/**
 * @description Lee el usuario de la cookie de sesión, o null si no hay sesión válida.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  // Firebase verifySessionCookie uses Date.now(); opt out of prerender first.
  await io();
  return readSessionUser();
}

const readSessionUser = cache(async (): Promise<SessionUser | null> => {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) return null;

  try {
    const decoded = await getFirebaseAdminAuth().verifySessionCookie(
      sessionCookie,
      true,
    );

    return {
      uid: decoded.uid,
      email: decoded.email ?? null,
      displayName: decoded.name ?? null,
    };
  } catch (error: unknown) {
    if (
      error instanceof SubterraError &&
      error.code === SYSTEM_ERROR_CODES.firebaseAdminEnv
    )
      reportError(error);

    return null;
  }
});
