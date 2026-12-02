import { reportError } from "@/features/error-handling/reportError";

/**
 * @description Reporta errores de request no capturados por el mismo sink de sistema.
 */
export async function onRequestError(error: unknown): Promise<void> {
  reportError(error);
}
