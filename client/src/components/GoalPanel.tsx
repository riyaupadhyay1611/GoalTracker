import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { goalService } from "@/services/goalService";
import { useSocketEvent } from "@/hooks/useSocket";
import { Goal } from "@/types";

interface GoalPanelProps {
  title: string;
  /** When false, the panel is read-only (used for the partner's column). */
  editable: boolean;
  queryKey: string[];
  fetchGoals: () => Promise<Goal[]>;
}

export const GoalPanel = ({ title, editable, queryKey, fetchGoals }: GoalPanelProps) => {
  const queryClient = useQueryClient();
  const [newTitle, setNewTitle] = useState("");

  const { data: goals = [], isLoading } = useQuery({ queryKey, queryFn: fetchGoals });

  const invalidate = () => queryClient.invalidateQueries({ queryKey });

  useSocketEvent("goal:created", invalidate);
  useSocketEvent("goal:updated", invalidate);
  useSocketEvent("goal:deleted", invalidate);

  const createMutation = useMutation({
    mutationFn: (title: string) => goalService.create(title),
    onSuccess: invalidate,
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      goalService.update(id, { completed }),
    onSuccess: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => goalService.remove(id),
    onSuccess: invalidate,
  });

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createMutation.mutate(newTitle.trim());
    setNewTitle("");
  };

  const completedCount = goals.filter((g) => g.completed).length;
  const progress = goals.length ? Math.round((completedCount / goals.length) * 100) : 0;

  return (
    <div className="pixel-panel flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-[11px]">{title}</h2>
        {editable && (
          <form onSubmit={handleAdd} className="flex gap-1">
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="New goal..."
              className="pixel-input !py-1 !text-[9px]"
            />
            <button type="submit" className="pixel-btn-primary !px-2 !py-1 text-[9px]">
              + Add
            </button>
          </form>
        )}
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto">
        {isLoading && <p className="text-[9px] text-pact-night/50">Loading...</p>}
        {!isLoading && goals.length === 0 && (
          <p className="text-[9px] text-pact-night/50">No goals yet.</p>
        )}
        {goals.map((goal) => (
          <div
            key={goal._id}
            className="flex items-center justify-between gap-2 rounded-pixel border-2 border-pact-night/20 px-2 py-1"
          >
            <label className="flex flex-1 items-center gap-2 text-[9px]">
              <input
                type="checkbox"
                checked={goal.completed}
                disabled={!editable}
                onChange={(e) =>
                  editable && toggleMutation.mutate({ id: goal._id, completed: e.target.checked })
                }
              />
              <span className={goal.completed ? "line-through text-pact-night/50" : ""}>
                {goal.title}
              </span>
            </label>
            {editable && (
              <button
                onClick={() => deleteMutation.mutate(goal._id)}
                className="text-[9px] text-pact-night/40 hover:text-red-500"
                title="Delete"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-[9px]">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};
