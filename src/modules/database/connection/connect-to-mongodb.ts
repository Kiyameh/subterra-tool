import mongoose from "mongoose";

import { getMongodbEnv } from "../utils/get-mongodb-env";
import { getConnectionCache } from "./connection-cache";

/**
 * @description Inicializa la conexión a la base de datos MongoDB.
 */
export async function connectToMongodb() {
  const { uri, databaseName } = getMongodbEnv();
  const cache = getConnectionCache();

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { dbName: databaseName });
  }

  try {
    await cache.promise;
  } catch (error) {
    cache.promise = null;
    throw error;
  }

  return mongoose.connection;
}
