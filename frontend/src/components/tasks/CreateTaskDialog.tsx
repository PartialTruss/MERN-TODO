import { FormEvent, useEffect, useRef, useState } from "react";
import { useCreateTodo } from "../../hooks/useTodos";

interface CreateTaskDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function CreateTaskDialog({ open, onClose }: CreateTaskDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const createTodo = useCreateTodo();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const reset = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setDueTime("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await createTodo.mutateAsync({
      title: title.trim(),
      description: description.trim() || null,
      dueDate: dueDate || null,
      dueTime: dueTime || null,
    });
    handleClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-surface p-0 text-ink shadow-soft backdrop:bg-ink/40 open:animate-fade-in"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
    >
      <form onSubmit={onSubmit} className="p-6 sm:p-7">
        <h2 className="font-display text-2xl">New task</h2>
        <p className="mt-1 text-sm text-muted">Keep it clear and specific.</p>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="task-title" className="label">
              Title
            </label>
            <input
              id="task-title"
              className="field"
              required
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs doing?"
            />
          </div>
          <div>
            <label htmlFor="task-desc" className="label">
              Notes
            </label>
            <textarea
              id="task-desc"
              className="field min-h-[88px] resize-y"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="task-date" className="label">
                Due date
              </label>
              <input
                id="task-date"
                type="date"
                className="field"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="task-time" className="label">
                Time
              </label>
              <input
                id="task-time"
                type="time"
                className="field"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="mt-7 flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={handleClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={createTodo.isPending || !title.trim()}
          >
            {createTodo.isPending ? "Adding…" : "Add task"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
