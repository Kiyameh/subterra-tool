"use server";

import { cookies } from "next/headers";

import { SYSTEM_ERROR_CODES } from "@/features/error-handling/error-handling.config";
import { reportError } from "@/features/error-handling/reportError";
import { report } from "@/features/logger/report";

import { getFirebaseAdminAuth } from "../services/get-firebase-admin-auth";
import type { SessionActionResult } from "../types";
import {
  SESSION_AUTH_TIME_MAX_AGE_SECONDS,
  SESSION_COOKIE_MAX_AGE_MS,
  SESSION_COOKIE_NAME,
} from "../session.config";

function isRecentAuthTime(authTimeSeconds: number): boolean {
  const nowSeconds = Math.floor(Date.now() / 1000);
  return nowSeconds - authTimeSeconds <= SESSION_AUTH_TIME_MAX_AGE_SECONDS;
}

async function setSessionCookie(sessionCookie: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, sessionCookie, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_COOKIE_MAX_AGE_MS / 1000,
  });
}

async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * @description Crea la cookie httpOnly de sesión a partir de un ID token de Firebase.
 */
export async function createSession(
  idToken: string,
): Promise<SessionActionResult> {
  if (!idToken.trim()) {
    report.anomaly("auth.session.create_failed", { reason: "empty_token" });
    return { ok: false, message: "Falta el token de identificación." };
  }

  try {
    const auth = getFirebaseAdminAuth();
    const decoded = await auth.verifyIdToken(idToken, true);

    if (!isRecentAuthTime(decoded.auth_time)) {
      report.anomaly("auth.session.create_failed", { reason: "expired_token" });
      return {
        ok: false,
        message: "La identificación ha caducado. Vuelve a entrar con Google.",
      };
    }

    const sessionCookie = await auth.createSessionCookie(idToken, {
      expiresIn: SESSION_COOKIE_MAX_AGE_MS,
    });
    await setSessionCookie(sessionCookie);
    report.event("auth.session.created", { uid: decoded.uid });
    return { ok: true };
  } catch (error: unknown) {
    const reported = reportError(error);

    if (reported.code === SYSTEM_ERROR_CODES.firebaseAdminEnv)
      return { ok: false, message: reported.message };

    return {
      ok: false,
      message: "No se pudo iniciar la sesión en el servidor.",
    };
  }
}

/**
 * @description Borra la cookie de sesión de este despliegue.
 */
export async function destroySession(): Promise<SessionActionResult> {
  try {
    await clearSessionCookie();
    report.event("auth.session.destroyed", {});
    return { ok: true };
  } catch (error: unknown) {
    reportError(error);
    return { ok: false, message: "No se pudo cerrar la sesión." };
  }
}
