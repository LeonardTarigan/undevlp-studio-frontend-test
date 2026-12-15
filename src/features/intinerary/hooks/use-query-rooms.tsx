import { useQuery } from "@tanstack/react-query";
import { getRooms } from "../api/itinerary.api";
import type { Room } from "../types/room.type";

export const QUERY_ROOMS_KEY = "rooms";

interface UseQueryRoomsParams {
  hotelId?: string;
  bed?: string;
}

export default function useQueryRooms({ hotelId, bed }: UseQueryRoomsParams) {
  const res = useQuery<Room[]>({
    queryKey: [QUERY_ROOMS_KEY, { hotelId, bed }],
    queryFn: async () => {
      if (!hotelId) return [];

      const { data } = await getRooms({ hotelId, bed });
      return data;
    },
  });

  return res;
}
