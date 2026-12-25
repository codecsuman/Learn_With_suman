import { useEffect, useState } from 'react';
import { Check, Circle, Loader2, RotateCcw, Star } from 'lucide-react';
import { useStudy } from '../context/StudyContext.jsx';
import { messageFor } from '../utilities/apiMessages.js';

/**
 * Done toggle for one question or file article. Checkbox progress is available
 * to owners and anonymous guest browsers; favourite and revision controls are
 * shown only for the signed-in owner.
 */
export default function StudyControls({ questionId, showRevision = false }) {
  const { signedIn, canTrack, loadState, toggleDone, toggleFavorite, saveRevision } = useStudy();
  const [study, setStudy] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);
  const [savingRevision, setSavingRevision] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!canTrack || !questionId) {
      setStudy(null);
      return undefined;
    }
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError(null);
    loadState(questionId, controller.signal)
      .then((data) => { if (active) setStudy(data.study); })
      .catch((requestError) => {
        if (active && requestError?.name !== 'CanceledError' && requestError?.name !== 'AbortError') setError(requestError);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; controller.abort(); };
  }, [questionId, canTrack, loadState]);

  if (!canTrack) return null;

  const done = Boolean(study?.done);
  const favorite = Boolean(study?.favorite);
  const revisionResult = study?.revisionResult ?? '';

  const toggle = async () => {
    setSaving(true);
    setError(null);
    try {
      const updated = await toggleDone(questionId, !done);
      setStudy(updated);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setSaving(false);
    }
  };

  const toggleStar = async () => {
    setSavingFavorite(true);
    setError(null);
    try {
      const updated = await toggleFavorite(questionId, !favorite);
      setStudy(updated);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setSavingFavorite(false);
    }
  };

  const markRevision = async (result) => {
    const next = revisionResult === result ? '' : result;
    setSavingRevision(result);
    setError(null);
    try {
      const updated = await saveRevision(questionId, next);
      setStudy(updated);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setSavingRevision(null);
    }
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={toggle}
        disabled={loading || saving}
        aria-pressed={done}
        className={[
          'inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
          done
            ? 'border-accent/40 bg-accent-soft text-accent'
            : 'border-line bg-surface text-ink hover:bg-surface-2',
        ].join(' ')}
      >
        {loading || saving ? (
          <Loader2 size={15} aria-hidden="true" className="animate-spin" />
        ) : done ? (
          <Check size={15} aria-hidden="true" />
        ) : (
          <Circle size={15} aria-hidden="true" />
        )}
        {done ? 'Done' : 'Mark as done'}
      </button>

      {signedIn && (
        <button
          type="button"
          onClick={toggleStar}
          disabled={loading || savingFavorite}
          aria-pressed={favorite}
          className={[
            'inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
            favorite
              ? 'border-favorite/50 bg-favorite/10 text-favorite'
              : 'border-line bg-surface text-ink hover:bg-surface-2',
          ].join(' ')}
        >
          {savingFavorite ? (
            <Loader2 size={15} aria-hidden="true" className="animate-spin" />
          ) : (
            <Star size={15} aria-hidden="true" fill={favorite ? 'currentColor' : 'none'} />
          )}
          {favorite ? 'Favorited' : 'Favorite'}
        </button>
      )}

      {showRevision && signedIn && (
        <>
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
          <button
            type="button"
            onClick={() => markRevision('got-it')}
            disabled={loading || savingRevision !== null}
            aria-pressed={revisionResult === 'got-it'}
            className={[
              'inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
              revisionResult === 'got-it'
                ? 'border-success/50 bg-success/10 text-success'
                : 'border-line bg-surface text-ink hover:bg-surface-2',
            ].join(' ')}
          >
            {savingRevision === 'got-it' ? (
              <Loader2 size={15} aria-hidden="true" className="animate-spin" />
            ) : (
              <Check size={15} aria-hidden="true" />
            )}
            Got it
          </button>
          <button
            type="button"
            onClick={() => markRevision('review')}
            disabled={loading || savingRevision !== null}
            aria-pressed={revisionResult === 'review'}
            className={[
              'inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
              revisionResult === 'review'
                ? 'border-danger/50 bg-danger/10 text-danger'
                : 'border-line bg-surface text-ink hover:bg-surface-2',
            ].join(' ')}
          >
            {savingRevision === 'review' ? (
              <Loader2 size={15} aria-hidden="true" className="animate-spin" />
            ) : (
              <RotateCcw size={15} aria-hidden="true" />
            )}
            Review again
          </button>
        </>
      )}

      {study && (
        <span className="text-xs text-muted">
          {done ? 'Counted in your progress.' : 'Not counted yet.'}
        </span>
      )}

      {error && (
        <span role="alert" className="text-xs text-danger">
          {messageFor(error)}
        </span>
      )}
    </div>
  );
}
