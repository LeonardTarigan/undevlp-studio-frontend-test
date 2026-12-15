import { useQuery } from "@tanstack/react-query";
import { getHotels } from "../api/itinerary.api";
import type { Hotel } from "../types/hotel.type";

export const QUERY_HOTELS_KEY = "hotels";

export default function useQueryHotels(q?: string) {
  const res = useQuery<Hotel[]>({
    queryKey: [QUERY_HOTELS_KEY, q],
    queryFn: async () => {
      const { data } = await getHotels({ q });
      return data;
    },
  });

  return res;
}
