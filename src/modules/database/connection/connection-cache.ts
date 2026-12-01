import type mongoose from "mongoose";

interface ConnectionCache {
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as typeof globalThis & {
  mongodbMongoose?: ConnectionCache;
};

/**
 * @description Obtiene la caché de la conexión a la base de datos.
 */
export function getConnectionCache(): ConnectionCache {
  if (!globalForMongoose.mongodbMongoose) {
    globalForMongoose.mongodbMongoose = { promise: null };
  }

  return globalForMongoose.mongodbMongoose;
}

/**
 * @description Reinicia la caché de la conexión a la base de datos.
 */
export function resetConnectionCache() {
  getConnectionCache().promise = null;
}
