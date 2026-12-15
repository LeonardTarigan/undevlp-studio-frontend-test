import { z } from "zod";

const mealSchema = z.object({
  breakfast: z.boolean(),
  lunch: z.boolean(),
  dinner: z.boolean(),
});

const roomSchema = z.object({
  hotelId: z.string().min(1, { error: "Hotel ID cannot be empty" }),
  id: z.string().min(1, { error: "Room ID cannot be empty" }),
  image: z.object({
    url: z.string(),
    alt: z.string(),
  }),
  hotelName: z.string().min(1, { error: "Hotel name cannot be empty" }),
  name: z.string().min(1, { error: "Room name cannot be empty" }),
  location: z.string().min(1, { error: "Location cannot be empty" }),
  beds: z.string(),
});

const dayPlanSchema = z.object({
  title: z.string().min(1, { error: "Title cannot be empty" }),
  meals: mealSchema,
  rooms: z.array(roomSchema),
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
