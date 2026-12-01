import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

import { getFirebaseAuth } from "./get-firebase-auth";

/**
 * @description Abre el popup de Google y devuelve el ID token del usuario.
 */
export async function signInWithGoogle(): Promise<string> {
  const auth = getFirebaseAuth();
  const credential = await signInWithPopup(auth, new GoogleAuthProvider());
  return credential.user.getIdToken();
}

/**
 * @description Cierra la sesión de Firebase Auth en el navegador.
 */
export async function signOutCurrentUser(): Promise<void> {
  await signOut(getFirebaseAuth());
}
