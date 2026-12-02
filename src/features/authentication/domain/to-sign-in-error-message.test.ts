import { describe, expect, it } from "vitest";

import { toSignInErrorMessage } from "./to-sign-in-error-message";

describe("toSignInErrorMessage", () => {
  it("devuelve el mensaje de env y mapea códigos conocidos de Firebase", () => {
    expect(toSignInErrorMessage(new Error("Falta clave."))).toBe(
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
    expect(toSignInErrorMessage({ code: "auth/unknown" })).toBe(
      "No se pudo iniciar sesión.",
    );
    expect(toSignInErrorMessage("nope")).toBe("No se pudo iniciar sesión.");
  });
});
