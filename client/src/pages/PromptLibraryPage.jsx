import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageSquare, Search as SearchIcon, SearchX, X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Button from '../components/Button.jsx';
import PromptCard from '../components/PromptCard.jsx';
import { SkeletonLine } from '../components/LoadingState.jsx';
import { listPrompts } from '../api/lms.js';
import { useApiResource } from '../utilities/useApiResource.js';
import { plural } from '../utilities/format.js';

const DEBOUNCE_MS = 300;

function CardsSkeleton() {
  return (
    <div
      className="mt-6 grid gap-4 md:grid-cols-2"
      aria-busy="true"
      aria-label="Loading prompts"
    >
      {[0, 1].map((card) => (
        <div key={card} className="rounded-card border border-line bg-surface p-4 shadow-card">
          <SkeletonLine className="h-5 w-2/3" />
          <SkeletonLine className="mt-2 h-3 w-1/3" />
          <div className="mt-4 space-y-2 rounded-lg border border-line bg-bg p-3">
            <SkeletonLine className="h-4 w-full" />
            <SkeletonLine className="h-4 w-11/12" />
            <SkeletonLine className="h-4 w-3/4" />
          </div>
          <div className="mt-3 flex gap-2">
            <SkeletonLine className="h-8 w-28" />
            <SkeletonLine className="h-8 w-36" />
          </div>
        </div>
      ))}
    </div>
  );
}

function chipClass(active) {
  return [
    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
    active
      ? 'border-accent bg-accent-soft text-accent'
      : 'border-line bg-surface text-ink/80 hover:border-accent/60 hover:text-ink',
  ].join(' ');
}

export default function PromptLibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = (searchParams.get('q') ?? '').trim();
  const urlTag = (searchParams.get('tag') ?? '').trim().toLowerCase();
  const [input, setInput] = useState(urlQuery);

  const writeParams = useCallback(
    ({ q, tag }) => {
      const next = new URLSearchParams();
      const cleanQuery = String(q ?? '').trim();
      const cleanTag = String(tag ?? '').trim().toLowerCase();
      if (cleanQuery) next.set('q', cleanQuery);
      if (cleanTag) next.set('tag', cleanTag);
      setSearchParams(next, { replace: true });
    },
    [setSearchParams],
  );

  // Keep the input in sync when the URL changes from outside (back/forward).
  useEffect(() => {
    if (input.trim() !== urlQuery) setInput(urlQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQuery]);

  // 300 ms debounce for title search; the URL is the source of truth.
  useEffect(() => {
    const trimmed = input.trim();
    if (trimmed === urlQuery && (searchParams.get('q') ?? '') === trimmed) return undefined;
    const timer = setTimeout(() => {
      writeParams({ q: trimmed, tag: urlTag });
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [input, urlQuery, urlTag, searchParams, writeParams]);

  const { data, error, loading, reload } = useApiResource(
    (signal) => listPrompts({ q: urlQuery || undefined, tag: urlTag || undefined }, signal),
    [urlQuery, urlTag],
  );

  const results = data?.results ?? [];
  const tagCounts = data?.tags ?? [];
  const hasFilters = Boolean(urlQuery || urlTag);
  const hasPrompts = (data?.total ?? 0) > 0;

  const clearAll = () => {
    setInput('');
    setSearchParams({}, { replace: true });
  };

  const selectTag = (tag) => {
    // Toggling the active chip off is the same as choosing All.
    const nextTag = tag && tag === urlTag ? '' : tag;
    writeParams({ q: input.trim(), tag: nextTag });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Prompt library"
        title="Prompts"
        description="Every prompt saved in prompt modules, across all skills. Search titles, filter by tag, expand to read, and copy the exact prompt text — placeholders and code stay intact."
      />

      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="workspace-filters mt-6 rounded-card border border-line bg-surface p-3 shadow-card sm:p-4"
      >
        <div className="workspace-field relative">
          <label htmlFor="prompts-search" className="sr-only">
            Search prompt titles
          </label>
          <SearchIcon
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id="prompts-search"
            type="search"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Search prompt titles…"
            autoComplete="off"
            className="workspace-input h-10 w-full rounded-lg border border-line bg-bg pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 [&::-webkit-search-cancel-button]:hidden"
          />
          {input && (
            <button
              type="button"
              onClick={() => {
                setInput('');
                writeParams({ q: '', tag: urlTag });
              }}
              aria-label="Clear title search"
              className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted transition hover:bg-surface-2 hover:text-ink"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        {tagCounts.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by tag">
            <button
              type="button"
              aria-pressed={!urlTag}
              onClick={() => selectTag('')}
              className={chipClass(!urlTag)}
            >
              All
            </button>
            {tagCounts.map((entry) => {
              const active = entry.tag === urlTag;
              return (
                <button
                  key={entry.tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectTag(entry.tag)}
                  className={chipClass(active)}
                >
                  <span>#{entry.tag}</span>
                  <span className="text-[11px] tabular-nums opacity-70">{entry.count}</span>
                </button>
              );
            })}
          </div>
        )}

        <p className="mt-2 text-xs text-muted">
          Title search matches every word you type, ignoring case. Tags filter by one topic; choosing All (or
          pressing the active tag again) restores every prompt.
        </p>
      </form>

      {error && (
        <div className="mt-6">
          <ErrorState error={error} onRetry={reload} title="Could not load prompts" />
        </div>
      )}

      {loading && !data && <CardsSkeleton />}

      {!error && data && !hasPrompts && (
        <div className="mt-6">
          {hasFilters ? (
            <EmptyState
              icon={SearchX}
              title="No prompts match these filters"
              description={
                urlQuery && urlTag
                  ? `No prompt tagged #${urlTag} has a title matching “${urlQuery}”. Try another word, another tag, or clear the filters.`
                  : urlQuery
                    ? `No prompt title contains “${urlQuery}”. Try a shorter word, or clear the search.`
                    : `No prompt is tagged #${urlTag}. Choose another tag or clear the filter.`
              }
              action={
                <Button variant="secondary" onClick={clearAll}>
                  <X size={14} aria-hidden="true" />
                  Clear search and filters
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={MessageSquare}
              title="No prompts yet"
              description="Prompts live in modules of type Prompt. Create a Prompt module in Admin → Modules, then add prompt cards in Admin → Questions."
            />
          )}
        </div>
      )}

      {!error && data && hasPrompts && (
        <div aria-busy={loading}>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <p aria-live="polite" className="text-sm text-muted">
              {plural(data.total, 'prompt')}
              {urlQuery ? ` matching “${urlQuery}”` : ''}
              {urlTag ? ` tagged #${urlTag}` : ''}
              {data.truncated ? ` · showing the first ${results.length}` : ''}
            </p>
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearAll}>
                <X size={14} aria-hidden="true" />
                Clear filters
              </Button>
            )}
          </div>

          <ul
            className={`mt-3 grid gap-4 transition-opacity md:grid-cols-2 ${loading ? 'opacity-60' : ''}`}
          >
            {results.map((prompt) => (
              <li key={prompt.id} className="min-w-0">
                <PromptCard
                  question={prompt}
                  context={{ skill: prompt.skill, module: prompt.module }}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
