import "server-only";

import { io } from "next/cache";
import { cookies } from "next/headers";
import { cache } from "react";

import { FirebaseAdminEnvError } from "../../FirebaseAdminEnvError";
import { getFirebaseAdminAuth } from "../server/get-firebase-admin-auth";
import type { SessionUser } from "../../types";
import { SESSION_COOKIE_NAME } from "./session.config";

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
    if (error instanceof FirebaseAdminEnvError) {
      console.error("Firebase Admin env error while reading session:", error);
      return null;
    }

    return null;
  }
});
