"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import { signOutCurrentUser } from "../../functions/client/firebase-web-user";
import { destroySession } from "../../functions/session/session";
import { sessionUserLabel } from "../../functions/session/session-user-label";
import type { SessionUser } from "../../types";
import { GoogleSignInButton } from "../google-sign-in-button/GoogleSignInButton";

interface SessionControlsProps {
  sessionUser: SessionUser | null;
}

/**
 * @description Controles de sesión en la cabecera: entrar con Google, identidad de servidor y salir.
 */
export function SessionControls({ sessionUser }: SessionControlsProps) {
  const router = useRouter();
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSignOut() {
    setIsBusy(true);
    setErrorMessage(null);

    try {
      const result = await destroySession();
      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      try {
        await signOutCurrentUser();
      } catch (error: unknown) {
        console.error("Client Firebase sign-out failed:", error);
      }

      router.refresh();
    } catch (error: unknown) {
      console.error("Sign-out failed:", error);
      setErrorMessage("No se pudo cerrar la sesión.");
    } finally {
      setIsBusy(false);
    }
  }

  if (!sessionUser) {
    return (
      <GoogleSignInButton
        className="ml-auto max-w-full min-w-0"
        errorClassName="max-w-80 text-right"
      />
    );
  }

  return (
    <div className="ml-auto flex max-w-full min-w-0 flex-col items-end gap-2">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <p className="text-muted-foreground text-sm">
          {sessionUserLabel(sessionUser)}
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
