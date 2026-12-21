import { ArrowDown, ArrowUp, Loader2, Pencil, Trash2 } from 'lucide-react';

function IconAction({ label, onClick, disabled = false, tone = 'default', children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={[
        'grid h-8 w-8 place-items-center rounded-lg transition disabled:opacity-30',
        tone === 'danger'
          ? 'text-muted hover:bg-danger/10 hover:text-danger'
          : 'text-muted hover:bg-surface-2 hover:text-ink',
      ].join(' ')}
    >
      {children}
    </button>
  );
}

/** Reorder / edit / delete controls shared by the three admin lists. */
export function RowControls({
  name,
  onUp,
  onDown,
  upDisabled = false,
  downDisabled = false,
  onEdit,
  onDelete,
  busy = false,
}) {
  return (
    <div className="flex flex-wrap items-center gap-0.5">
      {busy && <Loader2 size={14} className="mr-1 animate-spin text-muted" aria-hidden="true" />}
      <IconAction label={`Move ${name} up`} onClick={onUp} disabled={upDisabled || busy}>
        <ArrowUp size={15} aria-hidden="true" />
      </IconAction>
      <IconAction label={`Move ${name} down`} onClick={onDown} disabled={downDisabled || busy}>
        <ArrowDown size={15} aria-hidden="true" />
      </IconAction>
      {onEdit && (
        <IconAction label={`Edit ${name}`} onClick={onEdit} disabled={busy}>
          <Pencil size={15} aria-hidden="true" />
        </IconAction>
      )}
      {onDelete && (
        <IconAction label={`Delete ${name}`} onClick={onDelete} disabled={busy} tone="danger">
          <Trash2 size={15} aria-hidden="true" />
        </IconAction>
      )}
    </div>
  );
}
