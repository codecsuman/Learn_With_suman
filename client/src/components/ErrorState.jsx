import { AlertTriangle, RefreshCw } from 'lucide-react';
import Button from './Button.jsx';
import { apiBaseUrl } from '../api/client.js';

/**
 * Inline failure state with a working Retry.
 * Shows the API URL when the network is the problem, so the fix is obvious.
 */
export default function ErrorState({ error, onRetry, title = 'Could not load this content' }) {
  const network = error?.code === 'ERR_NETWORK' || error?.code === 'TIMEOUT';

  return (
    <div
      role="alert"
      className="rounded-card border border-danger/30 bg-surface p-5 shadow-card sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 text-danger">
          <AlertTriangle size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-ink">{title}</h2>
          <p className="mt-1 text-sm text-muted">{error?.message ?? 'An unknown error occurred.'}</p>

          {network && (
            <p className="mt-2 text-xs text-muted">
              API base URL: <code className="rounded bg-surface-2 px-1 py-0.5">{apiBaseUrl}</code>. Start it with{' '}
              <code className="rounded bg-surface-2 px-1 py-0.5">npm --prefix server run dev</code>.
            </p>
          )}

          {error?.code && (
            <p className="mt-2 text-xs text-muted">
              Error code: <code className="rounded bg-surface-2 px-1 py-0.5">{error.code}</code>
              {error.status ? ` · HTTP ${error.status}` : ''}
            </p>
          )}

          {onRetry && (
            <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>
              <RefreshCw size={14} aria-hidden="true" />
              Retry
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
