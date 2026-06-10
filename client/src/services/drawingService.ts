import { api } from "./api";
import { Drawing } from "@/types";

export const drawingService = {
  getAll: async () => {
    const res = await api.get<{ success: boolean; drawings: Drawing[] }>("/drawings");
    return res.data.drawings;
  },

  save: async (canvasData: string) => {
    const res = await api.post<{ success: boolean; drawing: Drawing }>("/drawings", { canvasData });
    return res.data.drawing;
  },

  remove: async (id: string) => {
    await api.delete(`/drawings/${id}`);
  },
};
