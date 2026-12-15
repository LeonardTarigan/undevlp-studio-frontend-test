import { toLabel } from "@/lib/utils";
import type { Option } from "@/types/option.type";

export const vehicleSizes = ["small", "medium", "large", "average"] as const;

export type VehicleSize = (typeof vehicleSizes)[number];

export const vehicleSizeOptions: Option[] = vehicleSizes.map((type) => ({
  value: type,
  label: toLabel(type),
}));
