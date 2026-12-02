import { connectToMongodb } from "../connection/connect-to-mongodb";

/**
 * @description Hace ping a Mongo y devuelve el nombre de la base de este despliegue.
 */
export async function pingMongodb() {
  const connection = await connectToMongodb();
  const database = connection.db;

  if (!database) {
    throw new Error("MongoDB connection is missing a database handle.");
  }

  await database.command({ ping: 1 });
  return database.databaseName;
}
