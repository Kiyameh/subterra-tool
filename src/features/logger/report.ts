import "server-only";

import { emit } from "./emit";
import type { LogAnomalyMap, LogEventMap } from "./events";

/**
 * @description API pública de hitos de dominio (`event`) y resultados absorbidos (`anomaly`).
 */
export const report = {
  event<Name extends keyof LogEventMap>(
    name: Name,
    metadata: LogEventMap[Name],
  ): void {
    emit({ level: "event", name, data: metadata });
  },
  anomaly<Name extends keyof LogAnomalyMap>(
    name: Name,
    metadata: LogAnomalyMap[Name],
  ): void {
    emit({ level: "anomaly", name, data: metadata });
  },
};
