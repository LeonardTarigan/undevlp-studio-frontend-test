export const timeUnits = ["minutes", "hours"] as const;

export type TimeUnit = (typeof timeUnits)[number];
