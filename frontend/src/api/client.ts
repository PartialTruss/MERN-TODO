import axios, { AxiosError, isAxiosError } from "axios";
import type { ApiErrorBody } from "../types/todo";
import { getToken, removeToken } from "../utils/token";

const baseURL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    if (error.response?.status === 401) {
      removeToken();
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (isAxiosError<ApiErrorBody>(error)) {
    return error.response?.data?.error?.message || fallback;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}
