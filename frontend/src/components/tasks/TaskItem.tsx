import { useState } from "react";
import type { Todo } from "../../types/todo";
import {
  useArchiveTodo,
  useCompleteTodo,
  useDeleteTodo,
  useStarTodo,
} from "../../hooks/useTodos";
import EditTaskDialog from "./EditTaskDialog";

interface TaskItemProps {
  todo: Todo;
  archivedView?: boolean;
}

function formatDue(todo: Todo): string | null {
  if (!todo.dueDate) return null;
  const date = new Date(todo.dueDate);
  const dateLabel = Number.isNaN(date.getTime())
    ? String(todo.dueDate).slice(0, 10)
    : date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
  return todo.dueTime ? `${dateLabel} · ${todo.dueTime}` : dateLabel;
}

export default function TaskItem({ todo, archivedView }: TaskItemProps) {
  const [editOpen, setEditOpen] = useState(false);
  const completeTodo = useCompleteTodo();
  const starTodo = useStarTodo();
  const archiveTodo = useArchiveTodo();
  const deleteTodo = useDeleteTodo();
  const due = formatDue(todo);

  return (
    <li className="group flex items-start gap-3 py-4 transition hover:bg-surface/60 sm:gap-4">
      <input
        id={`complete-${todo._id}`}
        type="checkbox"
        checked={todo.completed}
        onChange={(e) =>
          completeTodo.mutate({ id: todo._id, completed: e.target.checked })
        }
        className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-line accent-accent"
        aria-label={`Mark ${todo.title} complete`}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <label
            htmlFor={`complete-${todo._id}`}
            className={`cursor-pointer text-[15px] leading-snug ${
              todo.completed ? "text-muted line-through" : "text-ink"
            }`}
          >
            {todo.title}
          </label>

          <div className="flex shrink-0 items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
            <button
              type="button"
              className={`rounded-md p-1.5 text-sm transition hover:bg-line/60 ${
                todo.starred ? "text-star" : "text-muted"
              }`}
              aria-label={todo.starred ? "Unstar" : "Star"}
              onClick={() =>
                starTodo.mutate({ id: todo._id, starred: !todo.starred })
              }
            >
              {todo.starred ? "★" : "☆"}
            </button>
            {!archivedView && (
              <>
                <button
                  type="button"
                  className="rounded-md px-2 py-1 text-xs text-muted hover:bg-line/60 hover:text-ink"
                  onClick={() => setEditOpen(true)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="rounded-md px-2 py-1 text-xs text-muted hover:bg-line/60 hover:text-ink"
                  onClick={() =>
                    archiveTodo.mutate({ id: todo._id, archived: true })
                  }
                >
                  Archive
                </button>
              </>
            )}
            {archivedView && (
              <button
                type="button"
                className="rounded-md px-2 py-1 text-xs text-muted hover:bg-line/60 hover:text-ink"
                onClick={() =>
                  archiveTodo.mutate({ id: todo._id, archived: false })
                }
              >
                Restore
              </button>
            )}
            <button
              type="button"
              className="rounded-md px-2 py-1 text-xs text-danger/80 hover:bg-danger/10"
              onClick={() => {
                if (window.confirm("Delete this task permanently?")) {
                  deleteTodo.mutate(todo._id);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>

        {todo.description && (
          <p className="mt-1 text-sm text-muted line-clamp-2">{todo.description}</p>
        )}
        {due && <p className="mt-1.5 text-xs text-muted/80">{due}</p>}
      </div>

      <EditTaskDialog
        todo={todo}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />
    </li>
  );
}
