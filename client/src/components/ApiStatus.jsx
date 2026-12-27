import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { getHealth } from '../api/lms.js';

/**
 * Small live indicator: proves the browser is talking to the real API and the
 * real database, not to mock data.
 */
export default function ApiStatus({ compact = false }) {
  const pending = useRef(null);
  const [status, setStatus] = useState('checking');
  const [detail, setDetail] = useState('Checking the API…');

  const check = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setStatus('checking');
    setDetail('Checking the API…');
    try {
      const health = await getHealth(controller.signal);
      if (controller.signal.aborted) return;
      setStatus('ok');
      setDetail(`API connected · MongoDB "${health.db.name}" · v${health.version}`);
    } catch (error) {
      if (controller.signal.aborted) return;
      setStatus('down');
      setDetail(error?.message ?? 'The API is not reachable.');
    }
  }, []);

  useEffect(() => {
    check();
    const checkVisible = () => { if (!document.hidden) check(); };
    const timer = setInterval(checkVisible, 30000);
    document.addEventListener('visibilitychange', checkVisible);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', checkVisible); pending.current?.abort(); };
  }, [check]);

  const tone =
    status === 'ok' ? 'text-success' : status === 'down' ? 'text-danger' : 'text-muted';
  const Icon = status === 'ok' ? CheckCircle2 : status === 'down' ? AlertCircle : Loader2;
  const label =
    status === 'ok' ? 'API connected' : status === 'down' ? 'API offline' : 'Checking API…';

  return (
    <button
      type="button"
      onClick={check}
      title={detail}
      aria-label={compact ? `${label}. ${detail}. Click to re-check the API connection` : undefined}
      className={
        compact
          ? 'grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-surface-2'
          : 'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-muted transition hover:bg-surface-2'
      }
    >
      <Icon
        size={compact ? 16 : 14}
        aria-hidden="true"
        className={`${tone} ${status === 'checking' ? 'animate-spin' : ''}`}
      />
      {!compact && (
        <>
          <span className="min-w-0 flex-1 truncate">{label}</span>
          <span className="sr-only">Click to re-check the API connection</span>
        </>
      )}
    </button>
  );
}
