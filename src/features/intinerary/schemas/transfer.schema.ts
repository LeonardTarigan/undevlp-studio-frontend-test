import { z } from "zod";
import { timeUnits } from "../constants/time-unit-options";
import { transportationTypes } from "../constants/transportation-type-options";

export const transferLocationSchema = z.object({
  uuid: z.uuid(),
  name: z.string().min(1, { error: "Name cannot be empty" }),
});

export const transferBaseSchema = z.object({
  start: transferLocationSchema,
  end: transferLocationSchema,
  transportationType: z.enum(transportationTypes, {
    error: "Transportation type is required",
  }),
  duration: z.number({ error: "Duration is required" }).min(1, "Min. 1"),
  unit: z.enum(timeUnits, { error: "Unit is required" }),
});

export const transferSchema = transferBaseSchema.refine(
  (data) => data.start.uuid !== data.end.uuid,
  {
    path: ["end"],
    error: "End location must be different from start location",
  },
);

export type TransferFormData = z.infer<typeof transferSchema>;
