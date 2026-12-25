import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import { messageFor } from '../utilities/apiMessages.js';

/**
 * Private progress checkbox used beside modules and topics in course lists.
 * It is a native checkbox so keyboard and screen-reader behaviour stays
 * standard. The surrounding label is a generous click/tap target, and the
 * checked state is shown optimistically while `onToggle(next)` persists it.
 * `onToggle` must reject on failure so the checkbox can roll back.
 */
export default function StudyDoneCheckbox({
  checked = false,
  indeterminate = false,
  onToggle,
  label,
  disabled = false,
  disabledReason = 'Study progress is not ready yet.',
  className = '',
}) {
  const inputRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [optimistic, setOptimistic] = useState(null);
  const [error, setError] = useState(null);

  const displayChecked = optimistic ?? checked;
  const displayIndeterminate = optimistic === null && Boolean(indeterminate && !checked);

  // Clear the optimistic value as soon as the shared progress catches up.
  useEffect(() => {
    if (optimistic !== null && checked === optimistic) setOptimistic(null);
  }, [checked, optimistic]);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = displayIndeterminate;
  }, [displayIndeterminate]);

  // Signing out must drop any pending visual state immediately.
  useEffect(() => {
    if (!disabled) return;
    setSaving(false);
    setOptimistic(null);
    setError(null);
  }, [disabled]);

  const handleChange = async (event) => {
    if (disabled || saving) return;
    const next = event.target.checked;
    event.stopPropagation();
    setOptimistic(next);
    setSaving(true);
    setError(null);
    try {
      await onToggle(next);
    } catch (requestError) {
      setOptimistic(null);
      setError(requestError);
    } finally {
      setSaving(false);
    }
  };

  const title = disabled
    ? disabledReason
    : error
      ? `Could not save progress: ${messageFor(error)}`
      : saving
        ? 'Saving progress…'
        : label;
  const ariaLabel = disabled ? `${label}. ${disabledReason}` : label;
  const inputClass = [
    'h-5 w-5 shrink-0 rounded border-control accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
    disabled ? 'cursor-not-allowed opacity-50' : saving ? 'cursor-progress' : 'cursor-pointer',
  ].join(' ');
  const wrapperState = disabled
    ? 'cursor-not-allowed opacity-60'
    : saving
      ? 'cursor-progress'
      : 'cursor-pointer hover:bg-surface-2 active:bg-surface-2';

  return (
    <label
      className={`study-check relative inline-flex shrink-0 items-center justify-center rounded-lg transition-colors focus-within:ring-2 focus-within:ring-accent/40 ${wrapperState} ${className}`}
      title={title}
      onClick={(event) => event.stopPropagation()}
    >
      <input
        ref={inputRef}
        type="checkbox"
        checked={displayChecked}
        onChange={handleChange}
        disabled={disabled || saving}
        aria-label={ariaLabel}
        aria-invalid={error ? 'true' : undefined}
        aria-busy={saving || undefined}
        className={inputClass}
      />
      {saving && (
        <Loader2
          size={12}
          className="pointer-events-none absolute bottom-1 right-1 animate-spin text-accent"
          aria-hidden="true"
        />
      )}
      {error && (
        <span
          role="alert"
          title={messageFor(error)}
          className="pointer-events-none absolute right-0.5 top-0.5 inline-flex text-danger"
        >
          <AlertCircle size={13} aria-hidden="true" />
          <span className="sr-only">{messageFor(error)}</span>
        </span>
      )}
    </label>
  );
}
