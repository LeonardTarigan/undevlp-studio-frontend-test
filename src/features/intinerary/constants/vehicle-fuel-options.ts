import { toLabel } from "@/lib/utils";
import type { Option } from "@/types/option.type";

export const vehicleFuels = ["petrol", "diesel", "hybrid"] as const;

export type VehicleFuel = (typeof vehicleFuels)[number];

export const vehicleFuelOptions: Option[] = vehicleFuels.map((type) => ({
  value: type,
  label: toLabel(type),
}));
