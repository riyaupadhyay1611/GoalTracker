import { xpProgressInLevel } from "@/utils/xp";

interface UserStatusCardProps {
  username: string;
  level: number;
  xp: number;
  streak: number;
  align?: "left" | "right";
}

export const UserStatusCard = ({ username, level, xp, streak, align = "left" }: UserStatusCardProps) => {
  const { current, max, percent } = xpProgressInLevel(xp);

  return (
    <div className={`pixel-panel flex-1 ${align === "right" ? "text-right" : ""}`}>
      <div className={`flex items-center gap-2 ${align === "right" ? "flex-row-reverse" : ""}`}>
        <div className="flex h-8 w-8 items-center justify-center rounded-pixel border-2 border-pact-night bg-pact-pink text-sm">
          🐾
        </div>
        <div className="flex-1">
          <div className={`flex items-center gap-2 ${align === "right" ? "flex-row-reverse" : ""}`}>
            <span className="text-[10px]">{username}</span>
            <span className="text-[9px] text-pact-purpleDark">Lv.{level}</span>
          </div>
          <div className="progress-track mt-1">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
          <div className={`mt-1 flex items-center justify-between text-[8px] text-pact-night/50 ${align === "right" ? "flex-row-reverse" : ""}`}>
            <span>
              XP {current}/{max}
            </span>
            <span>🔥 {streak} Day Streak</span>
          </div>
        </div>
      </div>
    </div>
  );
};
