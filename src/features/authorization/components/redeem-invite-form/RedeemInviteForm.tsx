"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { HOME_HREF } from "@/features/authorization/authorization.config";

import { redeemOpenInvite } from "../../actions/redeem-open-invite";

interface RedeemInviteFormProps {
  token: string;
}

/**
 * @description Canjea el código de invitación para la sesión actual.
 */
export function RedeemInviteForm({ token }: RedeemInviteFormProps) {
  const router = useRouter();
  const errorId = useId();
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleRedeem() {
    startTransition(async () => {
      setErrorMessage(null);
      const result = await redeemOpenInvite(token);
      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }
      router.replace(HOME_HREF);
      router.refresh();
    });
  }

  return (
    <div className="mt-4">
      <Button
        type="button"
        onClick={handleRedeem}
        disabled={isPending}
        aria-describedby={errorMessage ? errorId : undefined}
      >
        {isPending ? "Canjeando…" : "Unirme al club"}
      </Button>
      {errorMessage ? (
        <p id={errorId} className="text-destructive mt-2 text-sm" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
