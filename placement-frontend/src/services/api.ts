import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error) && !error.response) {
    return "Unable to connect to the placement server. Please make sure the backend is running.";
  }
  return "Something went wrong while loading data. Please try again.";
}

export default api;
