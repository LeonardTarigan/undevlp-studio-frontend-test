import PlusIcon from "@hugeicons/core-free-icons/PlusIcon";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useState } from "react";
import type { UseFieldArrayAppend } from "react-hook-form";
import { useDebounce } from "use-debounce";
import { Badge } from "@/components/base/badge";
import { Button } from "@/components/base/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/base/dialog";
import { Input } from "@/components/base/input";
import { Spinner } from "@/components/base/spinner";
import { toast } from "@/components/base/toast";
import useQueryActivities from "../hooks/use-query-activities";
import type { ItineraryFormData } from "../schemas/itinerary.schema";
import type { Activity } from "../types/activity.type";

interface ActivityDialogProps {
  appendActivityAndTransfer: UseFieldArrayAppend<
    ItineraryFormData,
    `plans.${number}.activitiesAndTransfers`
  >;
}

export default function ActivityDialog({
  appendActivityAndTransfer,
}: ActivityDialogProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);

  const { data: activities, isLoading: isLoadingActivities } =
    useQueryActivities({ q: debouncedSearch });

  const handleClickAddActivity = (activity: Activity) => () => {
    appendActivityAndTransfer({
      type: "activity",
      id: activity.uuid,
      title: activity.title,
      description: activity.description,
      duration: activity.duration,
      image: activity.image,
      location: activity.location,
    });

    toast.add({
      type: "success",
      title: "Activity added",
      description: `Activity ${activity.title} has been added to your itinerary.`,
    });

    setOpen(false);
  };

  const renderActivities = () => {
    if (isLoadingActivities) return <Spinner className="mx-auto my-5 size-6" />;

    if (!activities) return null;

    if (activities.length === 0)
      return (
        <div className="text-center py-5 text-olive-500">
          <h4 className="font-semibold">No matching activities found</h4>
          <p className="text-sm">
            Try adjusting your filters or searching with different criteria.
          </p>
        </div>
      );

    return activities.map((activity) => (
      <div key={activity.uuid} className="flex justify-between gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
          {activity.image ? (
            <Image
              src={activity.image}
              alt={activity.title}
              fill
              sizes="80px"
              className="object-cover"
            />
          ) : null}
        </div>

        <div className="grow">
          <h4 className="font-semibold">{activity.title}</h4>
          <p className="text-sm text-olive-500 line-clamp-1">
            {activity.description}
          </p>
          <div className="flex gap-2 mt-3">
            <Badge variant="outline">{activity.location}</Badge>
          </div>
        </div>

        <Button size="icon-lg" onClick={handleClickAddActivity(activity)}>
          <HugeiconsIcon icon={PlusIcon} />
        </Button>
      </div>
    ));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="secondary">
            <HugeiconsIcon icon={PlusIcon} />
            <span>Activity</span>
          </Button>
        }
      />
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Activity</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Input
            placeholder="Search Activity"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="space-y-5">{renderActivities()}</div>
      </DialogContent>
    </Dialog>
  );
}
