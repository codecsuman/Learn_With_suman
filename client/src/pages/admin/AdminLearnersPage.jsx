import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  ListChecks,
  Loader2,
  RefreshCw,
  RotateCcw,
  Users,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { SkeletonLine } from '../../components/LoadingState.jsx';
import { listGuestProgress, resetGuestProgress } from '../../api/admin.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { useStudy } from '../../context/StudyContext.jsx';
import { formatDate, plural } from '../../utilities/format.js';
import { messageFor } from '../../utilities/apiMessages.js';

function courseHref(entry) {
  return String(entry.id).startsWith('file:')
    ? `/courses/${encodeURIComponent(entry.id)}`
    : `/skills/${entry.id}`;
}

function OwnerProgress() {
  const { progress, loading, error } = useStudy();

  if (loading && !progress) {
    return (
      <section
        aria-label="Your owner progress"
        className="rounded-card border border-line bg-surface p-4 shadow-card"
      >
        <SkeletonLine className="w-1/3" />
        <SkeletonLine className="mt-4 w-full" />
        <SkeletonLine className="mt-3 w-4/5" />
      </section>
    );
  }

  if (error && !progress) {
    return (
      <section
        aria-label="Your owner progress"
        className="rounded-card border border-danger/30 bg-surface p-4 shadow-card"
      >
        <h2 className="text-sm font-semibold text-ink">Your owner progress</h2>
        <p role="alert" className="mt-2 text-sm text-danger">
          Could not load your progress: {messageFor(error)}
        </p>
      </section>
    );
  }

  if (!progress) return null;

  const questionOverall = progress.overall ?? { done: 0, total: 0, percent: 0 };
  const articleOverall = progress.contentOverall ?? { done: 0, total: 0, percent: 0 };
  const courses = [...(progress.skills ?? []), ...(progress.courses ?? [])].filter(
    (entry) => entry.total > 0,
  );

  return (
    <section
      aria-label="Your owner progress"
      className="rounded-card border border-line bg-surface p-4 shadow-card sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <CheckCircle2 size={16} aria-hidden="true" className="text-accent" />
            Your owner progress
          </h2>
          <p className="mt-1 text-xs text-muted">
            Your own checkboxes are tracked separately from every guest browser.
          </p>
        </div>
        <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-xs text-muted">
          Owner account
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-line bg-bg px-4 py-3">
          <ProgressBar
            done={questionOverall.done}
            total={questionOverall.total}
            percent={questionOverall.percent}
            label="Database questions"
          />
        </div>
        <div className="rounded-lg border border-line bg-bg px-4 py-3">
          <ProgressBar
            done={articleOverall.done}
            total={articleOverall.total}
            percent={articleOverall.percent}
            label="Learning articles"
          />
        </div>
      </div>

      {courses.length > 0 && (
        <div className="mt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">
            Across all courses
          </h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {courses.map((entry) => (
              <li key={`${entry.id}-${entry.title}`}>
                <Link
                  to={courseHref(entry)}
                  className="block rounded-lg border border-line bg-bg px-3 py-2.5 transition hover:border-accent/50 hover:bg-surface-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium text-ink">{entry.title}</span>
                    <span className="shrink-0 text-xs tabular-nums text-muted">
                      {entry.done}/{entry.total} · {entry.percent}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${entry.percent}%` }}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function GuestCard({ guest, confirming, resetting, onAskReset, onCancelReset, onConfirmReset }) {
  return (
    <article
      data-guest-id={guest.id}
      className="rounded-card border border-line bg-surface shadow-card"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-4 py-3">
        <div className="min-w-0">
          <h2 className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
            <span className="inline-flex items-center gap-1.5">
              <Users size={15} aria-hidden="true" className="text-accent" />
              Guest browser
            </span>
            <code className="break-all rounded bg-bg px-1.5 py-0.5 text-xs font-normal text-muted">
              {guest.id}
            </code>
          </h2>
          <p className="mt-1 text-xs text-muted">
            {plural(guest.doneCount, 'checklist item')} marked done
            {guest.lastActivityAt ? ` · last active ${formatDate(guest.lastActivityAt)}` : ''}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {confirming ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={onCancelReset}
                disabled={resetting}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={onConfirmReset}
                disabled={resetting}
                aria-label={`Confirm reset progress for ${guest.id}`}
              >
                {resetting ? (
                  <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                ) : (
                  <RotateCcw size={14} aria-hidden="true" />
                )}
                {resetting ? 'Resetting…' : 'Confirm reset'}
              </Button>
            </>
          ) : (
            <Button
              variant="danger-outline"
              size="sm"
              onClick={onAskReset}
              aria-label={`Reset progress for ${guest.id}`}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset progress
            </Button>
          )}
        </div>
      </div>

      {confirming && (
        <p className="border-b border-danger/20 bg-danger/5 px-4 py-2 text-xs text-danger">
          Reset {plural(guest.doneCount, 'checklist item')} for this guest? Their checkboxes
          will become unchecked on their next visit. This cannot be undone.
        </p>
      )}

      <ul className="admin-list">
        {guest.items.map((item) => {
          const Icon = item.kind === 'file' ? FileText : ListChecks;
          const content = (
            <>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-muted">
                <Icon size={15} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-ink">{item.title}</span>
                <span className="mt-0.5 block text-xs text-muted">
                  {item.kind === 'file' ? 'Learning article' : 'Database question'}
                  {item.updatedAt ? ` · marked done ${formatDate(item.updatedAt)}` : ''}
                </span>
              </span>
            </>
          );

          return (
            <li key={`${item.kind}-${item.id}`}>
              {item.href ? (
                <Link
                  to={item.href}
                  className="flex items-center gap-3 px-4 py-3 transition hover:bg-surface-2"
                >
                  {content}
                </Link>
              ) : (
                <div className="flex items-center gap-3 px-4 py-3">{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export default function AdminLearnersPage() {
  const { data, error, loading, reload } = useApiResource(
    (signal) => listGuestProgress(signal),
    [],
  );
  const [confirmId, setConfirmId] = useState(null);
  const [resettingId, setResettingId] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [notice, setNotice] = useState('');

  const guests = data?.guests ?? [];

  async function handleReset(guestId) {
    setResettingId(guestId);
    setActionError(null);
    setNotice('');
    try {
      const result = await resetGuestProgress(guestId);
      setConfirmId(null);
      setNotice(
        `Reset ${plural(result.deleted, 'checklist item')} for guest ${guestId}.`,
      );
      reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setResettingId(null);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Progress"
        title="Learner progress"
        description="Track your own progress across every course and review or reset checkbox progress saved by anonymous guest browsers."
        actions={
          <Button variant="secondary" size="sm" onClick={reload} disabled={loading}>
            <RefreshCw
              size={14}
              aria-hidden="true"
              className={loading ? 'animate-spin' : undefined}
            />
            Refresh
          </Button>
        }
      />

      <OwnerProgress />

      <section aria-label="Guest browsers" className="mt-6">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-ink">Guest progress</h2>
            <p className="mt-1 text-sm text-muted">
              Signed-out visitors can tick checkboxes without an account. Their progress is
              saved to MongoDB under an anonymous browser id and appears here.
            </p>
          </div>
          {data && (
            <span className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
              {plural(data.total, 'guest browser')}
            </span>
          )}
        </div>

        {actionError && (
          <p
            role="alert"
            className="mb-3 rounded-lg border border-danger/30 bg-danger/5 px-3 py-2 text-sm text-danger"
          >
            Could not reset guest progress: {messageFor(actionError)}
          </p>
        )}
        {notice && (
          <p
            role="status"
            className="mb-3 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-muted"
          >
            {notice}
          </p>
        )}

        {error ? (
          <ErrorState
            error={error}
            onRetry={reload}
            title="Could not load guest progress"
          />
        ) : loading && !data ? (
          <div className="grid gap-4" aria-busy="true" aria-label="Loading guest progress">
            {[0, 1].map((item) => (
              <div key={item} className="rounded-card border border-line bg-surface p-4 shadow-card">
                <SkeletonLine className="w-1/2" />
                <SkeletonLine className="mt-4 w-full" />
                <SkeletonLine className="mt-2 w-3/4" />
              </div>
            ))}
          </div>
        ) : guests.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No guest progress yet"
            description="When a signed-out visitor ticks a checkbox, their anonymous browser and completed items will be listed here."
            hint="Guest progress is stored only after an item is marked done, and guests can uncheck items themselves on the course pages."
          />
        ) : (
          <div className="grid gap-4">
            {guests.map((guest) => (
              <GuestCard
                key={guest.id}
                guest={guest}
                confirming={confirmId === guest.id}
                resetting={resettingId === guest.id}
                onAskReset={() => {
                  setConfirmId(guest.id);
                  setActionError(null);
                  setNotice('');
                }}
                onCancelReset={() => setConfirmId(null)}
                onConfirmReset={() => handleReset(guest.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
