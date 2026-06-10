import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { petService } from "@/services/petService";

const ACCESSORIES = [
  { id: "bow", label: "Bow", emoji: "🎀", cost: 50 },
  { id: "hat", label: "Pixel Hat", emoji: "🎩", cost: 80 },
  { id: "glasses", label: "Cool Glasses", emoji: "🕶️", cost: 60 },
  { id: "scarf", label: "Cozy Scarf", emoji: "🧣", cost: 70 },
];

export const ShopPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: pet } = useQuery({ queryKey: ["pets", "me"], queryFn: petService.getMine });

  const buyMutation = useMutation({
    mutationFn: (accessory: string) =>
      petService.update({ accessories: [...(pet?.accessories || []), accessory] }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["pets", "me"] }),
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="pixel-panel flex items-center justify-between">
        <h2 className="text-[11px]">🛍️ Pet Shop</h2>
        <p className="text-[10px]">🪙 {user?.coins ?? 0} coins</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ACCESSORIES.map((item) => {
          const owned = pet?.accessories?.includes(item.id);
          return (
            <div key={item.id} className="pixel-panel flex flex-col items-center gap-2 text-center">
              <span className="text-2xl">{item.emoji}</span>
              <p className="text-[9px]">{item.label}</p>
              <p className="text-[8px] text-pact-night/50">🪙 {item.cost}</p>
              <button
                disabled={owned || (user?.coins ?? 0) < item.cost}
                onClick={() => buyMutation.mutate(item.id)}
                className="pixel-btn-primary w-full !py-1 text-[9px] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {owned ? "Owned" : "Buy"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
