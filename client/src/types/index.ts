export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  xp: number;
  level: number;
  coins: number;
  petId?: string;
  partnerId?: string;
  streak: number;
}

export interface Goal {
  _id: string;
  userId: string;
  title: string;
  completed: boolean;
  tallyCount: number;
  createdAt: string;
}

export type Mood = "happy" | "sad" | "neutral" | "excited" | "tired" | "grateful";

export interface JournalEntry {
  _id: string;
  userId: string;
  content: string;
  mood: Mood;
  isShared: boolean;
  createdAt: string;
}

export interface Drawing {
  _id: string;
  userId: string;
  canvasData: string;
  createdAt: string;
}

export interface Pet {
  _id: string;
  userId: string;
  petType: string;
  petName: string;
  level: number;
  xp: number;
  accessories: string[];
}

export interface PomodoroSession {
  _id: string;
  userId: string;
  duration: number;
  completed: boolean;
  xpEarned: number;
  createdAt: string;
}

export interface LoveLetter {
  _id: string;
  senderId: string | { _id: string; username: string; avatar: string };
  receiverId: string;
  message: string;
  stickers: string[];
  drawingAttachment?: string;
  isRead: boolean;
  createdAt: string;
}

export interface MemoryCardSide {
  goalsCompleted: number;
  pomodoros: number;
  journalWritten: boolean;
  thought: string;
}

export interface MemoryCard {
  _id: string;
  date: string;
  userAData: MemoryCardSide;
  userBData: MemoryCardSide;
  winner?: { _id: string; username: string; avatar: string };
}

export interface Achievement {
  _id: string;
  userId: string;
  achievementType: string;
  unlockedAt: string;
}

export interface AnalyticsUserStats {
  username: string;
  level: number;
  xp: number;
  streak: number;
  pet: Pet | null;
  goalsCompleted: number;
  goalsTotal: number;
  pomodoros: number;
  focusMinutes: number;
  journalEntries: number;
  xpEarned: number;
  completionRate: number;
}

export interface AnalyticsOverview {
  me: AnalyticsUserStats;
  partner: AnalyticsUserStats | null;
  winner: { username: string; xpDifference: number } | null;
}
