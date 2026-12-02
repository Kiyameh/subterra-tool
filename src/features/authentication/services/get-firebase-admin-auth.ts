import "server-only";

import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";

import { getFirebaseAdminEnv } from "./firebase-admin-env";

function getFirebaseAdminApp(): App {
  const existing = getApps()[0];
  if (existing) return existing;

  const env = getFirebaseAdminEnv();

  return initializeApp({
    credential: cert({
      projectId: env.projectId,
      clientEmail: env.clientEmail,
      privateKey: env.privateKey,
    }),
  });
}

/**
 * @description Instancia de Firebase Admin Auth en el servidor (singleton).
 */
export function getFirebaseAdminAuth(): Auth {
  return getAuth(getFirebaseAdminApp());
}
