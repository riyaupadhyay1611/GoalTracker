import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { journalService } from "@/services/journalService";
import { useSocketEvent } from "@/hooks/useSocket";
import { Mood } from "@/types";

interface JournalPanelProps {
  title: string;
  editable: boolean;
  queryKey: string[];
  shared: boolean;
}

const MOODS: { value: Mood; emoji: string }[] = [
  { value: "happy", emoji: "😊" },
  { value: "excited", emoji: "🤩" },
  { value: "neutral", emoji: "😐" },
  { value: "tired", emoji: "😴" },
  { value: "sad", emoji: "😔" },
  { value: "grateful", emoji: "🥰" },
];

export const JournalPanel = ({ title, editable, queryKey, shared }: JournalPanelProps) => {
  const queryClient = useQueryClient();
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<Mood>("happy");
  const [isShared, setIsShared] = useState(shared);

  const { data: entries = [] } = useQuery({
    queryKey,
    queryFn: () => journalService.getAll(shared),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey });
  useSocketEvent("journal:created", invalidate);
  useSocketEvent("journal:updated", invalidate);

  const createMutation = useMutation({
    mutationFn: () => journalService.create({ content, mood, isShared }),
    onSuccess: () => {
      setContent("");
      invalidate();
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    createMutation.mutate();
  };

  const latest = entries[0];

  return (
    <div className="pixel-panel flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-[11px]">{title}</h2>
        {editable && (
          <select
            value={isShared ? "shared" : "private"}
            onChange={(e) => setIsShared(e.target.value === "shared")}
            className="pixel-input !py-1 !text-[9px]"
          >
            <option value="private">Private</option>
            <option value="shared">Shared</option>
          </select>
        )}
      </div>

      {editable ? (
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-2">
          <div className="flex gap-1">
            {MOODS.map((m) => (
              <button
                type="button"
                key={m.value}
                onClick={() => setMood(m.value)}
                className={`rounded-pixel border-2 px-1 text-sm ${
                  mood === m.value ? "border-pact-purple bg-pact-pink" : "border-transparent"
                }`}
              >
                {m.emoji}
              </button>
            ))}
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind today?"
            className="pixel-input min-h-[80px] flex-1 !text-[9px]"
          />
          <button type="submit" className="pixel-btn-primary self-end !px-3 !py-1 text-[9px]">
            Save
          </button>
        </form>
      ) : (
        <div className="flex-1 space-y-2 overflow-y-auto">
          {entries.length === 0 && (
            <p className="text-[9px] text-pact-night/50">No shared thoughts yet.</p>
          )}
          {entries.map((entry) => (
            <div key={entry._id} className="rounded-pixel border-2 border-pact-night/20 p-2 text-[9px]">
              <p className="mb-1">
                {MOODS.find((m) => m.value === entry.mood)?.emoji} {entry.content}
              </p>
              <p className="text-[8px] text-pact-night/40">
                {new Date(entry.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {editable && latest && (
        <p className="mt-2 text-[8px] text-pact-night/40">
          Auto-saved • {new Date(latest.createdAt).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
};
