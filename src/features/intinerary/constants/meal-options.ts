import { mealKeys } from "../schemas/itinerary.schema";

const mealOptions = mealKeys.map((key) => ({
  key: key,
  label: key.charAt(0).toUpperCase() + key.slice(1),
}));

export default mealOptions;
