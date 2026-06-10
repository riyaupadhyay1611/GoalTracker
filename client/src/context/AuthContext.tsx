import { createContext, useCallback, useEffect, useMemo, useState, ReactNode } from "react";
import { authService } from "@/services/authService";
import { User } from "@/types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    username: string;
    email: string;
    password: string;
    petName?: string;
    petType?: string;
  }) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

const TOKEN_KEY = "pixel-pact-token";

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem(TOKEN_KEY));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const { user: me } = await authService.me();
        setUser(me);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, [token]);

  const login = useCallback(async (email: string, password: string) => {
    const { token: newToken, user: loggedInUser } = await authService.login({ email, password });
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
    setUser(loggedInUser);
  }, []);

  const register = useCallback(
    async (data: { username: string; email: string; password: string; petName?: string; petType?: string }) => {
      const { token: newToken, user: newUser } = await authService.register(data);
      localStorage.setItem(TOKEN_KEY, newToken);
      setToken(newToken);
      setUser(newUser);
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, token, isLoading, login, register, logout, setUser }),
    [user, token, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
