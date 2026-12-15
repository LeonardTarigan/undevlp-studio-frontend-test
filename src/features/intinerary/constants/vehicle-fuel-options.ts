export const vehicleFuels = ["petrol", "diesel", "hybrid"] as const;

export type VehicleFuel = (typeof vehicleFuels)[number];
