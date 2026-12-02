import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

import { getFirebaseWebEnv } from "./firebase-web-env";

function getFirebaseApp(): FirebaseApp {
  const env = getFirebaseWebEnv();

  if (getApps().length > 0) return getApp();

  return initializeApp({
    apiKey: env.apiKey,
    authDomain: env.authDomain,
    projectId: env.projectId,
    appId: env.appId,
  });
}

/**
 * @description Instancia de Firebase Auth del cliente (app web, singleton).
 */
export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}
