
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export interface CreateUrlResponse {
  message: string;
  data: {
    originalUrl: string;
    shortCode: string;
    shortUrl: string;
  };
}

export const createShortUrl = async (
  originalUrl: string
): Promise<CreateUrlResponse> => {
  const response = await API.post<CreateUrlResponse>(
    "/urls",
    { originalUrl }
  );

  return response.data;
};
