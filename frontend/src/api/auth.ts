import type { AuthResponse } from "../types/todo";
import { api } from "./client";

export async function loginRequest(
  email: string,
  password: string
): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/login", {
    email,
    password,
  });
  return data;
}

export async function signupRequest(
  username: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/signup", {
    username,
    email,
    password,
  });
  return data;
}
