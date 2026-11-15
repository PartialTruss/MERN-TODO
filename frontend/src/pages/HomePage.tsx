import { useMemo, useState } from "react";
import CreateTaskDialog from "../components/tasks/CreateTaskDialog";
import EmptyState from "../components/tasks/EmptyState";
import TaskFilters, { type TaskFilter } from "../components/tasks/TaskFilters";
import TaskList from "../components/tasks/TaskList";
import { useTodos } from "../hooks/useTodos";
import type { TodoStatus } from "../types/todo";

export default function HomePage() {
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [showArchived, setShowArchived] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const status: TodoStatus = showArchived ? "archived" : "active";
  const { data: todos = [], isLoading, isError } = useTodos(status);

  const filtered = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      case "starred":
        return todos.filter((t) => t.starred);
      default:
        return todos;
    }
  }, [todos, filter]);

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">
            {showArchived ? "Archive" : "Tasks"}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {showArchived
              ? "Things you’ve set aside."
              : "A calm list for what needs doing."}
          </p>
        </div>
        {!showArchived && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => setCreateOpen(true)}
          >
            New task
          </button>
        )}
      </header>

      <TaskFilters
        filter={filter}
        onFilterChange={setFilter}
        showArchived={showArchived}
        onToggleArchive={() => {
          setShowArchived((v) => !v);
          setFilter("all");
        }}
      />

      {isLoading && (
        <div className="mt-10 space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-14 animate-pulse rounded-xl bg-line/60"
            />
          ))}
        </div>
      )}

      {isError && (
        <p className="mt-10 text-sm text-danger">
          Couldn’t load tasks. Check your connection and try again.
        </p>
      )}

      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState archived={showArchived} onCreate={() => setCreateOpen(true)} />
      )}

      {!isLoading && filtered.length > 0 && (
        <TaskList todos={filtered} archivedView={showArchived} />
      )}

      <CreateTaskDialog open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
}
