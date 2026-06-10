import { api } from "./api";
import { User } from "@/types";

interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export const authService = {
  register: async (data: {
    username: string;
    email: string;
    password: string;
    petName?: string;
    petType?: string;
  }) => {
    const res = await api.post<AuthResponse>("/auth/register", data);
    return res.data;
  },

  login: async (data: { email: string; password: string }) => {
    const res = await api.post<AuthResponse>("/auth/login", data);
    return res.data;
  },

  logout: async () => {
    const res = await api.post("/auth/logout");
    return res.data;
  },

  me: async () => {
    const res = await api.get<{ success: boolean; user: User }>("/auth/me");
    return res.data;
  },
};
