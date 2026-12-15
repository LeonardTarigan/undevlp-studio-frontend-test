export const vehicleSizes = ["small", "medium", "large", "average"] as const;

export type VehicleSize = (typeof vehicleSizes)[number];
