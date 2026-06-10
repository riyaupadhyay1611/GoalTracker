import { api } from "./api";
import { MemoryCard } from "@/types";

export const memoryCardService = {
  getAll: async (limit = 30) => {
    const res = await api.get<{ success: boolean; cards: MemoryCard[] }>("/memory-cards", {
      params: { limit },
    });
    return res.data.cards;
  },
};
