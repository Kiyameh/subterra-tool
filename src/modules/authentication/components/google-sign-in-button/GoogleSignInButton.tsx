"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { FirebaseEnvError } from "../../FirebaseEnvError";
import { parseFirebaseWebEnv } from "../../functions/client/firebase-web-env";
import { signInWithGoogle } from "../../functions/client/firebase-web-user";
import { toSignInErrorMessage } from "../../functions/client/to-sign-in-error-message";
import { createSession } from "../../functions/session/session";

interface GoogleSignInButtonProps {
  className?: string;
  errorClassName?: string;
}

/**
 * @description Botón para entrar con Google y crear la cookie de sesión de servidor.
 */
export function GoogleSignInButton({
  className,
  errorClassName,
}: GoogleSignInButtonProps) {
  const router = useRouter();
  const errorId = useId();
  const envResult = parseFirebaseWebEnv();
  const configMissing = !envResult.ok;
  const [isBusy, setIsBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    envResult.ok ? null : envResult.error.message,
  );

  async function handleSignIn() {
    setIsBusy(true);
    setErrorMessage(null);

    try {
      const idToken = await signInWithGoogle();
      const result = await createSession(idToken);

      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }

      router.refresh();
    } catch (error: unknown) {
      console.error("Google sign-in failed:", error);
      setErrorMessage(
        error instanceof FirebaseEnvError
          ? error.message
          : toSignInErrorMessage(error),
      );
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <div className={cn("flex flex-col items-end gap-2", className)}>
      <Button
        type="button"
        disabled={isBusy || configMissing}
        aria-describedby={errorMessage ? errorId : undefined}
        onClick={() => {
          void handleSignIn();
        }}
      >
        {isBusy ? "Entrando…" : "Entrar con Google"}
      </Button>
      {errorMessage ? (
        <p
          id={errorId}
          className={cn("text-destructive text-sm", errorClassName)}
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
