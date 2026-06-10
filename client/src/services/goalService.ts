import { api } from "./api";
import { Goal } from "@/types";

export const goalService = {
  getAll: async () => {
    const res = await api.get<{ success: boolean; goals: Goal[] }>("/goals");
    return res.data.goals;
  },

  getPartner: async () => {
    const res = await api.get<{ success: boolean; goals: Goal[] }>("/goals/partner");
    return res.data.goals;
  },

  create: async (title: string) => {
    const res = await api.post<{ success: boolean; goal: Goal }>("/goals", { title });
    return res.data.goal;
  },

  update: async (id: string, data: Partial<Pick<Goal, "title" | "completed" | "tallyCount">>) => {
    const res = await api.put<{ success: boolean; goal: Goal }>(`/goals/${id}`, data);
    return res.data.goal;
  },

  remove: async (id: string) => {
    await api.delete(`/goals/${id}`);
  },
};
