import type { Metadata } from "next";
import InteneraryPage from "@/features/intinerary/views/itinerary-page";

export const metadata: Metadata = {
  title: "Itinerary Planner | mytripology",
};

export default function Page() {
  return <InteneraryPage />;
}
