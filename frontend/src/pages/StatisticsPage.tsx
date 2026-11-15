import { useMemo } from "react";
import { useTodos } from "../hooks/useTodos";

export default function StatisticsPage() {
  const { data: todos = [], isLoading } = useTodos("all");

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const starred = todos.filter((t) => t.starred).length;
    const archived = todos.filter((t) => t.archived).length;
    const open = todos.filter((t) => !t.completed && !t.archived).length;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, starred, archived, open, completionRate };
  }, [todos]);

  const bars = [
    { label: "Open", value: stats.open, max: Math.max(stats.total, 1) },
    { label: "Done", value: stats.completed, max: Math.max(stats.total, 1) },
    { label: "Starred", value: stats.starred, max: Math.max(stats.total, 1) },
    { label: "Archived", value: stats.archived, max: Math.max(stats.total, 1) },
  ];

  return (
    <div>
      <header className="mb-10">
        <h1 className="font-display text-3xl text-ink sm:text-4xl">Statistics</h1>
        <p className="mt-2 text-sm text-muted">A quiet snapshot of your progress.</p>
      </header>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-line/60" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Total" value={stats.total} />
            <StatCard label="Completion" value={`${stats.completionRate}%`} />
            <StatCard label="Open now" value={stats.open} />
          </div>

          <section className="mt-12">
            <h2 className="mb-6 font-display text-xl">Breakdown</h2>
            <div className="space-y-5">
              {bars.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-muted">{bar.label}</span>
                    <span className="tabular-nums text-ink">{bar.value}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-500"
                      style={{
                        width: `${Math.round((bar.value / bar.max) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-5">
      <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-2 font-display text-3xl tabular-nums text-ink">{value}</p>
    </div>
  );
}
