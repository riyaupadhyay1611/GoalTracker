import { useQuery } from "@tanstack/react-query";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useUIStore, AnalyticsTab } from "@/store/uiStore";
import { analyticsService } from "@/services/analyticsService";
import { useAuth } from "@/hooks/useAuth";

const TABS: { value: AnalyticsTab; label: string }[] = [
  { value: "overview", label: "Overview" },
  { value: "progress", label: "Progress" },
  { value: "trends", label: "Trends" },
  { value: "achievements", label: "Achievements" },
  { value: "leaderboard", label: "Leaderboard" },
];

export const AnalyticsPage = () => {
  const tab = useUIStore((s) => s.analyticsTab);
  const setTab = useUIStore((s) => s.setAnalyticsTab);
  const { user } = useAuth();

  const { data: overview } = useQuery({
    queryKey: ["analytics", "overview"],
    queryFn: analyticsService.getOverview,
  });

  const { data: weeklyDays = [] } = useQuery({
    queryKey: ["analytics", "weekly-progress"],
    queryFn: analyticsService.getWeeklyProgress,
    enabled: tab === "overview" || tab === "progress",
  });

  const { data: trends = [] } = useQuery({
    queryKey: ["analytics", "trends"],
    queryFn: () => analyticsService.getTrends(30),
    enabled: tab === "trends",
  });

  const { data: leaderboard = [] } = useQuery({
    queryKey: ["analytics", "leaderboard"],
    queryFn: analyticsService.getLeaderboard,
    enabled: tab === "leaderboard",
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-1">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`pixel-btn !px-3 !py-1 text-[9px] ${
              tab === t.value ? "bg-pact-purple text-white" : ""
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "overview" && overview && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="pixel-panel">
            <h3 className="mb-2 text-[10px]">{overview.me.username} (You)</h3>
            <p className="text-[18px] text-pact-purpleDark">{overview.me.completionRate}%</p>
            <p className="mb-1 text-[9px] text-pact-night/50">Avg. Completion</p>
            <p className="text-[9px]">Lv.{overview.me.level} • XP {overview.me.xp}</p>
            <p className="text-[9px]">🔥 {overview.me.streak} Day Streak</p>
          </div>

          <div className="pixel-panel flex flex-col items-center justify-center text-center">
            <p className="mb-1 text-[10px]">Current Winner</p>
            <p className="text-2xl">🏆</p>
            <p className="mt-1 text-[10px]">{overview.winner?.username || "Tie"}</p>
            {overview.winner && (
              <p className="text-[9px] text-pact-night/50">
                Leading by {Math.abs(overview.winner.xpDifference)} XP!
              </p>
            )}
          </div>

          {overview.partner ? (
            <div className="pixel-panel">
              <h3 className="mb-2 text-[10px]">{overview.partner.username}</h3>
              <p className="text-[18px] text-pact-purpleDark">{overview.partner.completionRate}%</p>
              <p className="mb-1 text-[9px] text-pact-night/50">Avg. Completion</p>
              <p className="text-[9px]">Lv.{overview.partner.level} • XP {overview.partner.xp}</p>
              <p className="text-[9px]">🔥 {overview.partner.streak} Day Streak</p>
            </div>
          ) : (
            <div className="pixel-panel flex items-center justify-center text-[9px] text-pact-night/50">
              No partner linked
            </div>
          )}

          <div className="pixel-panel lg:col-span-2">
            <h3 className="mb-2 text-[10px]">Comparison (Last 7 Days)</h3>
            <ComparisonRow label="Goals Completed" me={overview.me.goalsCompleted} partner={overview.partner?.goalsCompleted} />
            <ComparisonRow label="Pomodoros" me={overview.me.pomodoros} partner={overview.partner?.pomodoros} />
            <ComparisonRow label="Focus Minutes" me={overview.me.focusMinutes} partner={overview.partner?.focusMinutes} />
            <ComparisonRow label="Journal Entries" me={overview.me.journalEntries} partner={overview.partner?.journalEntries} />
            <ComparisonRow label="XP Earned" me={overview.me.xpEarned} partner={overview.partner?.xpEarned} />
          </div>

          <div className="pixel-panel">
            <h3 className="mb-2 text-[10px]">Pet Levels</h3>
            <div className="flex justify-around text-center text-[9px]">
              <div>
                <p className="text-xl">🐱</p>
                <p>{overview.me.pet?.petName}</p>
                <p className="text-pact-purpleDark">Lv.{overview.me.pet?.level}</p>
              </div>
              {overview.partner?.pet && (
                <div>
                  <p className="text-xl">🐶</p>
                  <p>{overview.partner.pet.petName}</p>
                  <p className="text-pact-purpleDark">Lv.{overview.partner.pet.level}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === "progress" && (
        <div className="pixel-panel">
          <h3 className="mb-2 text-[10px]">Weekly Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyDays}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 9 }} />
              <YAxis tick={{ fontSize: 9 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 9 }} />
              <Line type="monotone" dataKey={user?.username} stroke="#e893ad" strokeWidth={2} />
              {overview?.partner && (
                <Line type="monotone" dataKey="partner" stroke="#7b6fd6" strokeWidth={2} />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === "trends" && (
        <div className="pixel-panel">
          <h3 className="mb-2 text-[10px]">XP Trend (Last 30 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" tick={{ fontSize: 8 }} />
              <YAxis tick={{ fontSize: 9 }} />
              <Tooltip />
              <Line type="monotone" dataKey="xp" stroke="#f6c453" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === "achievements" && (
        <div className="pixel-panel text-[9px] text-pact-night/50">
          Achievements coming soon — unlock badges by completing goals, streaks, and pomodoro battles!
        </div>
      )}

      {tab === "leaderboard" && (
        <div className="pixel-panel">
          <h3 className="mb-2 text-[10px]">Leaderboard</h3>
          <table className="w-full text-[9px]">
            <thead>
              <tr className="text-left">
                <th className="pb-2">Player</th>
                <th className="pb-2">Level</th>
                <th className="pb-2">XP</th>
                <th className="pb-2">Coins</th>
                <th className="pb-2">Streak</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry) => (
                <tr key={entry.id} className="border-t border-pact-night/10">
                  <td className="py-1">{entry.username}</td>
                  <td className="py-1">{entry.level}</td>
                  <td className="py-1">{entry.xp}</td>
                  <td className="py-1">{entry.coins}</td>
                  <td className="py-1">🔥 {entry.streak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const ComparisonRow = ({ label, me, partner }: { label: string; me: number; partner?: number }) => (
  <div className="mb-2 flex items-center gap-2 text-[9px]">
    <span className="w-16 text-right">{me}</span>
    <div className="progress-track flex-1">
      <div className="progress-fill" style={{ width: `${Math.min(100, (me / Math.max(me, partner || 1, 1)) * 100)}%` }} />
    </div>
    <span className="w-32 text-center">{label}</span>
    <div className="progress-track flex-1">
      <div
        className="progress-fill !bg-pact-purple"
        style={{ width: `${Math.min(100, ((partner || 0) / Math.max(me, partner || 1, 1)) * 100)}%` }}
      />
    </div>
    <span className="w-16">{partner ?? "-"}</span>
  </div>
);
