"use server";

import { requireClubAccess } from "@/features/authorization/services/require-club-access";

import { MongodbEnvError } from "../MongodbEnvError";
import type { PingDatabaseState } from "../types";
import { pingMongodb } from "./ping-mongodb";

/**
 * @description Comprueba la conexión a Mongo de este despliegue; exige membresía del club.
 */
export async function pingDatabase(
  previousState: PingDatabaseState,
  formData: FormData,
): Promise<PingDatabaseState> {
  void previousState;
  void formData;

  const access = await requireClubAccess("member");
  if (!access.ok) return { status: "error", message: access.message };

  try {
    const databaseName = await pingMongodb();
    return { status: "ok", databaseName };
  } catch (error: unknown) {
    console.error("MongoDB ping failed:", error);

    if (error instanceof MongodbEnvError) {
      return { status: "error", message: error.message };
    }

    return {
      status: "error",
      message: "No se pudo conectar a la base de datos.",
    };
  }
}
