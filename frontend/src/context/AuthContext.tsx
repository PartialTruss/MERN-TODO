import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { loginRequest, signupRequest } from "../api/auth";
import { getErrorMessage } from "../api/client";
import type { AuthUser } from "../types/todo";
import { getSessionUser } from "../utils/session";
import { removeToken, saveToken } from "../utils/token";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(() => getSessionUser());

  const login = useCallback(async (email: string, password: string) => {
    const result = await loginRequest(email, password);
    saveToken(result.token);
    setUser(result.user);
  }, []);

  const signup = useCallback(
    async (username: string, email: string, password: string) => {
      const result = await signupRequest(username, email, password);
      saveToken(result.token);
      setUser(result.user);
    },
    []
  );

  const logout = useCallback(() => {
    removeToken();
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
    }),
    [user, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

export { getErrorMessage };
