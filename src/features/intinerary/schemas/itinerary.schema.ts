import { z } from "zod";

const mealSchema = z.object({
  breakfast: z.boolean(),
  lunch: z.boolean(),
  dinner: z.boolean(),
});

const dayPlanSchema = z.object({
  title: z.string().min(1, { error: "Title cannot be empty" }),
  meals: mealSchema,
});

export const itinerarySchema = z.object({
  plans: z.array(dayPlanSchema),
});

export const mealKeys = Object.keys(mealSchema.shape) as Array<
  keyof z.infer<typeof mealSchema>
>;

export type DayPlanSchema = typeof dayPlanSchema;
export type ItinerarySchema = typeof itinerarySchema;

export type DayPlanFormData = z.infer<DayPlanSchema>;
export type ItineraryFormData = z.infer<ItinerarySchema>;
