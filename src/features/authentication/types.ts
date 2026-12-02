import type { FirebaseEnvError } from "./FirebaseEnvError";

export interface SessionUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export type SessionActionResult = { ok: true } | { ok: false; message: string };

export interface FirebaseWebEnv {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
}

export type FirebaseWebEnvResult =
  { ok: true; env: FirebaseWebEnv } | { ok: false; error: FirebaseEnvError };

export interface FirebaseAdminEnv {
  projectId: string;
  clientEmail: string;
  privateKey: string;
}
