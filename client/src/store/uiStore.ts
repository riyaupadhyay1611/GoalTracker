import { create } from "zustand";

export type AnalyticsTab = "overview" | "progress" | "trends" | "achievements" | "leaderboard";
export type MailboxTab = "all" | "memories" | "letters" | "drawings" | "milestones";

interface UIState {
  analyticsTab: AnalyticsTab;
  setAnalyticsTab: (tab: AnalyticsTab) => void;

  mailboxTab: MailboxTab;
  setMailboxTab: (tab: MailboxTab) => void;

  isMailboxOpen: boolean;
  setMailboxOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  analyticsTab: "overview",
  setAnalyticsTab: (tab) => set({ analyticsTab: tab }),

  mailboxTab: "all",
  setMailboxTab: (tab) => set({ mailboxTab: tab }),

  isMailboxOpen: false,
  setMailboxOpen: (open) => set({ isMailboxOpen: open }),
}));
