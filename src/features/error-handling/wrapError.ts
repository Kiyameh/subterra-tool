import { SubterraError } from "./SubterraError";

/**
 * @description Envuelve un valor lanzado como `SubterraError` sin traducir el original.
 */
export function wrapError(error: unknown): SubterraError {
  if (error instanceof SubterraError) return error;

  if (error instanceof Error)
    return new SubterraError(error.message, { cause: error });

  return new SubterraError(String(error), { cause: error });
}
