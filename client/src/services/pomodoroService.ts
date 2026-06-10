import { api } from "./api";
import { PomodoroSession } from "@/types";

export const pomodoroService = {
  getAll: async () => {
    const res = await api.get<{ success: boolean; sessions: PomodoroSession[] }>("/pomodoro");
    return res.data.sessions;
  },

  create: async (data: { duration: number; completed: boolean }) => {
    const res = await api.post<{ success: boolean; session: PomodoroSession }>("/pomodoro", data);
    return res.data.session;
  },
};
