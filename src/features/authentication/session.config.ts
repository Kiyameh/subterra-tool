export const SESSION_COOKIE_NAME = "session";

/** Firebase session cookie maximum lifetime (14 days). */
export const SESSION_COOKIE_MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;

/** Reject ID tokens whose auth_time is older than this when minting a session. */
export const SESSION_AUTH_TIME_MAX_AGE_SECONDS = 5 * 60;
