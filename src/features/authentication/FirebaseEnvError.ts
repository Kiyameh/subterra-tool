export class FirebaseEnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FirebaseEnvError";
  }
}
