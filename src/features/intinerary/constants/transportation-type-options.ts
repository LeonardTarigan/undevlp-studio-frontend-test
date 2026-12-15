import { toLabel } from "@/lib/utils";
import type { Option } from "@/types/option.type";

export const transportationTypes = [
  "airplane",
  "boat",
  "car",
  "train",
] as const;

export type TransportationType = (typeof transportationTypes)[number];

export const transportationTypeOptions: Option[] = transportationTypes.map(
  (type) => ({
    value: type,
    label: toLabel(type),
  }),
);
