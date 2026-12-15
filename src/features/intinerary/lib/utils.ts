import type { Location } from "../types/location.type";

export const isSameLocation = (a: Location, b: Location) => a.uuid === b.uuid;
