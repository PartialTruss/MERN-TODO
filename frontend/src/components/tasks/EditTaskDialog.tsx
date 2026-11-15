import { FormEvent, useEffect, useRef, useState } from "react";
import type { Todo } from "../../types/todo";
import { useUpdateTodo } from "../../hooks/useTodos";

interface EditTaskDialogProps {
  todo: Todo;
  open: boolean;
  onClose: () => void;
}

function toDateInput(value?: string | null): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value).slice(0, 10);
  return d.toISOString().slice(0, 10);
}

export default function EditTaskDialog({
  todo,
  open,
  onClose,
}: EditTaskDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const updateTodo = useUpdateTodo();
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description ?? "");
  const [dueDate, setDueDate] = useState(toDateInput(todo.dueDate));
  const [dueTime, setDueTime] = useState(todo.dueTime ?? "");

  useEffect(() => {
    if (open) {
      setTitle(todo.title);
      setDescription(todo.description ?? "");
      setDueDate(toDateInput(todo.dueDate));
      setDueTime(todo.dueTime ?? "");
    }
  }, [open, todo]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await updateTodo.mutateAsync({
      id: todo._id,
      payload: {
        title: title.trim(),
        description: description.trim() || null,
        dueDate: dueDate || null,
        dueTime: dueTime || null,
      },
    });
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-surface p-0 text-ink shadow-soft backdrop:bg-ink/40"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <form onSubmit={onSubmit} className="p-6 sm:p-7">
        <h2 className="font-display text-2xl">Edit task</h2>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor={`edit-title-${todo._id}`} className="label">
              Title
            </label>
            <input
              id={`edit-title-${todo._id}`}
              className="field"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor={`edit-desc-${todo._id}`} className="label">
              Notes
            </label>
            <textarea
              id={`edit-desc-${todo._id}`}
              className="field min-h-[88px] resize-y"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`edit-date-${todo._id}`} className="label">
                Due date
              </label>
              <input
                id={`edit-date-${todo._id}`}
                type="date"
                className="field"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor={`edit-time-${todo._id}`} className="label">
                Time
              </label>
              <input
                id={`edit-time-${todo._id}`}
                type="time"
                className="field"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="mt-7 flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={updateTodo.isPending || !title.trim()}
          >
            {updateTodo.isPending ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
