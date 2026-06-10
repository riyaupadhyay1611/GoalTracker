import { AnimatePresence, motion } from "framer-motion";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useUIStore } from "@/store/uiStore";
import { mailboxService } from "@/services/mailboxService";
import { useSocketEvent } from "@/hooks/useSocket";
import { LoveLetter } from "@/types";

export const MailboxDrawer = () => {
  const isOpen = useUIStore((s) => s.isMailboxOpen);
  const setOpen = useUIStore((s) => s.setMailboxOpen);
  const queryClient = useQueryClient();

  const { data: letters = [] } = useQuery({
    queryKey: ["mailbox", "inbox"],
    queryFn: mailboxService.getInbox,
  });

  useSocketEvent<LoveLetter>("mailbox:newLetter", () => {
    queryClient.invalidateQueries({ queryKey: ["mailbox", "inbox"] });
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-30 bg-pact-night/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-40 h-full w-full max-w-sm border-l-2 border-pact-night bg-pact-cream p-4 shadow-pixel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm">💌 Love Mailbox</h2>
              <button onClick={() => setOpen(false)} className="pixel-btn !px-2 !py-1 text-[10px]">
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: "calc(100vh - 100px)" }}>
              {letters.length === 0 && (
                <p className="text-[10px] text-pact-night/60">No letters yet. Send one from the Mailbox page!</p>
              )}
              {letters.map((letter) => (
                <div key={letter._id} className="pixel-panel !shadow-pixel-sm">
                  <p className="mb-2 text-[10px] leading-relaxed">{letter.message}</p>
                  {letter.stickers.length > 0 && (
                    <div className="mb-2 flex gap-1 text-sm">
                      {letter.stickers.map((s, i) => (
                        <span key={i}>{s}</span>
                      ))}
                    </div>
                  )}
                  <p className="text-[8px] text-pact-night/50">
                    {new Date(letter.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
