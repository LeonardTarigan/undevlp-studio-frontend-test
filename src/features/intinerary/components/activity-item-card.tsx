import Image from "next/image";
import { Button } from "@/components/base/button";
import DeleteConfirmationDialog from "@/components/composed/delete-confirmation-dialog";

interface ActivityItemCardProps {
  id: string;
  image: string;
  title: string;
  description: string;
  location: string;
  approxDuration: string | null;
  onRemove: () => void;
}

export default function ActivityItemCard({
  id,
  image,
  title,
  description,
  location,
  approxDuration,
  onRemove,
}: ActivityItemCardProps) {
  return (
    <div
      key={id}
      className="w-full flex justify-between gap-4 bg-olive-50 p-3 rounded-xl border boredr-olive-700"
    >
      <div className="relative size-24 shrink-0 overflow-hidden rounded-md bg-muted">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : null}
      </div>

      <div className="grow">
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-olive-500">
          {location} {approxDuration && `// Approx. ${approxDuration}`}
        </p>
        <p className="text-sm text-olive-500 line-clamp-2 mt-3">
          {description}
        </p>
      </div>

      <DeleteConfirmationDialog
        title={`Delete Activity?`}
        description="This will remove the selected activity from the itinerary."
        onDelete={onRemove}
        triggerElement={
          <Button size="sm" variant="destructive">
            Delete
          </Button>
        }
      />
    </div>
  );
}
