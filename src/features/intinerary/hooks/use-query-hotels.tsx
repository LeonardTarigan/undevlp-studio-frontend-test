import { useQuery } from "@tanstack/react-query";
import { getHotels } from "../api/itinerary.api";

export const QUERY_HOTELS_KEY = "hotels";

export default function useQueryHotels() {
  const res = useQuery({
    queryKey: [QUERY_HOTELS_KEY],
    queryFn: () => getHotels(),
  });

  return res;
}
