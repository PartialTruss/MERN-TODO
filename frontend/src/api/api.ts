import axios, { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { getToken } from "../utils/token_manager";

const API: AxiosInstance = axios.create({
  baseURL: "http://localhost:3000/api",
});

API.interceptors.request.use((req: InternalAxiosRequestConfig) => {
  const token = getToken();

  if (token) {
    // Safely set the Authorization header (works with Axios v1+)
    if (req.headers) {
      if (typeof req.headers.set === "function") {
        req.headers.set("Authorization", `Bearer ${token}`);
      } else {
        (req.headers as Record<string, string>).Authorization = `Bearer ${token}`;
      }
    } else {
      req.headers = { Authorization: `Bearer ${token}` } as any;
    }
  }

  return req;
});

export default API;
