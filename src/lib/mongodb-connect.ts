import mongoose from "mongoose";

import { getMongodbEnv } from "./mongodb-env";

interface MongooseConnectionCache {
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as typeof globalThis & {
  mongodbMongoose?: MongooseConnectionCache;
};

function getMongooseCache(): MongooseConnectionCache {
  if (!globalForMongoose.mongodbMongoose) {
    globalForMongoose.mongodbMongoose = { promise: null };
  }

  return globalForMongoose.mongodbMongoose;
}

export function resetMongodbConnectionCache() {
  getMongooseCache().promise = null;
}

export async function connectToMongodb() {
  const { uri, databaseName } = getMongodbEnv();
  const cache = getMongooseCache();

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

export async function pingMongodb() {
  const connection = await connectToMongodb();
  const database = connection.db;

  if (!database) {
    throw new Error("MongoDB connection is missing a database handle.");
  }

  await database.command({ ping: 1 });
  return database.databaseName;
}
