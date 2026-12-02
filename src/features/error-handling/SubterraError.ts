import type { SubterraErrorOptions } from "./types";

/**
 * @description Error de sistema de la aplicación (env, terceros envueltos, fallos de infraestructura).
 */
export class SubterraError extends Error {
  readonly code?: string;

  constructor(message: string, options: SubterraErrorOptions = {}) {
    super(
      message,
      options.cause !== undefined ? { cause: options.cause } : undefined,
    );
    this.name = "SubterraError";
    this.code = options.code;
  }
}
