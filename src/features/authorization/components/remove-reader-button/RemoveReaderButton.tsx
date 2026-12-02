"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import { removeClubReaderAction } from "../../actions/remove-club-reader-action";

interface RemoveReaderButtonProps {
  uid: string;
}

/**
 * @description Elimina el grant de un lector.
 */
export function RemoveReaderButton({ uid }: RemoveReaderButtonProps) {
  const router = useRouter();
  const errorId = useId();
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleRemove() {
    startTransition(async () => {
      setErrorMessage(null);
      const result = await removeClubReaderAction(uid);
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
        variant="destructive"
        onClick={handleRemove}
        disabled={isPending}
        aria-describedby={errorMessage ? errorId : undefined}
      >
        {isPending ? "Eliminando…" : "Quitar lector"}
      </Button>
      {errorMessage ? (
        <p id={errorId} className="text-destructive mt-2 text-sm" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
