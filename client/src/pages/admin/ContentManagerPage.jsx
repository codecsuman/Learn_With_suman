import { EMPTY_LIST } from '../../utilities/contentTree.js';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  Copy,
  FileCode2,
  FileText,
  FolderOpen,
  Layers,
  RefreshCw,
  Search,
  Terminal,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import ContentStatusBadge from '../../components/learning/ContentStatusBadge.jsx';
import { contentReport } from '../../api/content.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { plural } from '../../utilities/format.js';

const STATUS_OPTIONS = ['all', 'pending', 'draft', 'published'];
const PAGE_SIZE = 40;

const AUTHORING_COMMANDS = [
  {
    label: 'Validate all files',
    command: 'npm --prefix server run content:validate',
  },
  {
    label: 'Print the content report',
    command: 'npm --prefix server run content:report',
  },
  {
    label: 'Create a course (skill)',
    command: 'npm --prefix server run content:create-skill -- --id my-course --title "My Course"',
  },
  {
    label: 'Create a part',
    command: 'npm --prefix server run content:create-part -- --skill my-course --id core --title "Core"',
  },
  {
    label: 'Create a module',
    command:
      'npm --prefix server run content:create-module -- --part core --id fundamentals --title "Fundamentals"',
  },
  {
    label: 'Create a topic article (starts pending)',
    command:
      'npm --prefix server run content:create-article -- --module fundamentals --id my-topic --title "My Topic"',
  },
];

function StatTile({ label, value, tone = 'default' }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4 shadow-card">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p
        className={[
          'mt-1.5 text-2xl font-bold leading-none tabular-nums',
          tone === 'good' ? 'text-success' : tone === 'warn' ? 'text-warning' : 'text-ink',
        ].join(' ')}
      >
        {value}
      </p>
    </div>
  );
}

export default function ContentManagerPage() {
  const resource = useApiResource(contentReport);
  const copyTimer = useRef(null);
  const guideTimer = useRef(null);
  useEffect(() => () => { clearTimeout(copyTimer.current); clearTimeout(guideTimer.current); }, []);
  const [status, setStatus] = useState('all');
  const [partId, setPartId] = useState('');
  const [moduleId, setModuleId] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [copied, setCopied] = useState('');
  const [guideCopied, setGuideCopied] = useState(false);

  const entities = resource.data?.entities ?? EMPTY_LIST;
  const tracker = resource.data?.tracker;
  const errors = resource.data?.errors ?? [];

  const { byId, modules, difficulties, parts } = useMemo(() => {
    const map = new Map(entities.map((entity) => [entity.id, entity]));
    return {
      byId: map,
      parts: entities.filter((entity) => entity.kind === 'part'),
      modules: entities.filter((entity) => entity.kind === 'module'),
      difficulties: [
        ...new Set(
          entities
            .filter((entity) => entity.kind === 'article' && entity.difficulty)
            .map((entity) => entity.difficulty),
        ),
      ].sort(),
    };
  }, [entities]);

  const belongsTo = (entity, ancestorId) => {
    if (!ancestorId) return true;
    let current = entity;
    const visited = new Set();
    while (current && !visited.has(current.id)) {
      if (current.id === ancestorId) return true;
      visited.add(current.id);
      current = byId.get(current.parentRef);
    }
    return false;
  };

  const courseFor = (entity) => {
    let current = entity;
    const visited = new Set();
    while (current && !visited.has(current.id)) {
      if (current.kind === 'skill') return current;
      visited.add(current.id);
      current = byId.get(current.parentRef);
    }
    return null;
  };

  const moduleFor = (entity) => {
    let current = entity;
    const visited = new Set();
    while (current && !visited.has(current.id)) {
      if (current.kind === 'module') return current;
      visited.add(current.id);
      current = byId.get(current.parentRef);
    }
    return null;
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filterKey = `${status}|${partId}|${moduleId}|${difficulty}|${normalizedQuery}`;
  const topics = useMemo(() => {
    const rows = entities.filter(
      (entity) =>
        entity.kind === 'article' &&
        entity.role !== 'reference' &&
        (status === 'all' || entity.contentStatus === status) &&
        belongsTo(entity, partId) &&
        belongsTo(entity, moduleId) &&
        (!difficulty || entity.difficulty === difficulty) &&
        (!normalizedQuery ||
          `${entity.title} ${entity.id} ${entity.sourcePath ?? ''} ${entity.topicGroup ?? ''}`
            .toLowerCase()
            .includes(normalizedQuery)),
    );
    return rows;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entities, byId, filterKey]);

  const pageCount = Math.max(1, Math.ceil(topics.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visibleTopics = topics.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const scopes = (tracker?.scopes ?? []).filter(
    (scope) =>
      scope.kind !== 'skill' &&
      belongsTo(byId.get(scope.id), partId) &&
      (!moduleId || scope.id === moduleId || scope.id === partId),
  );

  async function copyText(value, key) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied((current) => (current === key ? '' : current)), 1600);
    } catch {
      setCopied('error');
    }
  }

  async function copyGuide() {
    try {
      await navigator.clipboard.writeText(
        AUTHORING_COMMANDS.map((entry) => `# ${entry.label}\n${entry.command}`).join('\n\n'),
      );
      setGuideCopied(true);
      clearTimeout(guideTimer.current);
      guideTimer.current = window.setTimeout(() => setGuideCopied(false), 1600);
    } catch {
      setGuideCopied(false);
    }
  }

  function resetToFirstPage() {
    setPage(1);
  }

  const haveTracker = Boolean(tracker);

  return (
    <div>
      <PageHeader
        eyebrow="Admin · Code content"
        title="Content manager"
        description="Track code-based Markdown courses, preparation status and file paths. File content is edited in your editor; database skills, modules and questions stay in Admin. Preparation and personal completion are separate."
        actions={
          <>
            <Link
              to="/courses/file%3Ajava"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-control bg-surface px-3 text-sm font-medium text-ink transition hover:bg-surface-2"
            >
              <BookOpen size={14} aria-hidden="true" />
              Open Java syllabus
            </Link>
            <button
              type="button"
              onClick={resource.reload}
              disabled={resource.loading}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-accent px-3 text-sm font-semibold text-on-accent transition hover:opacity-90 disabled:opacity-60"
            >
              <RefreshCw
                size={14}
                aria-hidden="true"
                className={resource.loading ? 'animate-spin' : ''}
              />
              Reload and validate
            </button>
          </>
        }
      />

      {resource.loading && !resource.data && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="skeleton h-24" />
          ))}
        </div>
      )}

      {!resource.loading && resource.error && (
        <div className="mt-6">
          <ErrorState error={resource.error} onRetry={resource.reload} title="Could not load content report" />
        </div>
      )}

      {haveTracker && (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile label="Parts" value={tracker.totalParts} />
            <StatTile label="Modules" value={tracker.totalModules} />
            <StatTile label="Planned topics" value={tracker.totalPlannedTopics} />
            <StatTile label="Published" value={tracker.publishedTopics} tone="good" />
            <StatTile label="Pending" value={tracker.pendingTopics} />
            <StatTile label="Drafts" value={tracker.draftTopics} tone="warn" />
            <StatTile label="Source references" value={tracker.referenceArticles} />
            <StatTile label="Preparation" value={`${tracker.preparationPercentage}%`} tone="good" />
          </div>

          <div className="mt-4 rounded-card border border-line bg-surface p-4 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-ink">Course preparation</p>
                <p className="mt-0.5 text-xs text-muted">
                  Published learning topics ÷ all planned learning topics. Source references and
                  personal study progress do not inflate this number.
                </p>
              </div>
              <span className="text-sm font-bold tabular-nums text-accent">
                {tracker.publishedTopics}/{tracker.totalPlannedTopics} published
              </span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-2">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-300"
                style={{ width: `${Math.min(100, Math.max(0, tracker.preparationPercentage))}%` }}
              />
            </div>
          </div>

          {tracker.totalPlannedTopics === 0 && (
            <p className="mt-4 rounded-xl border border-dashed border-line bg-surface p-4 text-sm text-muted">
              No topic titles have been imported yet. Add files under server/content/courses or use
              the authoring commands below. Learning progress stays at 0 until published topics
              exist.
            </p>
          )}

          {errors.length > 0 && (
            <section className="mt-4 rounded-card border border-danger/30 bg-danger/5 p-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-danger">
                <AlertTriangle size={15} aria-hidden="true" />
                {plural(errors.length, 'validation issue')}
              </h2>
              <ul className="mt-2 space-y-1.5">
                {errors.map((entry, index) => (
                  <li key={`${entry.path}-${index}`} className="text-xs leading-relaxed text-danger">
                    <span className="font-mono">{entry.path}</span>: {entry.message}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="min-w-0 rounded-card border border-line bg-surface p-5 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                    <Terminal size={16} className="text-accent" aria-hidden="true" />
                    Add modules from code
                  </h2>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted">
                    Run commands from the repository root. Each command creates a new folder with
                    permanent metadata; existing files are never overwritten. New articles start{' '}
                    <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[11px]">
                      pending
                    </code>{' '}
                    with an empty body.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={copyGuide}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-medium text-ink transition hover:bg-surface-2"
                >
                  {guideCopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  {guideCopied ? 'Copied' : 'Copy all'}
                </button>
              </div>

              <ol className="mt-4 space-y-2.5">
                {AUTHORING_COMMANDS.map((entry) => (
                  <li key={entry.label} className="rounded-lg border border-line bg-bg/60 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                        {entry.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(entry.command, entry.label)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-accent hover:underline"
                      >
                        {copied === entry.label ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                        {copied === entry.label ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <code tabIndex={0} aria-label="Authoring command" className="mt-1.5 block overflow-x-auto whitespace-pre font-mono text-[11px] leading-relaxed text-ink">
                      {entry.command}
                    </code>
                  </li>
                ))}
              </ol>

              <div className="mt-4 rounded-lg border border-line bg-bg/60 p-3 text-xs leading-relaxed text-muted">
                <p className="font-semibold text-ink">Publishing a topic</p>
                <p className="mt-1">
                  Edit its Markdown file: set{' '}
                  <code className="rounded bg-surface-2 px-1 font-mono text-[11px]">
                    &quot;contentStatus&quot;: &quot;published&quot;
                  </code>{' '}
                  and{' '}
                  <code className="rounded bg-surface-2 px-1 font-mono text-[11px]">
                    &quot;published&quot;: true
                  </code>
                  , then write the lesson body below the front matter. Pending topics must keep an
                  empty body; drafts require owner sign-in to preview. Never change an existing
                  permanent{' '}
                  <code className="rounded bg-surface-2 px-1 font-mono text-[11px]">id</code> or
                  slug — progress, favorites and notes are keyed by the ID.
                </p>
                <p className="mt-2">
                  Example file:{' '}
                  <code className="break-all rounded bg-surface-2 px-1 font-mono text-[11px]">
                    server/content/courses/java/01-core-java/01-java-fundamentals/001-introduction-to-java.md
                  </code>
                </p>
              </div>
            </div>

            <aside className="min-w-0 space-y-3">
              <div className="rounded-card border border-line bg-surface p-5 shadow-card">
                <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                  <FileCode2 size={16} className="text-accent" aria-hidden="true" />
                  Content rules
                </h2>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
                  <li>• Schema version is <strong className="text-ink">1</strong> for every file.</li>
                  <li>• IDs and slugs match <code className="font-mono">a-z0-9-</code> (max 120 chars).</li>
                  <li>• Maximum file size is 500 KB.</li>
                  <li>• <code className="font-mono">published</code> and <code className="font-mono">contentStatus</code> must agree.</li>
                  <li>• Published lessons need non-empty sanitised content.</li>
                  <li>• Reference extracts are readable and searchable but excluded from preparation and learning totals.</li>
                  <li>• Files changed in your editor are picked up on the next request; run <strong className="text-ink">content:validate</strong> before committing.</li>
                </ul>
              </div>
              <div className="rounded-card border border-line bg-surface p-5 shadow-card">
                <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                  <FolderOpen size={16} className="text-accent" aria-hidden="true" />
                  Where files live
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Course files live under:
                </p>
                <code className="mt-2 block break-all rounded-lg bg-surface-2 px-2.5 py-2 font-mono text-[11px] text-ink">
                  server/content/courses/&lt;course&gt;/&lt;part&gt;/&lt;module&gt;/
                </code>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Each folder has a JSON metadata file (<code className="font-mono">skill.json</code>,{' '}
                  <code className="font-mono">part.json</code>,{' '}
                  <code className="font-mono">module.json</code>) and topic files end in{' '}
                  <code className="font-mono">.md</code> with JSON front matter.
                </p>
              </div>
            </aside>
          </section>

          <section className="mt-6 rounded-card border border-line bg-surface shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <FileText size={16} className="text-accent" aria-hidden="true" />
                Topics
              </h2>
              <span className="text-xs text-muted">
                {plural(topics.length, 'topic')} found
              </span>
            </div>

            <div className="grid gap-3 border-b border-line p-4 sm:grid-cols-2 lg:grid-cols-5">
              <label className="block">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Status
                </span>
                <select
                  value={status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    resetToFirstPage();
                  }}
                  className="mt-1 h-9 w-full rounded-lg border border-line bg-bg px-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  {STATUS_OPTIONS.map((value) => (
                    <option key={value} value={value}>
                      {value === 'all' ? 'All statuses' : value}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Part
                </span>
                <select
                  value={partId}
                  onChange={(event) => {
                    setPartId(event.target.value);
                    setModuleId('');
                    resetToFirstPage();
                  }}
                  className="mt-1 h-9 w-full rounded-lg border border-line bg-bg px-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  <option value="">All parts</option>
                  {parts.map((part) => (
                    <option key={part.id} value={part.id}>
                      {part.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Module
                </span>
                <select
                  value={moduleId}
                  onChange={(event) => {
                    setModuleId(event.target.value);
                    resetToFirstPage();
                  }}
                  className="mt-1 h-9 w-full rounded-lg border border-line bg-bg px-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  <option value="">All modules</option>
                  {modules.map((module) => (
                    <option key={module.id} value={module.id}>
                      {module.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Difficulty
                </span>
                <select
                  value={difficulty}
                  onChange={(event) => {
                    setDifficulty(event.target.value);
                    resetToFirstPage();
                  }}
                  className="mt-1 h-9 w-full rounded-lg border border-line bg-bg px-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  <option value="">All difficulties</option>
                  {difficulties.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Find
                </span>
                <span className="relative mt-1 block">
                  <Search
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      resetToFirstPage();
                    }}
                    placeholder="Title, ID or path…"
                    className="h-9 w-full rounded-lg border border-line bg-bg pl-8 pr-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </span>
              </label>
            </div>

            {copied === 'error' && (
              <p role="alert" className="border-b border-line px-4 py-2 text-xs text-danger">
                Clipboard access was blocked. Select the displayed path or command and copy it
                manually.
              </p>
            )}
            {copied && copied !== 'error' && (
              <p role="status" className="border-b border-line px-4 py-2 text-xs text-success">
                Copied “{copied}” to the clipboard.
              </p>
            )}

            {topics.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                No topics match these filters.
              </p>
            ) : (
              <>
                <ul className="admin-list">
                  {visibleTopics.map((entity) => {
                    const course = courseFor(entity);
                    const moduleEntry = moduleFor(entity);
                    const readLabel =
                      entity.contentStatus === 'published'
                        ? 'Read'
                        : entity.contentStatus === 'draft'
                          ? 'Preview draft'
                          : 'Preview pending';
                    return (
                      <li key={entity.id} className="p-4">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-semibold leading-snug text-ink">
                                {entity.title}
                              </h3>
                              <ContentStatusBadge status={entity.contentStatus} />
                              {entity.difficulty && (
                                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-medium capitalize text-muted">
                                  {entity.difficulty}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 break-all font-mono text-[11px] text-muted">
                              {entity.id}
                            </p>
                            <p className="mt-0.5 break-all font-mono text-[11px] text-muted">
                              {entity.sourcePath}
                            </p>
                            {(course || moduleEntry) && (
                              <p className="mt-1 text-xs text-muted">
                                {[course?.title, moduleEntry?.title].filter(Boolean).join(' / ')}
                              </p>
                            )}
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-2">
                            {course && (
                              <Link
                                to={`/courses/${encodeURIComponent(course.id)}/articles/${encodeURIComponent(entity.id)}`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-control px-2.5 text-xs font-medium text-ink transition hover:border-accent hover:text-accent"
                              >
                                {readLabel}
                                <ArrowRight size={12} aria-hidden="true" />
                              </Link>
                            )}
                            <button
                              type="button"
                              onClick={() => copyText(entity.sourcePath, entity.id)}
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-medium text-muted transition hover:bg-surface-2 hover:text-ink"
                            >
                              {copied === entity.id ? (
                                <Check size={12} aria-hidden="true" />
                              ) : (
                                <Copy size={12} aria-hidden="true" />
                              )}
                              {copied === entity.id ? 'Copied' : 'Copy path'}
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {pageCount > 1 && (
                  <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs text-muted">
                    <span className="tabular-nums">
                      Page {safePage} of {pageCount}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPage((value) => Math.max(1, value - 1))}
                        disabled={safePage <= 1}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-line px-2.5 font-medium text-ink transition hover:bg-surface-2 disabled:opacity-40"
                      >
                        <ChevronLeft size={13} aria-hidden="true" />
                        Previous
                      </button>
                      <button
                        type="button"
                        onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                        disabled={safePage >= pageCount}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-line px-2.5 font-medium text-ink transition hover:bg-surface-2 disabled:opacity-40"
                      >
                        Next
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>

          <section className="mt-6 rounded-card border border-line bg-surface shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <Layers size={16} className="text-accent" aria-hidden="true" />
                Parts and modules
              </h2>
              <span className="text-xs text-muted">{plural(scopes.length, 'scope')}</span>
            </div>

            {scopes.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                No parts or modules match these filters.
              </p>
            ) : (
              <ul className="admin-list">
                {scopes.map((scope) => {
                  const entity = byId.get(scope.id);
                  const sourcePath = entity?.sourcePath ?? '';
                  return (
                    <li key={scope.id} className="p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                              {scope.kind}
                            </span>
                            <h3 className="text-sm font-semibold text-ink">{scope.title}</h3>
                          </div>
                          <p className="mt-1 break-all font-mono text-[11px] text-muted">
                            {scope.id}
                          </p>
                          <p className="mt-0.5 break-all font-mono text-[11px] text-muted">
                            {sourcePath}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                            <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-surface-2">
                              <div
                                className="h-full rounded-full bg-accent"
                                style={{
                                  width: `${Math.min(100, Math.max(0, scope.preparationPercentage))}%`,
                                }}
                              />
                            </div>
                            <span className="shrink-0 text-[11px] tabular-nums text-muted">
                              {scope.publishedTopics}/{scope.totalPlannedTopics} topics ·{' '}
                              {scope.preparationPercentage}%
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(sourcePath, scope.id)}
                          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-medium text-muted transition hover:bg-surface-2 hover:text-ink"
                        >
                          {copied === scope.id ? (
                            <Check size={12} aria-hidden="true" />
                          ) : (
                            <Copy size={12} aria-hidden="true" />
                          )}
                          {copied === scope.id ? 'Copied' : 'Copy path'}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            Source references, practice targets and revision checklists are available separately in
            the course syllabus and do not inflate preparation counts. Database skills, modules and
            questions remain managed in their own Admin screens.
          </p>
        </>
      )}
    </div>
  );
}
