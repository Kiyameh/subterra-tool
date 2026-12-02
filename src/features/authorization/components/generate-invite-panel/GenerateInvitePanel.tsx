"use client";

import { useId, useRef, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import { generateOpenInvite } from "../../actions/generate-open-invite";

/**
 * @description Genera un enlace de invitación abierta y permite copiarlo.
 */
export function GenerateInvitePanel() {
  const errorId = useId();
  const urlId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  function handleGenerate() {
    startTransition(async () => {
      setErrorMessage(null);
      setCopyStatus(null);
      const result = await generateOpenInvite();
      if (!result.ok) {
        setErrorMessage(result.message);
        return;
      }
      const origin = window.location.origin;
      setInviteUrl(`${origin}${result.path}`);
    });
  }

  async function handleCopy() {
    if (!inviteUrl) return;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopyStatus("Enlace copiado.");
    } catch {
      inputRef.current?.select();
      setCopyStatus("Selecciona el enlace y cópialo.");
    }
  }

  return (
    <section aria-labelledby="invitar-panel-heading" className="mt-8">
      <h2
        id="invitar-panel-heading"
        className="text-lg font-semibold tracking-tight"
      >
        Invitación abierta
      </h2>
      <p className="text-muted-foreground mt-2 max-w-prose text-sm">
        Genera un enlace y envíalo tú por correo. Quien lo canjee entra como
        lector. La aplicación no envía el mensaje.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button type="button" onClick={handleGenerate} disabled={isPending}>
          {isPending ? "Generando…" : "Generar invitación"}
        </Button>
        {inviteUrl ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => void handleCopy()}
          >
            Copiar enlace
          </Button>
        ) : null}
      </div>
      {inviteUrl ? (
        <div className="mt-3">
          <label htmlFor={urlId} className="text-sm font-medium">
            Enlace de invitación
          </label>
          <input
            ref={inputRef}
            id={urlId}
            className="border-input bg-background mt-1 w-full max-w-xl rounded-md border px-2 py-1 text-sm"
            readOnly
            value={inviteUrl}
          />
        </div>
      ) : null}
      {copyStatus ? (
        <p className="mt-2 text-sm" role="status">
          {copyStatus}
        </p>
      ) : null}
      {errorMessage ? (
        <p id={errorId} className="text-destructive mt-2 text-sm" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </section>
  );
}
