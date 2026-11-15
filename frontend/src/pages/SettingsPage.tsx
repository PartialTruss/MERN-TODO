import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../hooks/useTheme";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <header className="mb-10">
        <h1 className="font-display text-3xl text-ink sm:text-4xl">Settings</h1>
        <p className="mt-2 text-sm text-muted">Account and appearance.</p>
      </header>

      <section className="space-y-8">
        <div className="border-b border-line pb-8">
          <h2 className="font-display text-xl">Profile</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Username</dt>
              <dd className="text-ink">{user?.username}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Email</dt>
              <dd className="truncate text-ink">{user?.email}</dd>
            </div>
          </dl>
        </div>

        <div className="border-b border-line pb-8">
          <h2 className="font-display text-xl">Appearance</h2>
          <div className="mt-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-ink">Theme</p>
              <p className="text-xs text-muted">
                Currently {isDark ? "dark" : "light"}
              </p>
            </div>
            {/* Pure HTML checkbox + peer for visual switch; JS only persists preference */}
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={isDark}
                onChange={toggle}
                aria-label="Toggle dark mode"
              />
              <span className="h-6 w-11 rounded-full bg-line transition peer-checked:bg-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent" />
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-surface shadow transition peer-checked:translate-x-5" />
            </label>
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl">Session</h2>
          <button type="button" className="btn-danger mt-4" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </section>
    </div>
  );
}
