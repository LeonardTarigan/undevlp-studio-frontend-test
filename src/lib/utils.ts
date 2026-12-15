import type { Room } from "@/features/intinerary/types/room.type";
import type { Option } from "@/types/option.type";

export { cn } from "cn";

export const toLabel = (value: string): string =>
  value
    .split("_")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

export const formatRoomBedsToString = (room: Room) =>
  room.beds.map((bed) => `${bed.quantity} ${toLabel(bed.type)}`).join(", ");

export const formatDuration = (duration: number, indicator: string | null) => {
  if (indicator) {
    return `${duration} ${indicator}`;
  }
  return null;
};

export const isSameOption = (a: Option, b: Option) => a.value === b.value;

export const findOption = (items: Option[], value?: string) =>
  items.find((item) => item.value === value) ?? null;
