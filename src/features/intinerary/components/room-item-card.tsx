import Image from "next/image";
import { Button } from "@/components/base/button";
import DeleteConfirmationDialog from "@/components/composed/delete-confirmation-dialog";

interface RoomItemCardProps {
  image: string;
  name: string;
  hotelName: string;
  location: string;
  beds: string;
  onRemove: () => void;
}

export default function RoomItemCard({
  image,
  name,
  hotelName,
  location,
  beds,
  onRemove,
}: RoomItemCardProps) {
  return (
    <div className="w-full flex justify-between gap-4 bg-olive-50 p-3 rounded-xl border boredr-olive-700">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-md bg-muted">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : null}
      </div>

      <div className="grow">
        <h4 className="font-semibold">{hotelName}</h4>
        <p className="text-sm text-olive-500">{name}</p>
        <div className="flex text-sm text-olive-500 gap-2 mt-3">
          <span>
            {location} {"//"} {beds}
          </span>
        </div>
      </div>

      <DeleteConfirmationDialog
        title={`Delete Room?`}
        description="This will remove the selected room from the itinerary."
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
