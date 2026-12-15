import { toLabel } from "@/lib/utils";
import type { Option } from "@/types/option.type";

export const timeUnits = ["minutes", "hours"] as const;

export type TimeUnit = (typeof timeUnits)[number];

export const timeUnitOptions: Option[] = timeUnits.map((unit) => ({
  value: unit,
  label: toLabel(unit),
}));
