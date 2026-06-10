import { Outlet } from "react-router-dom";
import { NavBar } from "@/components/NavBar";
import { MailboxDrawer } from "@/components/MailboxDrawer";

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-pact-cream">
      <NavBar />
      <main className="mx-auto max-w-7xl p-4">
        <Outlet />
      </main>
      <MailboxDrawer />
    </div>
  );
};
