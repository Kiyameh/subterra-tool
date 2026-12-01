export class MongodbEnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MongodbEnvError";
  }
}
