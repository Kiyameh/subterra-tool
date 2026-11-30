"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  signInWithGoogle,
  signOutCurrentUser,
  subscribeToAuthUser,
  toSignInErrorMessage,
  type AuthUser,
} from "@/lib/firebase-auth-client";

function authUserLabel(user: AuthUser): string {
  if (user.displayName && user.email)
    return `${user.displayName} (${user.email})`;

  return user.displayName ?? user.email ?? "Cuenta";
}

/**
 * @description Identidad Firebase en la cabecera: entrar con Google o mostrar la cuenta y salir. No autoriza el club.
 */
export function SessionControls() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [configError, setConfigError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    return subscribeToAuthUser(
      (nextUser) => {
        setUser(nextUser);
        setIsReady(true);
      },
      (message) => {
        setConfigError(message);
      },
    );
  }, []);

  async function handleSignIn() {
    setIsBusy(true);
    setActionError(null);

    try {
      await signInWithGoogle();
    } catch (error: unknown) {
      console.error("Google sign-in failed:", error);
      setActionError(toSignInErrorMessage(error));
    } finally {
      setIsBusy(false);
    }
  }

  async function handleSignOut() {
    setIsBusy(true);
    setActionError(null);

    try {
      await signOutCurrentUser();
    } catch (error: unknown) {
      console.error("Sign-out failed:", error);
      setActionError("No se pudo cerrar la sesión.");
    } finally {
      setIsBusy(false);
    }
  }

  const errorMessage = configError ?? actionError;

  return (
    <div className="ml-auto flex max-w-full min-w-0 flex-col items-end gap-2">
      <div className="flex flex-wrap items-center justify-end gap-2">
        {isReady ? (
          user ? (
            <>
              <p className="text-muted-foreground text-sm">
                {authUserLabel(user)}
              </p>
              <Button
                type="button"
                variant="outline"
                disabled={isBusy}
                onClick={() => {
                  void handleSignOut();
                }}
              >
                {isBusy ? "Saliendo…" : "Salir"}
              </Button>
            </>
          ) : (
            <Button
              type="button"
              disabled={isBusy || Boolean(configError)}
              onClick={() => {
                void handleSignIn();
              }}
            >
              {isBusy ? "Entrando…" : "Entrar con Google"}
            </Button>
          )
        ) : (
          <p className="text-muted-foreground text-sm" aria-live="polite">
            Comprobando sesión…
          </p>
        )}
      </div>
      {errorMessage ? (
        <p
          className="text-destructive max-w-80 text-right text-sm"
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
