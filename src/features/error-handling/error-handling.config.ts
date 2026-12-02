export const SYSTEM_ERROR_CODES = {
  firebaseAdminEnv: "firebase.admin-env",
  mongodbEnv: "mongodb.env",
} as const;

export type SystemErrorCode =
  (typeof SYSTEM_ERROR_CODES)[keyof typeof SYSTEM_ERROR_CODES];
