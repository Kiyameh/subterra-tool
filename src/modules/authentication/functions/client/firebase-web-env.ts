import { formatZodIssueMessages, requiredEnvString } from "@/lib/env";
import { z } from "zod";

import type { FirebaseWebEnv, FirebaseWebEnvResult } from "../../types";
import { FirebaseEnvError } from "../../FirebaseEnvError";

const firebaseWebEnvSchema = z.object({
  NEXT_PUBLIC_FIREBASE_API_KEY: requiredEnvString(
    "Falta NEXT_PUBLIC_FIREBASE_API_KEY.",
  ),
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: requiredEnvString(
    "Falta NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN.",
  ),
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: requiredEnvString(
    "Falta NEXT_PUBLIC_FIREBASE_PROJECT_ID.",
  ),
  NEXT_PUBLIC_FIREBASE_APP_ID: requiredEnvString(
    "Falta NEXT_PUBLIC_FIREBASE_APP_ID.",
  ),
});

/**
 * @description Lee la config pública de Firebase Auth en el cliente, sin lanzar.
 */
export function parseFirebaseWebEnv(): FirebaseWebEnvResult {
  const parsed = firebaseWebEnvSchema.safeParse({
    NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN:
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    NEXT_PUBLIC_FIREBASE_PROJECT_ID:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  });

  if (!parsed.success)
    return {
      ok: false,
      error: new FirebaseEnvError(formatZodIssueMessages(parsed.error)),
    };

  return {
    ok: true,
    env: {
      apiKey: parsed.data.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: parsed.data.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: parsed.data.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      appId: parsed.data.NEXT_PUBLIC_FIREBASE_APP_ID,
    },
  };
}

/**
 * @description Devuelve la config pública de Firebase Auth o lanza si falta.
 */
export function getFirebaseWebEnv(): FirebaseWebEnv {
  const parsed = parseFirebaseWebEnv();

  if (!parsed.ok) throw parsed.error;

  return parsed.env;
}
