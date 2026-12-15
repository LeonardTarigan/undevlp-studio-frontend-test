import { useQuery } from "@tanstack/react-query";
import { getActivities } from "../api/itinerary.api";
import type { Activity } from "../types/activity.type";

export const QUERY_ACTIVITY_KEY = "activities";

interface UseQueryRoomsParams {
  q?: string;
}

export default function useQueryActivities({ q }: UseQueryRoomsParams) {
  const res = useQuery<Activity[]>({
    queryKey: [QUERY_ACTIVITY_KEY, { q }],
    queryFn: async () => {
      const { data } = await getActivities({ q });
      return data;
    },
  });

  return res;
}
