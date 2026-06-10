import { api } from "./api";
import { AnalyticsOverview } from "@/types";

export const analyticsService = {
  getOverview: async () => {
    const res = await api.get<{ success: boolean } & AnalyticsOverview>("/analytics/overview");
    return res.data;
  },

  getWeeklyProgress: async () => {
    const res = await api.get<{ success: boolean; days: Record<string, number | string>[] }>(
      "/analytics/weekly-progress"
    );
    return res.data.days;
  },

  getTrends: async (days = 30) => {
    const res = await api.get<{ success: boolean; trends: { _id: string; xp: number; sessions: number }[] }>(
      "/analytics/trends",
      { params: { days } }
    );
    return res.data.trends;
  },

  getLeaderboard: async () => {
    const res = await api.get<{
      success: boolean;
      leaderboard: { id: string; username: string; avatar: string; xp: number; level: number; coins: number; streak: number }[];
    }>("/analytics/leaderboard");
    return res.data.leaderboard;
  },
};
