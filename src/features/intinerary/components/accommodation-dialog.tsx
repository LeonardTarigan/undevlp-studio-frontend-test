import PlusIcon from "@hugeicons/core-free-icons/PlusIcon";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useState } from "react";
import type { UseFieldArrayAppend } from "react-hook-form";
import { useDebounce } from "use-debounce";
import { Badge } from "@/components/base/badge";
import { Button } from "@/components/base/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/base/combobox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/base/dialog";
import { Spinner } from "@/components/base/spinner";
import { toast } from "@/components/base/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/base/toggle-group";
import { formatRoomBedsToString, toLabel } from "@/lib/utils";
import { roomBeds } from "../constants/room-bed-options";
import useQueryHotels from "../hooks/use-query-hotels";
import useQueryRooms from "../hooks/use-query-rooms";
import type { ItineraryFormData } from "../schemas/itinerary.schema";
import type { Hotel } from "../types/hotel.type";
import type { Room } from "../types/room.type";

interface AccommodationDialogProps {
  appendRoom: UseFieldArrayAppend<ItineraryFormData, `plans.${number}.rooms`>;
}

export default function AccommodationDialog({
  appendRoom,
}: AccommodationDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedBed, setSelectedBed] = useState<string>();
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [hotelSearch, setHotelSearch] = useState("");

  const [debouncedHotelSearch] = useDebounce(hotelSearch, 500);

  const { data: hotels, isLoading: isLoadingHotels } =
    useQueryHotels(debouncedHotelSearch);
  const { data: rooms, isLoading: isLoadingRooms } = useQueryRooms({
    hotelId: selectedHotel?.uuid,
    bed: selectedBed,
  });

  const handleChangeBed = (value: string[]) => setSelectedBed(value[0]);

  const handleClickAddRoom = (room: Room) => () => {
    const bedString = formatRoomBedsToString(room);

    appendRoom({
      id: room.uuid,
      hotelId: room.hotel.uuid,
      name: room.name,
      hotelName: room.hotel.name,
      location: room.location,
      image: room.image,
      beds: bedString,
    });

    toast.add({
      type: "success",
      title: "Room added",
      description: `Room ${room.name} has been added to your itinerary.`,
    });

    setOpen(false);
  };

  const renderBedTypeFilter = () => (
    <ToggleGroup
      value={selectedBed ? [selectedBed] : []}
      onValueChange={handleChangeBed}
      variant="outline"
      size="sm"
      spacing={2}
    >
      {roomBeds.map((bed) => (
        <ToggleGroupItem
          key={bed}
          value={bed}
          className="data-pressed:bg-primary data-pressed:text-primary-foreground"
        >
          {toLabel(bed)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );

  const renderRooms = () => {
    if (isLoadingRooms) return <Spinner className="mx-auto my-5 size-6" />;

    if (!rooms) return null;

    if (rooms.length === 0)
      return (
        <div className="text-center py-5 text-olive-500">
          <h4 className="font-semibold">No matching rooms found</h4>
          <p className="text-sm">
            Try adjusting your filters or searching with different criteria.
          </p>
        </div>
      );

    return rooms.map((room) => (
      <div key={room.uuid} className="flex justify-between gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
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
          <h4 className="font-semibold">{room.hotel.name}</h4>
          <p className="text-sm text-olive-500">{room.name}</p>
          <div className="flex gap-2 mt-3">
            <Badge variant="outline">{room.location}</Badge>
            <Badge variant="outline">{formatRoomBedsToString(room)}</Badge>
          </div>
        </div>

        <Button size="icon-lg" onClick={handleClickAddRoom(room)}>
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
            <span>Room</span>
          </Button>
        }
      />
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Accommodation</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Combobox
            items={hotels ?? []}
            value={selectedHotel}
            onValueChange={setSelectedHotel}
            inputValue={hotelSearch}
            onInputValueChange={setHotelSearch}
            filter={null}
            itemToStringLabel={(hotel: Hotel) => hotel.name}
          >
            <ComboboxInput placeholder="Select accommodation" />
            <ComboboxContent>
              {isLoadingHotels ? (
                <Spinner className="mx-auto my-5 size-6" />
              ) : (
                <>
                  <ComboboxEmpty className="py-5">No match found</ComboboxEmpty>
                  <ComboboxList>
                    {(item: Hotel) => (
                      <ComboboxItem key={item.uuid} value={item}>
                        {item.name}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </>
              )}
            </ComboboxContent>
          </Combobox>
        </div>
        <div className="flex items-center gap-2">
          <p>Bed</p>
          <p>|</p>
          {renderBedTypeFilter()}
        </div>
        <div className="space-y-5">{renderRooms()}</div>
      </DialogContent>
    </Dialog>
  );
}
