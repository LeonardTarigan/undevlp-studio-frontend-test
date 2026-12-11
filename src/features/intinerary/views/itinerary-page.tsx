import { PlusIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/base/button";
import { Separator } from "@/components/base/separator";
import { DayItem } from "../components/day-item";

export default function InteneraryPage() {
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
        <DayItem label="Day 1" />
        <DayItem label="Day 2" />
        <Button className="w-fit px-5 mt-2">
          <HugeiconsIcon icon={PlusIcon} />
          Day 3
        </Button>
      </section>
      <Separator />
      <Button className="w-fit px-5">Save</Button>
    </main>
  );
}
