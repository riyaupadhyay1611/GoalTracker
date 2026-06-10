import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { analyticsService } from "@/services/analyticsService";
import { goalService } from "@/services/goalService";
import { UserStatusCard } from "@/components/UserStatusCard";
import { GoalPanel } from "@/components/GoalPanel";
import { JournalPanel } from "@/components/JournalPanel";
import { DrawingCanvas } from "@/components/DrawingCanvas";

export const DailyGoalsPage = () => {
  const { user } = useAuth();

  const { data: overview } = useQuery({
    queryKey: ["analytics", "overview"],
    queryFn: analyticsService.getOverview,
  });

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        <UserStatusCard
          username={user?.username || "You"}
          level={user?.level || 1}
          xp={user?.xp || 0}
          streak={user?.streak || 0}
        />
        <div className="pixel-panel flex shrink-0 flex-col items-center justify-center px-6">
          <span className="text-[10px]">📅</span>
          <span className="mt-1 text-center text-[9px]">{today}</span>
        </div>
        {overview?.partner ? (
          <UserStatusCard
            username={overview.partner.username}
            level={overview.partner.level}
            xp={overview.partner.xp}
            streak={overview.partner.streak}
            align="right"
          />
        ) : (
          <div className="pixel-panel flex-1 text-center text-[9px] text-pact-night/50">
            No partner linked yet
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <GoalPanel
            title="Today's Goals (You)"
            editable
            queryKey={["goals", "me"]}
            fetchGoals={goalService.getAll}
          />
          <DrawingCanvas title="Daily Doodle" editable />
        </div>

        <div className="flex flex-col gap-4">
          <GoalPanel
            title={`Today's Goals (${overview?.partner?.username || "Partner"})`}
            editable={false}
            queryKey={["goals", "partner"]}
            fetchGoals={goalService.getPartner}
          />
          <DrawingCanvas title={`${overview?.partner?.username || "Partner"}'s Doodle`} editable={false} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <JournalPanel title="Daily Thoughts (You)" editable queryKey={["journal", "me"]} shared={false} />
        <JournalPanel
          title="Shared Thoughts"
          editable={false}
          queryKey={["journal", "shared"]}
          shared
        />
      </div>
    </div>
  );
};
