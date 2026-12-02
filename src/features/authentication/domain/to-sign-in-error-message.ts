const CANCELLED_SIGN_IN_CODES = new Set([
  "auth/popup-closed-by-user",
  "auth/cancelled-popup-request",
]);

const GENERIC_SIGN_IN_MESSAGE = "No se pudo iniciar sesión.";

function firebaseErrorCode(error: unknown): string | null {
  if (typeof error !== "object" || error === null || !("code" in error))
    return null;

  return typeof error.code === "string" ? error.code : null;
}

/**
 * @description Traduce errores de Google / env web a un mensaje para la UI.
 */
export function toSignInErrorMessage(error: unknown): string {
  const code = firebaseErrorCode(error);

  if (code && CANCELLED_SIGN_IN_CODES.has(code))
    return "Inicio de sesión cancelado.";

  if (code === "auth/popup-blocked")
    return "El navegador bloqueó la ventana de Google.";

  if (code === "auth/unauthorized-domain")
    return "Este dominio no está autorizado en Firebase.";

  if (code) return GENERIC_SIGN_IN_MESSAGE;

  if (error instanceof Error && error.message.trim()) return error.message;

  return GENERIC_SIGN_IN_MESSAGE;
}
