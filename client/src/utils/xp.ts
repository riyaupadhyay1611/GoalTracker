export const XP_PER_LEVEL = 500;

export const levelFromXp = (xp: number): number => Math.floor(xp / XP_PER_LEVEL) + 1;

export const xpProgressInLevel = (xp: number): { current: number; max: number; percent: number } => {
  const current = xp % XP_PER_LEVEL;
  return { current, max: XP_PER_LEVEL, percent: Math.round((current / XP_PER_LEVEL) * 100) };
};
