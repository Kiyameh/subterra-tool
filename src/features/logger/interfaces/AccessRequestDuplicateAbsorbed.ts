export type AccessRequestDuplicateSource = "pending" | "duplicate_key";

export interface AccessRequestDuplicateAbsorbed {
  uid: string;
  source: AccessRequestDuplicateSource;
}
