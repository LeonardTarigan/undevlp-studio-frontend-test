export interface Activity {
  uuid: string;
  title: string;
  tour_type: string;
  location: string;
  duration: {
    time: number;
    indicator: string | null;
  };
  description: string;
  image: string;
}
