import { emit } from "@/features/logger/emit";

import { SubterraError } from "./SubterraError";
import { wrapError } from "./wrapError";

/**
 * @description Única puerta de reporte de fallos de sistema; emite por el transporte del logger.
 */
export function reportError(error: unknown): SubterraError {
  const wrapped = wrapError(error);
  emit({ level: "error", error: wrapped });
  return wrapped;
}
