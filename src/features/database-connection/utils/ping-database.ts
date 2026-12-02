"use server";

import { requireClubAccess } from "@/features/authorization/services/require-club-access";

import { SYSTEM_ERROR_CODES } from "@/features/error-handling/error-handling.config";
import { reportError } from "@/features/error-handling/reportError";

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
    const reported = reportError(error);

    if (reported.code === SYSTEM_ERROR_CODES.mongodbEnv)
      return { status: "error", message: reported.message };

    return {
      status: "error",
      message: "No se pudo conectar a la base de datos.",
    };
  }
}
