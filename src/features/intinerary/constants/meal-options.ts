import { toLabel } from "@/lib/utils";
import { mealKeys } from "../schemas/itinerary.schema";

const mealOptions = mealKeys.map((key) => ({
  key: key,
  label: toLabel(key),
}));

export default mealOptions;
