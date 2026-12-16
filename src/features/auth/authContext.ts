import { createContext, useContext } from "react";
import type { Credentials, Registration, UserProfile } from "./authApi";

type AuthContextValue = {
  user: UserProfile | null;
  login: (credentials: Credentials) => Promise<void>;
  register: (details: Registration) => Promise<void>;
  updateName: (name: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("Для useAuth требуется AuthProvider.");
  }

  return auth;
}
