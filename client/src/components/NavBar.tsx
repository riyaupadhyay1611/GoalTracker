import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useUIStore } from "@/store/uiStore";

const NAV_ITEMS = [
  { to: "/", label: "Daily Goals", icon: "🏠" },
  { to: "/analytics", label: "Analytics", icon: "📊" },
  { to: "/pomodoro", label: "Pomodoro", icon: "🍅" },
  { to: "/mailbox", label: "Mailbox", icon: "✉️" },
  { to: "/quests", label: "Quests", icon: "🎯" },
  { to: "/shop", label: "Shop", icon: "🛍️" },
];

export const NavBar = () => {
  const { user, logout } = useAuth();
  const setMailboxOpen = useUIStore((s) => s.setMailboxOpen);

  return (
    <header className="sticky top-0 z-20 border-b-2 border-pact-night bg-pact-purple px-4 py-2 shadow-pixel-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <nav className="flex flex-wrap items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-1 rounded-pixel border-2 border-transparent px-2 py-1 text-[10px] text-white transition-colors hover:border-pact-night hover:bg-pact-pink hover:text-pact-night ${
                  isActive ? "border-pact-night bg-pact-pink text-pact-night" : ""
                }`
              }
            >
              <span>{item.icon}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMailboxOpen(true)}
            className="pixel-btn !bg-pact-gold text-[10px]"
            title="Open Love Mailbox"
          >
            💌
          </button>
          <div className="hidden items-center gap-1 rounded-pixel border-2 border-pact-night bg-pact-cream px-2 py-1 text-[10px] sm:flex">
            <span>🪙</span>
            <span>{user?.coins ?? 0}</span>
          </div>
          <div className="hidden items-center gap-1 rounded-pixel border-2 border-pact-night bg-pact-cream px-2 py-1 text-[10px] sm:flex">
            <span>{user?.username}</span>
            <span className="text-pact-purpleDark">Lv.{user?.level}</span>
          </div>
          <button onClick={logout} className="pixel-btn text-[10px]" title="Log out">
            ⏻
          </button>
        </div>
      </div>
    </header>
  );
};
