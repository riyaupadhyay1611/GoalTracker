import { api } from "./api";
import { Pet } from "@/types";

export const petService = {
  getMine: async () => {
    const res = await api.get<{ success: boolean; pet: Pet }>("/pets/me");
    return res.data.pet;
  },

  getCouple: async () => {
    const res = await api.get<{ success: boolean; pets: Pet[] }>("/pets/couple");
    return res.data.pets;
  },

  update: async (data: Partial<Pick<Pet, "petName" | "accessories">>) => {
    const res = await api.put<{ success: boolean; pet: Pet }>("/pets/me", data);
    return res.data.pet;
  },
};
