import { useQuery } from "@tanstack/react-query";
import { getLocations } from "../api/itinerary.api";
import type { Location } from "../types/location.type";

export const QUERY_LOCATIONS_KEY = "locations";

export default function useQueryLocations(q?: string) {
  const res = useQuery<Location[]>({
    queryKey: [QUERY_LOCATIONS_KEY, q],
    queryFn: async () => {
      const { data } = await getLocations({ q });
      return data;
    },
  });

  return res;
}
