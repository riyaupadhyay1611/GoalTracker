import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { pomodoroService } from "@/services/pomodoroService";
import { useAuth } from "@/hooks/useAuth";
import { useSocketEvent } from "@/hooks/useSocket";
import { PomodoroSession } from "@/types";

const FOCUS_DURATIONS = [25, 50];

export const PomodoroPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [duration, setDuration] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(duration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [partnerSecondsLeft, setPartnerSecondsLeft] = useState<number | null>(null);
  const [partnerDuration, setPartnerDuration] = useState<number | null>(null);

  const { data: sessions = [] } = useQuery({
    queryKey: ["pomodoro", "sessions"],
    queryFn: pomodoroService.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: { duration: number; completed: boolean }) => pomodoroService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pomodoro", "sessions"] });
      queryClient.invalidateQueries({ queryKey: ["analytics", "overview"] });
    },
  });

  useSocketEvent<{ userId: string; session: PomodoroSession }>("pomodoro:created", (payload) => {
    if (payload.userId !== user?.id) {
      queryClient.invalidateQueries({ queryKey: ["analytics", "overview"] });
    }
  });

  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          createMutation.mutate({ duration, completed: true });
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const handleStartPause = () => setIsRunning((r) => !r);

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(duration * 60);
  };

  const handleDurationChange = (mins: number) => {
    setDuration(mins);
    setSecondsLeft(mins * 60);
    setIsRunning(false);
  };

  const formatTime = (s: number | null) => {
    if (s === null) return "--:--";
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const todaysSessions = sessions.filter(
    (s) => new Date(s.createdAt).toDateString() === new Date().toDateString()
  );
  const completedToday = todaysSessions.filter((s) => s.completed);
  const focusTimeToday = completedToday.reduce((sum, s) => sum + s.duration, 0);
  const xpToday = completedToday.reduce((sum, s) => sum + s.xpEarned, 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-1">
        {FOCUS_DURATIONS.map((mins) => (
          <button
            key={mins}
            onClick={() => handleDurationChange(mins)}
            className={`pixel-btn !px-3 !py-1 text-[9px] ${duration === mins ? "bg-pact-purple text-white" : ""}`}
          >
            {mins}/5
          </button>
        ))}
        <button className="pixel-btn !px-3 !py-1 text-[9px]">Custom</button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="pixel-panel flex flex-col items-center gap-3">
          <h2 className="text-[10px]">{user?.username} (You)</h2>
          <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-pact-pinkDark bg-pact-pink text-2xl">
            {formatTime(secondsLeft)}
          </div>
          <p className="text-[9px]">Focus Time</p>

          <div className="grid w-full grid-cols-3 gap-2 text-center text-[8px]">
            <Stat label="Today's Sessions" value={completedToday.length} />
            <Stat label="Focus Time" value={`${focusTimeToday}m`} />
            <Stat label="XP Earned" value={xpToday} />
          </div>

          <div className="flex gap-2">
            <button onClick={handleStartPause} className="pixel-btn-primary !px-4 !py-2 text-[10px]">
              {isRunning ? "⏸ Pause" : "▶ Start"}
            </button>
            <button onClick={handleReset} className="pixel-btn !px-4 !py-2 text-[10px]">
              ⟲
            </button>
          </div>
        </div>

        <div className="pixel-panel flex flex-col items-center gap-3 opacity-80">
          <h2 className="text-[10px]">Partner</h2>
          <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-pact-blueDark bg-pact-blue text-2xl">
            {formatTime(partnerSecondsLeft ?? (partnerDuration ? partnerDuration * 60 : 25 * 60))}
          </div>
          <p className="text-[9px]">Focus Time</p>
          <p className="text-[8px] text-pact-night/50">
            Live battle status syncs in real-time once your partner starts a session.
          </p>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ label, value }: { label: string; value: string | number }) => (
  <div className="rounded-pixel border-2 border-pact-night/20 p-1">
    <p className="text-[10px]">{value}</p>
    <p className="text-pact-night/50">{label}</p>
  </div>
);
