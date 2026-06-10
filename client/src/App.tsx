import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { MainLayout } from "@/layouts/MainLayout";
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { DailyGoalsPage } from "@/pages/DailyGoalsPage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { PomodoroPage } from "@/pages/PomodoroPage";
import { MailboxPage } from "@/pages/MailboxPage";
import { QuestsPage } from "@/pages/QuestsPage";
import { ShopPage } from "@/pages/ShopPage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DailyGoalsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/pomodoro" element={<PomodoroPage />} />
          <Route path="/mailbox" element={<MailboxPage />} />
          <Route path="/quests" element={<QuestsPage />} />
          <Route path="/shop" element={<ShopPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
