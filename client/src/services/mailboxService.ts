import { api } from "./api";
import { LoveLetter } from "@/types";

export const mailboxService = {
  getInbox: async () => {
    const res = await api.get<{ success: boolean; letters: LoveLetter[] }>("/mailbox");
    return res.data.letters;
  },

  getSent: async () => {
    const res = await api.get<{ success: boolean; letters: LoveLetter[] }>("/mailbox/sent");
    return res.data.letters;
  },

  send: async (data: { message: string; stickers?: string[]; drawingAttachment?: string }) => {
    const res = await api.post<{ success: boolean; letter: LoveLetter }>("/mailbox", data);
    return res.data.letter;
  },

  markRead: async (id: string) => {
    const res = await api.put<{ success: boolean; letter: LoveLetter }>(`/mailbox/${id}/read`);
    return res.data.letter;
  },
};
