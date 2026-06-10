import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useUIStore, MailboxTab } from "@/store/uiStore";
import { mailboxService } from "@/services/mailboxService";
import { memoryCardService } from "@/services/memoryCardService";
import { useAuth } from "@/hooks/useAuth";

const STICKERS = ["❤️", "⭐", "🌸", "🍓", "🐱", "🐶", "✨", "🎀"];

const TABS: { value: MailboxTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "memories", label: "Memories" },
  { value: "letters", label: "Letters" },
  { value: "drawings", label: "Drawings" },
  { value: "milestones", label: "Milestones" },
];

export const MailboxPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const tab = useUIStore((s) => s.mailboxTab);
  const setTab = useUIStore((s) => s.setMailboxTab);

  const [message, setMessage] = useState("");
  const [selectedStickers, setSelectedStickers] = useState<string[]>([]);

  const { data: inbox = [] } = useQuery({ queryKey: ["mailbox", "inbox"], queryFn: mailboxService.getInbox });
  const { data: cards = [] } = useQuery({ queryKey: ["memory-cards"], queryFn: () => memoryCardService.getAll() });

  const sendMutation = useMutation({
    mutationFn: () => mailboxService.send({ message, stickers: selectedStickers }),
    onSuccess: () => {
      setMessage("");
      setSelectedStickers([]);
      queryClient.invalidateQueries({ queryKey: ["mailbox"] });
    },
  });

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    sendMutation.mutate();
  };

  const toggleSticker = (s: string) => {
    setSelectedStickers((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="pixel-panel">
        <h2 className="mb-2 text-[11px]">💌 Love Mailbox</h2>
        <form onSubmit={handleSend} className="flex flex-col gap-2">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a sweet note..."
            className="pixel-input min-h-[100px] !text-[9px]"
          />
          <div className="flex flex-wrap gap-1">
            {STICKERS.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => toggleSticker(s)}
                className={`rounded-pixel border-2 px-1 text-sm ${
                  selectedStickers.includes(s) ? "border-pact-purple bg-pact-pink" : "border-transparent"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button type="submit" className="pixel-btn-primary self-end !px-3 !py-1 text-[9px]">
            Send Letter
          </button>
        </form>
      </div>

      <div className="pixel-panel lg:col-span-2">
        <div className="mb-2 flex flex-wrap gap-1">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={`pixel-btn !px-2 !py-1 text-[9px] ${tab === t.value ? "bg-pact-purple text-white" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <h3 className="mb-2 text-[10px]">Memory Timeline</h3>
        <div className="flex flex-col gap-2 overflow-y-auto" style={{ maxHeight: 400 }}>
          {(tab === "all" || tab === "letters") &&
            inbox.map((letter) => (
              <div key={letter._id} className="rounded-pixel border-2 border-pact-night/20 p-2">
                <p className="mb-1 text-[9px]">
                  💌 {typeof letter.senderId === "object" ? letter.senderId.username : "Partner"}: {letter.message}
                </p>
                <p className="text-[8px] text-pact-night/40">{new Date(letter.createdAt).toLocaleString()}</p>
              </div>
            ))}

          {(tab === "all" || tab === "memories") &&
            cards.map((card) => {
              const isWinnerMe = card.winner?._id === user?.id;
              return (
                <div key={card._id} className="flex items-center justify-between rounded-pixel border-2 border-pact-night/20 p-2">
                  <div>
                    <p className="text-[9px]">🏆 {new Date(card.date).toLocaleDateString()}</p>
                    <p className="text-[8px] text-pact-night/50">
                      {card.userAData.goalsCompleted} goals • {card.userAData.pomodoros} pomodoros
                    </p>
                  </div>
                  {card.winner && (
                    <p className="text-[9px]">{isWinnerMe ? "You won!" : `${card.winner.username} won`}</p>
                  )}
                </div>
              );
            })}

          {tab === "drawings" && (
            <p className="text-[9px] text-pact-night/50">Daily doodles appear in the Daily Goals page.</p>
          )}

          {tab === "milestones" && (
            <p className="text-[9px] text-pact-night/50">Milestones will show streak and level-up history.</p>
          )}
        </div>
      </div>
    </div>
  );
};
