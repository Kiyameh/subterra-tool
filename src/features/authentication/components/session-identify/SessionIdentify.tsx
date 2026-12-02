import { GoogleSignInButton } from "../google-sign-in-button/GoogleSignInButton";

/**
 * @description Flujo de identificación en el contenido principal cuando no hay sesión de servidor.
 */
export function SessionIdentify() {
  return (
    <section aria-labelledby="identificacion-heading">
      <h1
        id="identificacion-heading"
        className="text-xl font-semibold tracking-tight"
      >
        Identificación
      </h1>
      <p className="text-muted-foreground mt-3 max-w-prose text-sm">
        Identifícate con Google para usar la herramienta.
      </p>
      <GoogleSignInButton
        className="mt-4 items-start"
        errorClassName="max-w-prose"
      />
    </section>
  );
}
