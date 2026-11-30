import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";

import { getFirebaseAuth } from "./firebase-app";
import { FirebaseEnvError, parseFirebaseWebEnv } from "./firebase-env";

const CANCELLED_SIGN_IN_CODES = new Set([
  "auth/popup-closed-by-user",
  "auth/cancelled-popup-request",
]);

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

function toAuthUser(user: User | null): AuthUser | null {
  if (!user) return null;

  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
  };
}

function firebaseErrorCode(error: unknown): string | null {
  if (typeof error !== "object" || error === null || !("code" in error))
    return null;

  return typeof error.code === "string" ? error.code : null;
}

export function toSignInErrorMessage(error: unknown): string {
  if (error instanceof FirebaseEnvError) return error.message;

  const code = firebaseErrorCode(error);

  if (code && CANCELLED_SIGN_IN_CODES.has(code))
    return "Inicio de sesión cancelado.";

  if (code === "auth/popup-blocked")
    return "El navegador bloqueó la ventana de Google.";

  if (code === "auth/unauthorized-domain")
    return "Este dominio no está autorizado en Firebase.";

  return "No se pudo iniciar sesión.";
}

export function subscribeToAuthUser(
  onUser: (user: AuthUser | null) => void,
  onError?: (message: string) => void,
): () => void {
  const parsed = parseFirebaseWebEnv();

  if (!parsed.ok) {
    onError?.(parsed.error.message);
    onUser(null);
    return () => undefined;
  }

  return onAuthStateChanged(getFirebaseAuth(), (user) => {
    onUser(toAuthUser(user));
  });
}

export async function signInWithGoogle(): Promise<void> {
  const auth = getFirebaseAuth();
  await signInWithPopup(auth, new GoogleAuthProvider());
}

export async function signOutCurrentUser(): Promise<void> {
  await signOut(getFirebaseAuth());
}
