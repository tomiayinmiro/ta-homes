export default function EmptyState({
  message,
  actionLabel,
  onAction,
}: {
  message: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-20 text-center">
      <p className="text-ink/60">{message}</p>
      <button type="button" onClick={onAction} className="text-sm text-clay hover:underline">
        {actionLabel}
      </button>
    </div>
  );
}
