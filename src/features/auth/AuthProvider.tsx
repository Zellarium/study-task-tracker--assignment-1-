import { useState, type ReactNode } from "react";
import { authApi, type Credentials, type Registration } from "./authApi";
import { AuthContext } from "./authContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(authApi.getCurrentUser);

  const value = {
    user,

    async login(credentials: Credentials) {
      setUser(await authApi.login(credentials));
    },

    async register(details: Registration) {
      setUser(await authApi.register(details));
    },

    async updateName(name: string) {
      setUser(await authApi.updateName(name));
    },

    logout() {
      authApi.logout();
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
