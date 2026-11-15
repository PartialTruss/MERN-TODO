export type TaskFilter = "all" | "active" | "completed" | "starred";

interface TaskFiltersProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  showArchived: boolean;
  onToggleArchive: () => void;
}

const filters: { id: TaskFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Open" },
  { id: "completed", label: "Done" },
  { id: "starred", label: "Starred" },
];

export default function TaskFilters({
  filter,
  onFilterChange,
  showArchived,
  onToggleArchive,
}: TaskFiltersProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-1 rounded-lg border border-line bg-surface p-1">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onFilterChange(f.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              filter === f.id
                ? "bg-accent text-white dark:text-canvas"
                : "text-muted hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button type="button" className="btn-ghost text-xs" onClick={onToggleArchive}>
        {showArchived ? "Back to tasks" : "View archive"}
      </button>
    </div>
  );
}
