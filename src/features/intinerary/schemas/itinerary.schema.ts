import { z } from "zod";
import { transferBaseSchema } from "./transfer.schema";

const mealSchema = z.object({
  breakfast: z.boolean(),
  lunch: z.boolean(),
  dinner: z.boolean(),
});

const roomSchema = z.object({
  hotelId: z.uuid(),
  id: z.uuid(),
  image: z.object({
    url: z.string(),
    alt: z.string(),
  }),
  hotelName: z.string().min(1, { error: "Hotel name cannot be empty" }),
  name: z.string().min(1, { error: "Room name cannot be empty" }),
  location: z.string().min(1, { error: "Location cannot be empty" }),
  beds: z.string(),
});

const activitySchema = z.object({
  type: z.literal("activity"),
  id: z.uuid(),
  title: z.string().min(1, { error: "Title cannot be empty" }),
  description: z.string().min(1, { error: "Description cannot be empty" }),
  location: z.string().min(1, { error: "Location cannot be empty" }),
  image: z.string(),
  duration: z.object({
    time: z.number(),
    indicator: z.string().nullable(),
  }),
});

const commonTransferSchema = z.object({
  type: z.literal("transfer"),
  ...transferBaseSchema.shape,
});

const activityTransferSchema = z.discriminatedUnion("type", [
  activitySchema,
  commonTransferSchema,
]);

const dayPlanSchema = z.object({
  title: z.string().min(1, { error: "Title cannot be empty" }),
  meals: mealSchema,
  rooms: z.array(roomSchema),
  activitiesAndTransfers: z.array(activityTransferSchema),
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

export type ActivityTransferFormData = z.infer<typeof activityTransferSchema>;
export type ActivityTransferType = ActivityTransferFormData["type"];
