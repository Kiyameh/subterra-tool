"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";

import { pingDatabase } from "../../utils/ping-database";
import type { PingDatabaseState } from "../../types";

const INITIAL_PING_STATE: PingDatabaseState = { status: "idle" };

/**
 * @description Control en Inicio para comprobar que este deploy habla con su base Mongo.
 */
export function DatabaseConnectionCheck() {
  const [state, formAction, isPending] = useActionState(
    pingDatabase,
    INITIAL_PING_STATE,
  );

  return (
    <section className="mt-6" aria-labelledby="conexion-datos-heading">
      <h2 id="conexion-datos-heading" className="text-base font-medium">
        Conexión de datos
      </h2>
      <form action={formAction} className="mt-3">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Comprobando…" : "Comprobar conexión"}
        </Button>
      </form>
      {state.status === "ok" ? (
        <p className="text-muted-foreground mt-3 text-sm" role="status">
          Conectado a {state.databaseName}
        </p>
      ) : null}
      {state.status === "error" ? (
        <p className="text-destructive mt-3 text-sm" role="alert">
          {state.message}
        </p>
      ) : null}
    </section>
  );
}
