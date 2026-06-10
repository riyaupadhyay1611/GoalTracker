import { useQuery } from "@tanstack/react-query";
import { analyticsService } from "@/services/analyticsService";

export const QuestsPage = () => {
  const { data: overview } = useQuery({
    queryKey: ["analytics", "overview"],
    queryFn: analyticsService.getOverview,
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="pixel-panel">
        <h2 className="mb-2 text-[11px]">🎯 Couple Quests</h2>
        <p className="mb-3 text-[9px] text-pact-night/60">
          Complete quests together to earn bonus XP, coins, and stickers.
        </p>

        <div className="rounded-pixel border-2 border-pact-night/20 p-3">
          <div className="mb-2 flex items-center justify-between text-[9px]">
            <span>Today's Quest: Both complete 3 Pomodoros</span>
            <span>
              {Math.min(overview?.me.pomodoros ?? 0, overview?.partner?.pomodoros ?? 0)} / 3
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(
                  100,
                  (Math.min(overview?.me.pomodoros ?? 0, overview?.partner?.pomodoros ?? 0) / 3) * 100
                )}%`,
              }}
            />
          </div>
          <p className="mt-2 text-[8px] text-pact-night/50">Reward: +50 XP & Sticker</p>
        </div>
      </div>

      <div className="pixel-panel">
        <h2 className="mb-2 text-[11px]">🏅 More Quests Coming Soon</h2>
        <p className="text-[9px] text-pact-night/50">
          Weekly streak challenges, journal-writing quests, and surprise mystery quests are on the
          roadmap.
        </p>
      </div>
    </div>
  );
};
