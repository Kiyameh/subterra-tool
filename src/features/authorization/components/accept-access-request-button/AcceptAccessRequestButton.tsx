"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import { acceptAccessRequest } from "../../actions/accept-access-request";

interface AcceptAccessRequestButtonProps {
  uid: string;
}

/**
 * @description Acepta una petición pendiente y crea el grant reader.
 */
export function AcceptAccessRequestButton({
  uid,
}: AcceptAccessRequestButtonProps) {
  const router = useRouter();
  const errorId = useId();
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleAccept() {
    startTransition(async () => {
      setErrorMessage(null);
      const result = await acceptAccessRequest(uid);
      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div>
      <Button
        type="button"
        onClick={handleAccept}
        disabled={isPending}
        aria-describedby={errorMessage ? errorId : undefined}
      >
        {isPending ? "Aceptando…" : "Aceptar"}
      </Button>
      {errorMessage ? (
        <p id={errorId} className="text-destructive mt-2 text-sm" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
