import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2, Star, Search as SearchIcon, StarOff, X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { buttonClasses } from '../components/Button.jsx';
import { SkeletonLine } from '../components/LoadingState.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { messageFor } from '../utilities/apiMessages.js';
import { useStudy } from '../context/StudyContext.jsx';
import { listFavorites } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import { formatDate, plural } from '../utilities/format.js';

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function Highlight({ text, terms }) {
  if (!terms?.length) return text;
  const expression = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const lowered = terms.map((term) => term.toLowerCase());
  return String(text)
    .split(expression)
    .map((part, index) =>
      lowered.includes(String(part).toLowerCase()) ? (
        <mark key={index} className="rounded bg-accent-soft px-0.5 text-ink">
          {part}
        </mark>
      ) : (
        <span key={index}>{part}</span>
      ),
    );
}

function ResultsSkeleton() {
  return (
    <div className="mt-6 space-y-3" aria-label="Loading favorites">
      {[0, 1, 2].map((row) => (
        <div key={row} className="rounded-card border border-line bg-surface p-5 shadow-card">
          <SkeletonLine className="h-5 w-1/2" />
          <SkeletonLine className="mt-3 h-4 w-full" />
          <SkeletonLine className="mt-2 h-4 w-3/4" />
        </div>
      ))}
    </div>
  );
}

export default function FavoritesPage() {
  const { checking } = useAuth();
  const { signedIn, favoriteTick, toggleFavorite } = useStudy();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = (searchParams.get('q') ?? '').trim();
  const [input, setInput] = useState(searchParams.get('q') ?? '');
  const [removingId, setRemovingId] = useState(null);
  const [removeError, setRemoveError] = useState(null);

  async function handleRemove(questionId) {
    setRemovingId(questionId);
    setRemoveError(null);
    try {
      await toggleFavorite(questionId, false);
    } catch (requestError) {
      setRemoveError(requestError);
    } finally {
      setRemovingId(null);
    }
  }

  // Keep the input in sync when the URL changes from outside (back/forward).
  useEffect(() => {
    if (input.trim() !== urlQuery) setInput(urlQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQuery]);

  // 300 ms debounce; URL is the source of truth for the request.
  useEffect(() => {
    if (input.trim() === urlQuery && (searchParams.get('q') ?? '') === input.trim()) return undefined;
    const timer = setTimeout(() => {
      const value = input.trim();
      setSearchParams(value ? { q: value } : {}, { replace: true });
    }, 300);
    return () => clearTimeout(timer);
  }, [input, urlQuery, searchParams, setSearchParams]);

  const { data, error, loading, reload } = useApiResource(
    (signal) =>
      signedIn ? listFavorites({ q: urlQuery || undefined }, signal) : Promise.resolve(null),
    [signedIn, urlQuery, favoriteTick],
  );

  const results = data?.results ?? [];
  const hasQuery = urlQuery.length > 0;

  return (
    <div>
      <PageHeader
        eyebrow="Your library"
        title="Favorites"
        description="Starred library answers and course topics stay here for quick revision. Favorites are private to your account."
      />

      {checking ? (
        <ResultsSkeleton />
      ) : !signedIn ? (
        <div className="mt-8">
          <EmptyState
            icon={Star}
            title="Sign in to see your favorites"
            description="Favorites are stored privately with your account. Sign in or create a free account, then star any answer with the Favorite button."
            action={
              <Link to="/login" className={buttonClasses({ variant: 'primary' })}>
                Sign in
              </Link>
            }
          />
        </div>
      ) : (
        <>
          <div className="workspace-field relative mt-6">
            <label htmlFor="favorites-search" className="sr-only">
              Search favorites
            </label>
            <SearchIcon
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="favorites-search"
              type="search"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Search inside your favorites…"
              autoComplete="off"
              className="workspace-input h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 [&::-webkit-search-cancel-button]:hidden"
            />
            {input && (
              <button
                type="button"
                onClick={() => {
                  setInput('');
                  setSearchParams({}, { replace: true });
                }}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted transition hover:bg-surface-2 hover:text-ink"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          {error && (
            <div className="mt-6">
              <ErrorState error={error} onRetry={reload} title="Could not load favorites" />
            </div>
          )}

          {loading && !data && <ResultsSkeleton />}

          {!error && data && results.length === 0 && (
            <div className="mt-6">
              {hasQuery ? (
                <EmptyState
                  icon={StarOff}
                  title="No favorites match that search"
                  description={`Nothing in your favorites contains “${urlQuery}”. Try a shorter word, or clear the search.`}
                  action={
                    <button
                      type="button"
                      onClick={() => {
                        setInput('');
                        setSearchParams({}, { replace: true });
                      }}
                      className={buttonClasses({ variant: 'secondary' })}
                    >
                      Clear search
                    </button>
                  }
                />
              ) : (
                <EmptyState
                  icon={Star}
                  title="No favorites yet"
                  description="Open any saved answer or course topic and press Favorite to keep it here for revision."
                  action={
                    <Link to="/search" className={buttonClasses({ variant: 'secondary' })}>
                      Find an answer
                    </Link>
                  }
                />
              )}
            </div>
          )}

          {removeError && (
            <div
              role="alert"
              className="mt-5 rounded-card border border-danger/30 bg-danger/5 p-3 text-sm text-danger"
            >
              Could not remove that favorite: {messageFor(removeError)}
            </div>
          )}

          {!error && results.length > 0 && (
            <>
              <p className="mt-5 text-sm text-muted" aria-live="polite">
                {plural(data.total, 'favorite')}
                {hasQuery ? ` matching “${urlQuery}”` : ''}
                {data.truncated ? ` · showing the first ${results.length}` : ''}
              </p>

              <ul className="mt-3 space-y-3">
                {results.map((result) => (
                  <li key={result.id}>
                    <article className="rounded-card border border-line bg-surface p-5 shadow-card transition hover:border-accent/50">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => handleRemove(result.id)}
                          disabled={removingId === result.id}
                          aria-label={`Remove ${result.title} from favorites`}
                          title="Remove from favorites"
                          className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-favorite transition hover:bg-surface-2 disabled:opacity-50"
                        >
                          {removingId === result.id ? (
                            <Loader2 size={16} aria-hidden="true" className="animate-spin" />
                          ) : (
                            <Star size={16} aria-hidden="true" fill="currentColor" />
                          )}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="min-w-0 text-base font-semibold leading-snug text-ink">
                              <Link
                                to={result.href || `/questions/${result.id}`}
                                className="hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                              >
                                <Highlight text={result.title} terms={data.terms} />
                              </Link>
                            </h2>
                            <span
                              className={[
                                'inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                                result.source === 'file'
                                  ? 'bg-accent-soft text-accent'
                                  : 'bg-surface-2 text-muted',
                              ].join(' ')}
                            >
                              {result.source === 'file' ? 'Course article' : 'Database'}
                            </span>
                          </div>

                          {result.snippet && (
                            <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                              <Highlight text={result.snippet} terms={data.terms} />
                            </p>
                          )}

                          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
                            {result.skill &&
                              (result.source === 'file' ? (
                                <Link
                                  to={`/courses/${encodeURIComponent(result.skill.id)}`}
                                  className="rounded-full border border-control px-2 py-0.5 hover:border-accent hover:text-accent"
                                >
                                  {result.skill.name}
                                </Link>
                              ) : (
                                <Link
                                  to={`/skills/${result.skill.id}`}
                                  className="rounded-full border border-control px-2 py-0.5 hover:border-accent hover:text-accent"
                                >
                                  {result.skill.name}
                                </Link>
                              ))}
                            {result.module &&
                              (result.source === 'file' ? (
                                <span className="rounded-full border border-line px-2 py-0.5">
                                  {result.module.title}
                                </span>
                              ) : (
                                <Link
                                  to={`/modules/${result.module.id}?q=${result.id}`}
                                  className="rounded-full border border-control px-2 py-0.5 hover:border-accent hover:text-accent"
                                >
                                  {result.module.title}
                                </Link>
                              ))}
                            {(result.tags ?? []).slice(0, 4).map((tag) => (
                              <span key={tag}>#{tag}</span>
                            ))}
                            {result.updatedAt && <span>· Updated {formatDate(result.updatedAt)}</span>}
                          </div>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </div>
  );
}
