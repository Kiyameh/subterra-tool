"use server";

import { pingMongodb } from "./mongodb-connect";
import { MongodbEnvError } from "./mongodb-env";

export type PingDatabaseState =
  | { status: "idle" }
  | { status: "ok"; databaseName: string }
  | { status: "error"; message: string };

export async function pingDatabase(
  previousState: PingDatabaseState,
  formData: FormData,
): Promise<PingDatabaseState> {
  void previousState;
  void formData;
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
