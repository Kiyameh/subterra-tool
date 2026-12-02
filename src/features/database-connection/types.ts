export interface MongodbEnv {
  uri: string;
  databaseName: string;
}

export type PingDatabaseState =
  | { status: "idle" }
  | { status: "ok"; databaseName: string }
  | { status: "error"; message: string };
