import { useQuery } from "@tanstack/react-query";
import { getHotels } from "../api/itinerary.api";
import type { Hotel } from "../types/hotel.type";

export const QUERY_HOTELS_KEY = "hotels";

export default function useQueryHotels() {
  const res = useQuery<Hotel[]>({
    queryKey: [QUERY_HOTELS_KEY],
    queryFn: async () => {
      const { data } = await getHotels();
      return data;
    },
  });

  return res;
}
