import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import Button from './Button.jsx';
/**
 * One confirmation dialog for every destructive admin action.
 * `requireText` forces the user to type the record title (used for questions).
 */
export default function ConfirmDialog({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Delete',
  requireText = null,
  busy = false,
  error = null,
  onConfirm,
  onCancel,
}) {
  const [typed, setTyped] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setTyped('');
      return undefined;
    }

    if (requireText) inputRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !busy) onCancel();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, requireText, busy, onCancel]);

  if (!open) return null;

  const matches = !requireText || typed.trim() === requireText.trim();

  return (
    <div className="fixed inset-0 z-50 grid place-items-center px-4">
      <button
        type="button"
        aria-label="Cancel and close"
        className="absolute inset-0 cursor-default bg-slate-950/50"
        onClick={() => !busy && onCancel()}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="relative w-full max-w-md rounded-card border border-line bg-surface p-5 shadow-lift"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 text-danger">
            <AlertTriangle size={17} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 id="confirm-title" className="text-base font-semibold text-ink">
              {title}
            </h2>
            {message && <p className="mt-1 text-sm leading-relaxed text-muted">{message}</p>}
          </div>
        </div>

        {requireText && (
          <div className="mt-4">
            <label htmlFor="confirm-text" className="block text-xs font-medium text-ink">
              Type <span className="font-semibold">{requireText}</span> to confirm
            </label>
            <input
              id="confirm-text"
              ref={inputRef}
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              disabled={busy}
              autoComplete="off"
              className="mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-danger focus:outline-none disabled:opacity-60"
            />
          </div>
        )}

        {error && (
          <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {error}
          </p>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onCancel}
            disabled={busy}
            autoFocus={!requireText}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={onConfirm}
            disabled={busy || !matches}
          >
            {busy ? (
              <>
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                Deleting…
              </>
            ) : (
              confirmLabel
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
