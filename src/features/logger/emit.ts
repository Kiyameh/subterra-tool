import "server-only";

import type { LogLevel } from "./logging.config";

export interface LogRecord {
  level: LogLevel;
  name?: string;
  data?: object;
  error?: unknown;
}

interface SerializedError {
  name: string;
  message: string;
  stack?: string;
  code?: string;
}

/**
 * @description Escribe un record de log (event, anomaly o error de sistema) en el transporte único.
 */
export function emit(record: LogRecord): void {
  const payload: Record<string, unknown> = {
    level: record.level,
    at: new Date().toISOString(),
  };

  if (record.name !== undefined) payload.name = record.name;
  if (record.data !== undefined) payload.data = record.data;
  if (record.error !== undefined)
    payload.error = serializeUnknownError(record.error);

  console.log(JSON.stringify(payload));
}

function serializeUnknownError(error: unknown): SerializedError {
  if (error instanceof Error) {
    const serialized: SerializedError = {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };

    if ("code" in error && typeof error.code === "string")
      serialized.code = error.code;

    return serialized;
  }

  return { name: "UnknownError", message: String(error) };
}
