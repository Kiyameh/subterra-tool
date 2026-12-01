import { describe, expect, it } from "vitest";

import { FirebaseEnvError } from "../../FirebaseEnvError";
import { toSignInErrorMessage } from "./to-sign-in-error-message";

describe("toSignInErrorMessage", () => {
  it("returns env messages and maps known Firebase codes", () => {
    expect(toSignInErrorMessage(new FirebaseEnvError("Falta clave."))).toBe(
      "Falta clave.",
    );
    expect(toSignInErrorMessage({ code: "auth/popup-closed-by-user" })).toBe(
      "Inicio de sesión cancelado.",
    );
    expect(toSignInErrorMessage({ code: "auth/popup-blocked" })).toBe(
      "El navegador bloqueó la ventana de Google.",
    );
    expect(toSignInErrorMessage({ code: "auth/unauthorized-domain" })).toBe(
      "Este dominio no está autorizado en Firebase.",
    );
    expect(toSignInErrorMessage(new Error("boom"))).toBe(
      "No se pudo iniciar sesión.",
    );
  });
});
