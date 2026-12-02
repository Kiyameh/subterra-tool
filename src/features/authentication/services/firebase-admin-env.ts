import "server-only";

import { formatZodIssueMessages, requiredEnvString } from "@/lib/env";
import { z } from "zod";

import { SYSTEM_ERROR_CODES } from "@/features/error-handling/error-handling.config";
import { SubterraError } from "@/features/error-handling/SubterraError";

import type { FirebaseAdminEnv } from "../types";

const firebaseAdminEnvSchema = z.object({
  FIREBASE_PROJECT_ID: requiredEnvString("Falta FIREBASE_PROJECT_ID."),
  FIREBASE_CLIENT_EMAIL: requiredEnvString("Falta FIREBASE_CLIENT_EMAIL."),
  FIREBASE_PRIVATE_KEY: requiredEnvString("Falta FIREBASE_PRIVATE_KEY."),
});

function normalizePrivateKey(rawKey: string): string {
  return rawKey.replace(/\\n/g, "\n");
}

/**
 * @description Lee las credenciales de Firebase Admin de este despliegue.
 */
export function getFirebaseAdminEnv(): FirebaseAdminEnv {
  const parsed = firebaseAdminEnvSchema.safeParse({
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL,
    FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY,
  });

  if (!parsed.success)
    throw new SubterraError(formatZodIssueMessages(parsed.error), {
      code: SYSTEM_ERROR_CODES.firebaseAdminEnv,
    });

  return {
    projectId: parsed.data.FIREBASE_PROJECT_ID,
    clientEmail: parsed.data.FIREBASE_CLIENT_EMAIL,
    privateKey: normalizePrivateKey(parsed.data.FIREBASE_PRIVATE_KEY),
  };
}
