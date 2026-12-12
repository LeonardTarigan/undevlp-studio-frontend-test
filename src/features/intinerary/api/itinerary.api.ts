import http from "@/lib/http";

export const getHotels = () => http.get("hotels").json();
