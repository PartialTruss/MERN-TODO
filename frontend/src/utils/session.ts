import { jwtDecode } from "jwt-decode";
import type { AuthUser } from "../types/todo";
import { getToken } from "./token";

interface JwtPayload {
  id: string;
  email: string;
  username: string;
  exp: number;
}

export function decodeToken(token: string): AuthUser | null {
  try {
    const payload = jwtDecode<JwtPayload>(token);
    if (payload.exp * 1000 <= Date.now()) {
      return null;
    }
    return {
      id: payload.id,
      email: payload.email,
      username: payload.username,
    };
  } catch {
    return null;
  }
}

export function getSessionUser(): AuthUser | null {
  const token = getToken();
  if (!token) return null;
  return decodeToken(token);
}

export function isTokenValid(): boolean {
  return getSessionUser() !== null;
}
