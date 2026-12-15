"use client";

import {
  Delete02Icon,
  UnfoldLessIcon,
  UnfoldMoreIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useState } from "react";
import { type Control, Controller, useFieldArray } from "react-hook-form";
import { Button } from "@/components/base/button";
import { Checkbox } from "@/components/base/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/collapsible";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/base/field";
import { Separator } from "@/components/base/separator";
import { Textarea } from "@/components/base/textarea";
import { toast } from "@/components/base/toast";
import DeleteConfirmationDialog from "@/components/composed/delete-confirmation-dialog";
import { formatDuration } from "@/lib/utils";
import mealOptions from "../constants/meal-options";
import type { ItineraryFormData } from "../schemas/itinerary.schema";
import AccommodationDialog from "./accommodation-dialog";
import ActivityDialog from "./activity-dialog";
import ActivityItemCard from "./activity-item-card";
import EmptySection from "./empty-section";

interface DayItemProps {
  id: string;
  index: number;
  control: Control<ItineraryFormData>;
  label: string;
  defaultOpen?: boolean;
  onDelete: () => void;
}

export function DayItem({
  id,
  index,
  control,
  label,
  defaultOpen = false,
  onDelete,
}: DayItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  const toggleIcon = open ? UnfoldLessIcon : UnfoldMoreIcon;

  const {
    fields: roomFields,
    append: appendRoom,
    remove: removeRoom,
  } = useFieldArray({
    control,
    name: `plans.${index}.rooms`,
  });

  const {
    fields: activityAndTransferFields,
    append: appendActivityAndTransfer,
    remove: removeActivityAndTransfer,
  } = useFieldArray({
    control,
    name: `plans.${index}.activitiesAndTransfers`,
  });

  const handleRemoveRoom = (index: number, name: string) => () => {
    removeRoom(index);
    toast.add({
      type: "success",
      title: "Room removed",
      description: `Room ${name} has been removed from your itinerary.`,
    });
  };

  const handleRemoveActivityAndTransfer = (index: number) => () => {
    removeActivityAndTransfer(index);
    toast.add({
      type: "success",
      title: "Activity and transfer removed",
      description: `Activity and transfer has been removed from your itinerary.`,
    });
  };

  const renderMealOptions = () =>
    mealOptions.map(({ key, label }) => {
      const id = `day-${index}-meal-${key}`;

      return (
        <Controller
          key={id}
          name={`plans.${index}.meals.${key}`}
          control={control}
          render={({ field: { value, onChange, ...field }, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="w-fit gap-2">
              <FieldContent>
                <div className="flex items-center gap-2">
                  <Checkbox
                    {...field}
                    id={id}
                    checked={value}
                    onCheckedChange={onChange}
                  />
                  <FieldLabel
                    htmlFor={id}
                    className="font-normal whitespace-nowrap"
                  >
                    {label}
                  </FieldLabel>
                </div>
              </FieldContent>
            </Field>
          )}
        />
      );
    });

  const renderRooms = () => {
    if (roomFields.length === 0)
      return (
        <EmptySection
          title="No rooms added yet"
          description="Add an accommodation to this day."
        />
      );

    return roomFields.map((room, index) => (
      <div
        key={room.id}
        className="w-full flex justify-between gap-4 bg-olive-50 p-3 rounded-xl border boredr-olive-700"
      >
        <div className="relative size-24 shrink-0 overflow-hidden rounded-md bg-muted">
          {room.image.url ? (
            <Image
              src={room.image.url}
              alt={room.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          ) : null}
        </div>

        <div className="grow">
          <h4 className="font-semibold">{room.hotelName}</h4>
          <p className="text-sm text-olive-500">{room.name}</p>
          <div className="flex text-sm text-olive-500 gap-2 mt-3">
            <span>
              {room.location} {"//"} {room.beds}
            </span>
          </div>
        </div>

        <DeleteConfirmationDialog
          title={`Delete Room?`}
          description="This will remove the selected room from the itinerary."
          onDelete={handleRemoveRoom(index, room.name)}
          triggerElement={
            <Button size="sm" variant="destructive">
              Delete
            </Button>
          }
        />
      </div>
    ));
  };

  const renderActivitiesAndTransfers = () => {
    if (activityAndTransferFields.length === 0)
      return (
        <EmptySection
          title="No activity or transfer added yet"
          description="Add an activity or transfer to this day."
        />
      );

    return activityAndTransferFields.map((activityAndTransfer, index) => {
      switch (activityAndTransfer.type) {
        case "activity":
          return (
            <ActivityItemCard
              key={activityAndTransfer.id}
              id={activityAndTransfer.id}
              title={activityAndTransfer.title}
              image={activityAndTransfer.image}
              description={activityAndTransfer.description}
              location={activityAndTransfer.location}
              approxDuration={formatDuration(
                activityAndTransfer.duration.time,
                activityAndTransfer.duration.indicator,
              )}
              onRemove={handleRemoveActivityAndTransfer(index)}
            />
          );
        default:
          return null;
      }
    });
  };

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-lg border bg-white shadow-xs"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <span className="font-medium">{label}</span>

        <div className="flex items-center gap-2">
          <DeleteConfirmationDialog
            title={`Delete Day?`}
            description="This will permanently everything in it, including its title, meals, and any activities or transfers. This action cannot be undone."
            onDelete={onDelete}
            triggerElement={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 text-red-600 hover:bg-red-50 hover:text-red-600"
              >
                <HugeiconsIcon icon={Delete02Icon} size={16} />
              </Button>
            }
          />
          <CollapsibleTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8"
              />
            }
          >
            <HugeiconsIcon icon={toggleIcon} size={16} />
          </CollapsibleTrigger>
        </div>
      </div>

      <CollapsibleContent>
        <div className="px-6 pb-6 space-y-5">
          <Separator className="px-6" />

          <div className="space-y-3">
            <h3 className="font-semibold">Title</h3>
            <Controller
              key={id}
              name={`plans.${index}.title`}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldContent>
                    <Textarea
                      {...field}
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Arrive at Ngurah Rai Airport, transfer to Ubud"
                    />
                  </FieldContent>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <Separator className="px-6" />

          <div className="space-y-3">
            <h3 className="font-semibold">Meals</h3>
            <FieldSet>
              <FieldGroup className="flex-row gap-5">
                {renderMealOptions()}
              </FieldGroup>
            </FieldSet>
          </div>

          <Separator className="px-6" />

          <div className="space-y-3 w-full">
            <h3 className="font-semibold">Activities & Transfers</h3>
            <FieldSet>
              <FieldGroup className="flex flex-col gap-5">
                {renderActivitiesAndTransfers()}
              </FieldGroup>
            </FieldSet>
            <div className="flex justify-center mt-5">
              <ActivityDialog
                appendActivityAndTransfer={appendActivityAndTransfer}
              />
            </div>
          </div>

          <Separator className="px-6" />

          <div className="space-y-3 w-full">
            <h3 className="font-semibold">Rooms</h3>
            <FieldSet>
              <FieldGroup className="flex flex-col gap-5">
                {renderRooms()}
              </FieldGroup>
            </FieldSet>
            <div className="flex justify-center mt-5">
              <AccommodationDialog appendRoom={appendRoom} />
            </div>
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
