interface EmptyStateProps {
  archived?: boolean;
  onCreate?: () => void;
}

export default function EmptyState({ archived, onCreate }: EmptyStateProps) {
  return (
    <div className="mt-16 text-center animate-fade-in">
      <div className="mx-auto mb-6 h-px w-16 bg-line" />
      <h2 className="font-display text-2xl text-ink">
        {archived ? "Nothing archived" : "No tasks yet"}
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
        {archived
          ? "Archived tasks will appear here when you set them aside."
          : "Add your first task and keep this space intentional."}
      </p>
      {!archived && onCreate && (
        <button type="button" className="btn-primary mt-6" onClick={onCreate}>
          Add a task
        </button>
      )}
    </div>
  );
}
