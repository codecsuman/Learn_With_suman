/** Honest progress bar: percentages come from real counts, never a placeholder. */
export default function ProgressBar({ done = 0, total = 0, percent = 0, label, compact = false }) {
  const safePercent = total > 0 ? Math.max(0, Math.min(100, Math.round(percent))) : 0;

  return (
    <div className={`workspace-progress-bar ${compact ? 'space-y-1' : 'space-y-1.5'}`}>
      {label && (
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-muted">{label}</span>
          <span className="tabular-nums text-muted">
            {done}/{total}
            {total > 0 && <span className="ml-1 text-muted">{safePercent}%</span>}
          </span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-label={label ?? 'Study progress'}
        className={`overflow-hidden rounded-full bg-surface-2 ${compact ? 'h-1.5' : 'h-2'}`}
      >
        <div
          className="workspace-progress-fill h-full rounded-full bg-accent transition-[width] duration-300"
          style={{ width: `${safePercent}%` }}
        />
      </div>
      {!label && (
        <p className="text-right text-xs tabular-nums text-muted">
          {done}/{total} · {safePercent}%
        </p>
      )}
    </div>
  );
}
