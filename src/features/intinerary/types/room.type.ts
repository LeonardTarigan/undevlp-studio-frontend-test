import type { RoomBed } from "../constants/room-bed-options";

interface RoomBedList {
  type: RoomBed;
  quantity: number;
}

export interface Room {
  uuid: string;
  name: string;
  location: string;
  beds: RoomBedList[];
  hotel: {
    uuid: string;
    name: string;
  };
  image: {
    url: string;
    alt: string;
  };
}
