export const transportations = ["airplane", "boat", "car", "train"] as const;

export type Transportation = (typeof transportations)[number];
