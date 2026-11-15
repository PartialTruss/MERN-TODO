import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../hooks/useTheme";

const links = [
  { to: "/home", label: "Tasks" },
  { to: "/statistics", label: "Statistics" },
  { to: "/settings", label: "Settings" },
];

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-8 pb-6">
        <p className="font-display text-2xl text-ink">Clarity</p>
        <p className="mt-1 text-sm text-muted">Focus on what matters</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:bg-line/50 hover:text-ink"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-3 border-t border-line px-5 py-5">
        <p className="truncate text-sm text-muted">{user?.username}</p>
        <div className="flex items-center gap-2">
          <button type="button" className="btn-ghost flex-1 text-xs" onClick={toggle}>
            {isDark ? "Light" : "Dark"}
          </button>
          <button type="button" className="btn-ghost flex-1 text-xs" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AppShell() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Mobile nav via native details/summary — no JS state */}
      <details className="group border-b border-line bg-surface lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4">
          <span className="font-display text-xl">Clarity</span>
          <span className="text-sm text-muted group-open:hidden">Menu</span>
          <span className="hidden text-sm text-muted group-open:inline">Close</span>
        </summary>
        <div className="border-t border-line pb-2">
          <SidebarNav onNavigate={() => {
            const el = document.querySelector("details.group");
            if (el instanceof HTMLDetailsElement) el.open = false;
          }} />
        </div>
      </details>

      <div className="mx-auto flex min-h-screen max-w-6xl">
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 border-r border-line bg-surface lg:block">
          <SidebarNav />
        </aside>

        <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl animate-fade-up">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
