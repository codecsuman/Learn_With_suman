import { ArrowDown, ArrowUp, Eye, EyeOff, Loader2, Pencil, Trash2 } from 'lucide-react';

function IconAction({ label, title = label, onClick, disabled = false, tone = 'default', children }) {
  const button = (
    <button
      type="button"
      aria-label={label}
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={[
        'grid h-8 w-8 place-items-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-30',
        tone === 'danger'
          ? 'text-muted hover:bg-danger/10 hover:text-danger'
          : tone === 'publish'
            ? 'text-accent hover:bg-accent/10'
            : 'text-muted hover:bg-surface-2 hover:text-ink',
      ].join(' ')}
    >
      {children}
    </button>
  );

  // A disabled button does not consistently show its own tooltip, so wrap it
  // when a separate explanation is supplied.
  if (disabled && title !== label) {
    return (
      <span className="inline-flex" title={title}>
        {button}
      </span>
    );
  }
  return button;
}

/** Reorder / publish / edit / delete controls shared by the three admin lists. */
export function RowControls({
  name,
  onUp,
  onDown,
  upDisabled = false,
  downDisabled = false,
  published = false,
  onTogglePublish,
  onEdit,
  onDelete,
  deleteDisabled = false,
  deleteDisabledReason = '',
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
      {onTogglePublish && (
        <IconAction
          label={published ? `Unpublish ${name}` : `Publish ${name}`}
          title={published ? `Unpublish ${name}` : `Publish ${name}`}
          onClick={onTogglePublish}
          disabled={busy}
          tone={published ? 'default' : 'publish'}
        >
          {published ? (
            <EyeOff size={15} aria-hidden="true" />
          ) : (
            <Eye size={15} aria-hidden="true" />
          )}
        </IconAction>
      )}
      {onEdit && (
        <IconAction label={`Edit ${name}`} onClick={onEdit} disabled={busy}>
          <Pencil size={15} aria-hidden="true" />
        </IconAction>
      )}
      {onDelete && (
        <IconAction
          label={`Delete ${name}`}
          title={deleteDisabled && deleteDisabledReason ? deleteDisabledReason : `Delete ${name}`}
          onClick={onDelete}
          disabled={busy || deleteDisabled}
          tone="danger"
        >
          <Trash2 size={15} aria-hidden="true" />
        </IconAction>
      )}
    </div>
  );
}
