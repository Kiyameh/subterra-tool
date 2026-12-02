"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import { submitAccessRequest } from "../../actions/submit-access-request";

/**
 * @description Envía una petición de acceso al club para la sesión actual.
 */
export function RequestAccessButton() {
  const router = useRouter();
  const errorId = useId();
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleRequest() {
    startTransition(async () => {
      setErrorMessage(null);
      const result = await submitAccessRequest();
      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="mt-4">
      <Button
        type="button"
        onClick={handleRequest}
        disabled={isPending}
        aria-describedby={errorMessage ? errorId : undefined}
      >
        {isPending ? "Enviando petición…" : "Solicitar acceso"}
      </Button>
      {errorMessage ? (
        <p id={errorId} className="text-destructive mt-2 text-sm" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
