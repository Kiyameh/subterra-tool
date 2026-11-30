import { z } from "zod";

function requiredEnvString(missingMessage: string) {
  return z
    .unknown()
    .transform((value) => (typeof value === "string" ? value : ""))
    .pipe(z.string().trim().min(1, missingMessage));
}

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

export class FirebaseEnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FirebaseEnvError";
  }
}

export interface FirebaseWebEnv {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
}

export type FirebaseWebEnvResult =
  { ok: true; env: FirebaseWebEnv } | { ok: false; error: FirebaseEnvError };

export function parseFirebaseWebEnv(): FirebaseWebEnvResult {
  const parsed = firebaseWebEnvSchema.safeParse({
    NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN:
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    NEXT_PUBLIC_FIREBASE_PROJECT_ID:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  });

  if (!parsed.success) {
    const messages = [
      ...new Set(parsed.error.issues.map((issue) => issue.message)),
    ];
    return { ok: false, error: new FirebaseEnvError(messages.join(" ")) };
  }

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

export function getFirebaseWebEnv(): FirebaseWebEnv {
  const parsed = parseFirebaseWebEnv();

  if (!parsed.ok) throw parsed.error;

  return parsed.env;
}
