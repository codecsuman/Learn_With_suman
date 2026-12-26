import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  FileText,
  ListChecks,
  Loader2,
  NotebookPen,
  RefreshCw,
  RotateCcw,
  Star,
  User,
  UserPlus,
  Users,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { SkeletonLine } from '../../components/LoadingState.jsx';
import {
  getRegisteredUserStudy,
  listGuestProgress,
  listRegisteredUsers,
  resetGuestProgress,
} from '../../api/admin.js';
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

function revisionLabel(result) {
  if (result === 'got-it') return 'Got it';
  if (result === 'review') return 'Review again';
  return null;
}

function StudyRow({ icon: Icon, kindLabel, title, state }) {
  const revision = revisionLabel(state.revisionResult);
  return (
    <li className="px-4 py-3">
      <span className="flex min-w-0 items-center gap-2">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-muted">
          <Icon size={15} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-ink">{title}</span>
          <span className="mt-0.5 block text-xs text-muted">
            {kindLabel}
            {state.done ? ' · done' : ''}
            {state.favorite ? ' · starred' : ''}
            {revision ? ` · ${revision}` : ''}
            {state.updatedAt ? ` · updated ${formatDate(state.updatedAt)}` : ''}
          </span>
        </span>
      </span>
      {state.note && (
        <p className="mt-2 whitespace-pre-wrap rounded-lg border border-line bg-bg px-3 py-2 text-xs leading-relaxed text-ink">
          {state.note}
        </p>
      )}
    </li>
  );
}

function BoardRow({ board }) {
  const notes = board.notes ?? [];
  return (
    <li className="px-4 py-3">
      <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink">
        <NotebookPen size={14} aria-hidden="true" className="text-accent" />
        {board.kind === 'sticky' ? 'Sticky notes' : 'Side notes'}
        <code className="break-all rounded bg-bg px-1.5 py-0.5 text-xs font-normal text-muted">
          {board.topicId}
        </code>
      </span>
      {notes.length === 0 ? (
        <p className="mt-1.5 text-xs text-muted">No notes on this board.</p>
      ) : (
        <ul className="mt-2 space-y-1.5">
          {notes.map((note) => (
            <li key={note.id} className="rounded-lg border border-line bg-bg px-3 py-2 text-xs">
              {note.title && <span className="block font-medium text-ink">{note.title}</span>}
              <span className="mt-0.5 block whitespace-pre-wrap leading-relaxed text-muted">
                {note.text}
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** Everything one registered learner stored on the server, loaded on demand. */
function UserStudyDetail({ userId }) {
  const { data, error, loading, reload } = useApiResource(
    (signal) => getRegisteredUserStudy(userId, signal),
    [userId],
  );

  if (loading && !data) {
    return (
      <div className="space-y-3 px-4 py-4" aria-busy="true" aria-label="Loading learner study data">
        <SkeletonLine className="w-1/3" />
        <SkeletonLine className="w-full" />
        <SkeletonLine className="w-2/3" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-4">
        <p role="alert" className="text-sm text-danger">
          Could not load this learner’s data: {messageFor(error)}
        </p>
        <Button variant="secondary" size="sm" className="mt-2" onClick={reload}>
          Retry
        </Button>
      </div>
    );
  }

  const questions = data?.questions ?? [];
  const content = data?.content ?? [];
  const boards = data?.boards ?? [];
  const isEmpty = questions.length === 0 && content.length === 0 && boards.length === 0;

  return (
    <div className="px-1 pb-3">
      {isEmpty ? (
        <p className="px-3 py-3 text-sm text-muted">
          This learner has not stored any notes or progress yet.
        </p>
      ) : (
        <div className="space-y-4">
          {(questions.length > 0 || content.length > 0) && (
            <section aria-label="Saved study data">
              <h4 className="px-3 text-xs font-semibold uppercase tracking-wide text-muted">
                Checkboxes, notes and revision
              </h4>
              <ul className="mt-1">
                {questions.map((state) => (
                  <StudyRow
                    key={`q-${state.id}`}
                    icon={ListChecks}
                    kindLabel="Database question"
                    title={state.title}
                    state={state}
                  />
                ))}
                {content.map((state) => (
                  <StudyRow
                    key={`c-${state.id}`}
                    icon={FileText}
                    kindLabel={state.kind === 'article' ? 'Learning article' : 'Course content'}
                    title={state.title}
                    state={state}
                  />
                ))}
              </ul>
            </section>
          )}

          {boards.length > 0 && (
            <section aria-label="Saved note boards">
              <h4 className="px-3 text-xs font-semibold uppercase tracking-wide text-muted">
                Sticky and side notes
              </h4>
              <ul className="mt-1">
                {boards.map((board) => (
                  <BoardRow key={`${board.kind}-${board.topicId}`} board={board} />
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

/** Registered accounts: everything they chose to keep on the server. */
function RegisteredUsers() {
  const { data, error, loading, reload } = useApiResource(
    (signal) => listRegisteredUsers(signal),
    [],
  );
  const [openId, setOpenId] = useState(null);
  const users = data?.users ?? [];

  return (
    <section aria-label="Registered users" className="mt-6">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-ink">Registered users</h2>
          <p className="mt-1 text-sm text-muted">
            Accounts created from the Sign in page. Their notes, favorites and progress are
            stored on the server, so everything they saved is reviewable here.
          </p>
        </div>
        {data && (
          <span className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
            {plural(data.total, 'registered user')}
          </span>
        )}
      </div>

      {error ? (
        <ErrorState
          error={error}
          onRetry={reload}
          title="Could not load registered users"
        />
      ) : loading && !data ? (
        <div className="grid gap-4" aria-busy="true" aria-label="Loading registered users">
          {[0, 1].map((item) => (
            <div key={item} className="rounded-card border border-line bg-surface p-4 shadow-card">
              <SkeletonLine className="w-1/3" />
              <SkeletonLine className="mt-3 w-2/3" />
            </div>
          ))}
        </div>
      ) : users.length === 0 ? (
        <EmptyState
          icon={UserPlus}
          title="No registered users yet"
          description="Visitors can create an account from the Sign in page in the sidebar. Their notes and progress will then be listed here."
          hint="Anonymous visitors never send their notes to the server — only checkbox progress appears under Guest progress."
        />
      ) : (
        <ul className="grid gap-4">
          {users.map((user) => {
            const open = openId === user.id;
            return (
              <li key={user.id} className="rounded-card border border-line bg-surface shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <h3 className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                      <User size={15} aria-hidden="true" className="text-accent" />
                      <span className="truncate">{user.displayName || user.username}</span>
                      {user.displayName && (
                        <code className="break-all rounded bg-bg px-1.5 py-0.5 text-xs font-normal text-muted">
                          {user.username}
                        </code>
                      )}
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      Joined {formatDate(user.createdAt) || '—'}
                      {user.lastLoginAt ? ` · last sign-in ${formatDate(user.lastLoginAt)}` : ' · never signed in'}
                      {user.lastActivityAt ? ` · last activity ${formatDate(user.lastActivityAt)}` : ''}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] text-muted">
                        {plural(user.counts.notes, 'private note')}
                      </span>
                      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] text-muted">
                        {plural(user.counts.boards, 'note board')}
                      </span>
                      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] text-muted">
                        {user.counts.done} done
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 text-[11px] text-muted">
                        <Star size={10} aria-hidden="true" /> {user.counts.favorites}
                      </span>
                      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] text-muted">
                        {user.counts.reviewed} reviewed
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setOpenId(open ? null : user.id)}
                    aria-expanded={open}
                    aria-controls={`user-study-${user.id}`}
                  >
                    {open ? 'Hide details' : 'View notes & progress'}
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={open ? 'rotate-180 transition' : 'transition'}
                    />
                  </Button>
                </div>

                {open && (
                  <div id={`user-study-${user.id}`} className="border-t border-line">
                    <UserStudyDetail userId={user.id} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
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
        description="Review your own progress, everything registered users stored on the server, and checkbox progress saved by anonymous guest browsers."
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

      <RegisteredUsers />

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
