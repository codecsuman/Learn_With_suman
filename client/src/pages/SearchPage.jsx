import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, SearchX, X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Button from '../components/Button.jsx';
import { SkeletonLine } from '../components/LoadingState.jsx';
import { useSkills } from '../context/SkillsContext.jsx';
import { searchLibrary } from '../api/lms.js';
import { listContent } from '../api/content.js';
import { useApiResource } from '../utilities/useApiResource.js';
import { formatDate, plural } from '../utilities/format.js';

const DEBOUNCE_MS = 300;
const PAGE_SIZE = 50;

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Highlights the query terms inside already-plain text. No HTML is injected. */
function Highlight({ text, terms, ranges }) {
  if (!text) return null;

  // Server-provided ranges mark exactly what matched inside this snippet.
  if (Array.isArray(ranges) && ranges.length > 0) {
    const nodes = [];
    let cursor = 0;
    ranges.forEach(([rawStart, rawEnd], index) => {
      const start = Math.max(0, Math.min(text.length, rawStart));
      const end = Math.max(start, Math.min(text.length, rawEnd));
      if (start > cursor) nodes.push(text.slice(cursor, start));
      if (end > start) {
        nodes.push(
          <mark key={index} className="rounded bg-accent-soft px-0.5 text-ink">
            {text.slice(start, end)}
          </mark>,
        );
      }
      cursor = Math.max(cursor, end);
    });
    if (cursor < text.length) nodes.push(text.slice(cursor));
    return nodes;
  }

  const unique = [...new Set(terms.filter(Boolean))].sort((a, b) => b.length - a.length);
  if (unique.length === 0) return text;

  const accepted = new Set(unique.map((term) => term.toLowerCase()));
  const pattern = new RegExp(`(${unique.map(escapeRegExp).join('|')})`, 'gi');

  return text.split(pattern).map((part, index) =>
    accepted.has(part.toLowerCase()) ? (
      <mark key={index} className="rounded bg-accent-soft px-0.5 text-ink">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function ResultsSkeleton() {
  return (
    <div className="mt-4 space-y-3" aria-busy="true" aria-label="Searching saved answers">
      {[0, 1, 2].map((row) => (
        <div key={row} className="rounded-card border border-line bg-surface p-4 shadow-card">
          <SkeletonLine className="h-4 w-1/2" />
          <SkeletonLine className="mt-2 h-3 w-1/3" />
          <SkeletonLine className="mt-2 h-3 w-full" />
        </div>
      ))}
    </div>
  );
}

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { skills, loading: skillsLoading } = useSkills();

  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [skillId, setSkillId] = useState(searchParams.get('skillId') ?? '');
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery.trim());
  const [limit, setLimit] = useState(PAGE_SIZE);
  const lastWrittenUrl = useRef(null);

  // File courses (skills from the content registry) join the skill filter so
  // database skills and file courses are both selectable.
  const content = useApiResource((signal) => listContent(signal), []);
  const fileSkills = (content.data ?? [])
    .filter((entry) => entry.kind === 'skill')
    .map((entry) => ({ id: entry.id, name: entry.title }));
  const skillOptions = [...skills, ...fileSkills.filter((file) => !skills.some((skill) => skill.id === file.id))];

  // Debounce typing, but clear instantly so the idle state is not delayed.
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setDebouncedQuery('');
      return undefined;
    }
    const timer = setTimeout(() => setDebouncedQuery(trimmed), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  // Keep the URL in sync so a refresh or a shared link reproduces the search.
  useEffect(() => {
    const next = new URLSearchParams();
    if (debouncedQuery) next.set('q', debouncedQuery);
    if (skillId) next.set('skillId', skillId);
    lastWrittenUrl.current = next.toString();
    setSearchParams(next, { replace: true });
  }, [debouncedQuery, skillId, setSearchParams]);

  // If the URL changes from outside (for example the sidebar Search link while
  // already on this page), adopt it. Our own writes are ignored so a keystroke
  // newer than the debounced query is never overwritten.
  useEffect(() => {
    const current = searchParams.toString();
    if (current === lastWrittenUrl.current) return;

    const urlQuery = searchParams.get('q') ?? '';
    setQuery(urlQuery);
    setDebouncedQuery(urlQuery);
    setSkillId(searchParams.get('skillId') ?? '');
  }, [searchParams]);

  const active = debouncedQuery.length > 0;

  // A new query or filter starts back at the first page.
  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [debouncedQuery, skillId]);

  const search = useApiResource(
    (signal) =>
      active
        ? searchLibrary({ q: debouncedQuery, skillId: skillId || undefined, limit }, signal)
        : Promise.resolve(null),
    [debouncedQuery, skillId, limit],
  );

  const pending = active && query.trim() !== debouncedQuery;
  const busy = active && (pending || search.loading);
  const data = active ? search.data : null;

  const clearSearch = () => {
    setQuery('');
    setDebouncedQuery('');
  };

  const clearAll = () => {
    clearSearch();
    setSkillId('');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Search"
        title="Search everything"
        description="Search database answers and published course articles together — titles, tags and full lesson text."
      />

      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="workspace-filters mt-6 rounded-card border border-line bg-surface p-3 shadow-card sm:p-4"
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="workspace-field relative min-w-0 flex-1">
            <label htmlFor="library-search" className="sr-only">
              Search saved answers
            </label>
            <SearchIcon
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="library-search"
              type="search"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search titles, tags and answers…"
              className="workspace-input h-11 w-full rounded-lg border border-line bg-bg pl-9 pr-10 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-muted transition hover:bg-surface-2 hover:text-ink"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="sm:w-56">
            <label htmlFor="search-skill" className="sr-only">
              Filter by skill
            </label>
            <select
              id="search-skill"
              value={skillId}
              onChange={(event) => setSkillId(event.target.value)}
              disabled={skillsLoading && skills.length === 0 && content.loading}
              className="workspace-input h-11 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60"
            >
              <option value="">All skills</option>
              {skillOptions.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-2 text-xs text-muted">
          Results update as you type. Matching is case-insensitive and ignores HTML markup.
        </p>
      </form>

      {!active && (
        <div className="mt-8">
          <EmptyState
            icon={SearchIcon}
            title="Search answers and course articles"
            description="Start typing a word from a title, a tag, or the lesson text."
            hint="Try “Java”, “HashMap”, “bytecode”, or a tag such as “collections”."
          />
        </div>
      )}

      {active && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="text-sm text-muted">
            {busy
              ? 'Searching…'
              : search.error
                ? 'The search could not run.'
                : `${plural(data?.total ?? 0, 'result')} for “${debouncedQuery}”`}
          </p>
          {skillId && (
            <Button variant="ghost" size="sm" onClick={() => setSkillId('')}>
              <X size={14} aria-hidden="true" />
              Clear skill filter
            </Button>
          )}
        </div>
      )}

      {busy && <ResultsSkeleton />}

      {!busy && active && search.error && (
        <div className="mt-4">
          <ErrorState error={search.error} onRetry={search.reload} title="Could not search your library" />
        </div>
      )}

      {!busy && active && !search.error && data && data.total === 0 && (
        <div className="mt-4">
          <EmptyState
            icon={SearchX}
            title={`No matches for “${debouncedQuery}”`}
            description={
              skillId
                ? 'Nothing in the selected skill matches. Try another word or clear the skill filter.'
                : 'Try fewer words, a different spelling, or a broader term.'
            }
            action={
              <Button variant="secondary" onClick={clearAll}>
                <X size={14} aria-hidden="true" />
                Clear search and filters
              </Button>
            }
          />
        </div>
      )}

      {!busy && active && !search.error && data && data.total > 0 && (
        <>
          <ul className="mt-4 space-y-3">
            {data.results.map((result) => (
              <li key={result.id}>
                <Link
                  to={result.href || `/questions/${result.id}`}
                  className="block rounded-card border border-line bg-surface p-4 shadow-card transition hover:border-accent/60 hover:shadow-lift sm:p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h2 className="min-w-0 text-base font-semibold leading-snug text-ink">
                        <Highlight text={result.title} terms={data.terms} />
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
                    {result.updatedAt && (
                      <span className="shrink-0 text-xs text-muted">
                        {formatDate(result.updatedAt)}
                      </span>
                    )}
                  </div>

                  {result.skill && (
                    <p className="mt-1 text-xs text-muted">
                      {result.skill.name}
                      {result.module ? ` / ${result.module.title}` : ''}
                    </p>
                  )}

                  {result.snippet && (
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      <Highlight text={result.snippet} terms={data.terms} ranges={result.snippetRanges} />
                    </p>
                  )}

                  {(result.tags ?? []).length > 0 && (
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {(result.tags ?? []).map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] text-muted"
                        >
                          #{tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {data.hasMore ? (
            <div className="mt-4 flex flex-col items-center gap-2">
              <p className="text-xs leading-relaxed text-muted">
                Showing {data.results.length} of {plural(data.total, 'match', 'matches')}. Load more or
                add a word to narrow the results.
              </p>
              <Button
                variant="secondary"
                onClick={() => setLimit((current) => current + PAGE_SIZE)}
                disabled={busy}
              >
                Load more results
              </Button>
            </div>
          ) : (
            data.truncated && (
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Showing the first {data.limit} of {plural(data.total, 'match', 'matches')}. Add a word or
                choose a skill to narrow the results.
              </p>
            )
          )}
        </>
      )}
    </div>
  );
}
