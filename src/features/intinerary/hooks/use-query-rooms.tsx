import { useQuery } from "@tanstack/react-query";
import { getRooms } from "../api/itinerary.api";
import type { Room } from "../types/room.type";

export const QUERY_ROOMS_KEY = "rooms";

export default function useQueryRooms(hotelId?: string) {
  const res = useQuery<Room[]>({
    queryKey: [QUERY_ROOMS_KEY, hotelId],
    queryFn: async () => {
      if (!hotelId) return [];

      const { data } = await getRooms(hotelId);
      return data;
    },
  });

  return res;
}
