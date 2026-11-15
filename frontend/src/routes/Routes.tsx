import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "../layout/AppShell";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import SettingsPage from "../pages/SettingsPage";
import SignupPage from "../pages/SignupPage";
import StatisticsPage from "../pages/StatisticsPage";
import ProtectedRoute from "./ProtectedRoute";

export default function RoutesConfig() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
