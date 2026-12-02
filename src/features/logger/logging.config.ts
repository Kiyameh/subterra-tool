export const LOG_LEVELS = ["event", "anomaly", "error"] as const;

export type LogLevel = (typeof LOG_LEVELS)[number];
