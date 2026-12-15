import http from "@/lib/http";
import type { ApiResponse } from "@/types/api.type";
import type { Hotel } from "../types/hotel.type";
import type { Room } from "../types/room.type";

interface GetRoomsParams {
  hotelId: string;
  bed?: string;
}

export const getHotels = () => http.get<ApiResponse<Hotel[]>>("hotels").json();

export const getRooms = ({ hotelId, bed }: GetRoomsParams) =>
  http
    .get<ApiResponse<Room[]>>("hotel-rooms", {
      searchParams: { hotel: hotelId, ...(bed && { bed }) },
    })
    .json();
