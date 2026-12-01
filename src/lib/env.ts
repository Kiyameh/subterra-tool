import { z } from "zod";

/**
 * @description Esquema Zod para una variable de entorno obligatoria (string no vacío).
 */
export function requiredEnvString(missingMessage: string) {
  return z
    .unknown()
    .transform((value) => (typeof value === "string" ? value : ""))
    .pipe(z.string().trim().min(1, missingMessage));
}

/**
 * @description Junta los mensajes únicos de un error de Zod en una sola frase.
 */
export function formatZodIssueMessages(error: z.ZodError): string {
  return [...new Set(error.issues.map((issue) => issue.message))].join(" ");
}
