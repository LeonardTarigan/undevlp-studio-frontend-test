"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "@/components/base/toast";
import {
  type ItineraryFormData,
  itinerarySchema,
} from "../schemas/itinerary.schema";

const useItineraryForm = () => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ItineraryFormData>({
    resolver: zodResolver(itinerarySchema),
    defaultValues: { plans: [] },
  });

  const { fields, append, remove } = useFieldArray({
    name: "plans",
    control,
  });

  console.log(errors);

  const handleAddDay = () =>
    append({
      title: "",
      meals: { breakfast: false, lunch: false, dinner: false },
      rooms: [],
      activitiesAndTransfers: [],
    });

  const onSubmit = handleSubmit((data: ItineraryFormData) => {
    console.log(data);
    toast.add({
      type: "success",
      title: "Saved Successfully",
      description: "You have successfully saved your itinerary.",
    });
  });

  return {
    register,
    control,
    errors,
    fields,
    append,
    remove,
    onSubmit,
    handleAddDay,
  };
};

export default useItineraryForm;
