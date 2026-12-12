import ky from "ky";

const http = ky.create({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
});

export default http;
