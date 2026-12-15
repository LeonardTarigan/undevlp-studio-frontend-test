"use client";

import { PlusIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/base/button";
import { FieldGroup, FieldSet } from "@/components/base/field";
import { Separator } from "@/components/base/separator";
import { DayItem } from "../components/day-item";
import EmptySection from "../components/empty-section";
import useItineraryForm from "../hooks/use-itinerary-form";

export default function InteneraryPage() {
  const { onSubmit, fields, remove, control, handleAddDay } =
    useItineraryForm();

  const isPlansEmpty = fields.length === 0;

  const renderEmptySection = () =>
    isPlansEmpty && (
      <EmptySection
        title="No days added yet"
        description="Start building your itinerary by adding the first day. You can fill in its title, meals, activities, and transfers afterward."
      />
    );

  const renderDayPlanItems = () =>
    fields.map((field, index) => {
      const day = index + 1;

      return (
        <DayItem
          key={field.id}
          id={field.id}
          index={index}
          label={`Day ${day}`}
          control={control}
          defaultOpen={day === fields.length}
          onDelete={() => remove(index)}
        />
      );
    });

  return (
    <main className="max-w-3xl w-full mx-auto py-10 flex flex-col gap-10">
      <section className="space-y-2">
        <p className="text-olive-500">Neil Alden Armstrong</p>
        <h1 className="font-semibold text-4xl">
          A Journey of Spiritual Healing, Cultural Discovery & Island Serenity
        </h1>
      </section>
      <Separator />
      <section className="space-y-5">
        <h2 className="text-2xl font-semibold">Day by Day</h2>
        {renderEmptySection()}
        <form id="itinerary-form" onSubmit={onSubmit}>
          <FieldSet className="space-y-5">
            <FieldGroup>{renderDayPlanItems()}</FieldGroup>
          </FieldSet>
        </form>
        <Button className="w-fit px-5 mt-2" onClick={handleAddDay}>
          <HugeiconsIcon icon={PlusIcon} />
          <span>Day {fields.length + 1}</span>
        </Button>
      </section>
      <Separator />
      <Button
        type="submit"
        form="itinerary-form"
        disabled={isPlansEmpty}
        className="w-fit px-5"
      >
        Save
      </Button>
    </main>
  );
}
