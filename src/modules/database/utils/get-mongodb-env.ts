import { formatZodIssueMessages, requiredEnvString } from "@/lib/env";
import { z } from "zod";

import { MongodbEnvError } from "../MongodbEnvError";
import type { MongodbEnv } from "../types";

const MONGODB_URI_PATTERN = /^mongodb(\+srv)?:\/\//;

const mongodbEnvSchema = z.object({
  MONGODB_URI: requiredEnvString("Falta MONGODB_URI.").pipe(
    z
      .string()
      .regex(
        MONGODB_URI_PATTERN,
        "MONGODB_URI debe ser mongodb:// o mongodb+srv://.",
      ),
  ),
  MONGODB_DB: requiredEnvString("Falta MONGODB_DB."),
});

/**
 * @description Lee URI y nombre de base de las variables de entorno de este despliegue.
 */
export function getMongodbEnv(): MongodbEnv {
  const parsed = mongodbEnvSchema.safeParse({
    MONGODB_URI: process.env.MONGODB_URI,
    MONGODB_DB: process.env.MONGODB_DB,
  });

  if (!parsed.success)
    throw new MongodbEnvError(formatZodIssueMessages(parsed.error));

  return {
    uri: parsed.data.MONGODB_URI,
    databaseName: parsed.data.MONGODB_DB,
  };
}
