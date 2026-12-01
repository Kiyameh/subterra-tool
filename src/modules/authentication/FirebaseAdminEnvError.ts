export class FirebaseAdminEnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FirebaseAdminEnvError";
  }
}
