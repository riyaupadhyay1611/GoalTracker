import { api } from "./api";
import { JournalEntry, Mood } from "@/types";

export const journalService = {
  getAll: async (shared = false) => {
    const res = await api.get<{ success: boolean; entries: JournalEntry[] }>("/journal", {
      params: { shared },
    });
    return res.data.entries;
  },

  create: async (data: { content: string; mood: Mood; isShared: boolean }) => {
    const res = await api.post<{ success: boolean; entry: JournalEntry }>("/journal", data);
    return res.data.entry;
  },

  update: async (id: string, data: Partial<{ content: string; mood: Mood; isShared: boolean }>) => {
    const res = await api.put<{ success: boolean; entry: JournalEntry }>(`/journal/${id}`, data);
    return res.data.entry;
  },

  remove: async (id: string) => {
    await api.delete(`/journal/${id}`);
  },
};
