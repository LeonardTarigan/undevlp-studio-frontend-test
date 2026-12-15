import http from "@/lib/http";
import type { ApiResponse } from "@/types/api.type";
import type { Activity } from "../types/activity.type";
import type { Hotel } from "../types/hotel.type";
import type { Room } from "../types/room.type";

interface GetRoomsParams {
  hotelId: string;
  bed?: string;
}

interface GetActivitiesParams {
  q?: string;
  limit?: number;
}

export const getHotels = () => http.get<ApiResponse<Hotel[]>>("hotels").json();

export const getRooms = ({ hotelId, bed }: GetRoomsParams) =>
  http
    .get<ApiResponse<Room[]>>("hotel-rooms", {
      searchParams: { hotel: hotelId, ...(bed && { bed }) },
    })
    .json();

export const getActivities = ({ q, limit }: GetActivitiesParams) =>
  http
    .get<ApiResponse<Activity[]>>("activities", {
      searchParams: { limit: limit ?? 5, ...(q && { q }) },
    })
    .json();
