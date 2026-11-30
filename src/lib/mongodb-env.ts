import { z } from "zod";

const MONGODB_URI_PATTERN = /^mongodb(\+srv)?:\/\//;

function requiredEnvString(missingMessage: string) {
  return z
    .unknown()
    .transform((value) => (typeof value === "string" ? value : ""))
    .pipe(z.string().trim().min(1, missingMessage));
}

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

export class MongodbEnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MongodbEnvError";
  }
}

export interface MongodbEnv {
  uri: string;
  databaseName: string;
}

export function getMongodbEnv(): MongodbEnv {
  const parsed = mongodbEnvSchema.safeParse({
    MONGODB_URI: process.env.MONGODB_URI,
    MONGODB_DB: process.env.MONGODB_DB,
  });

  if (!parsed.success) {
    const messages = [
      ...new Set(parsed.error.issues.map((issue) => issue.message)),
    ];
    throw new MongodbEnvError(messages.join(" "));
  }

  return {
    uri: parsed.data.MONGODB_URI,
    databaseName: parsed.data.MONGODB_DB,
  };
}
