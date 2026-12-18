import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ChevronLeft,
  Clock,
  FileText,
  Layers,
  PlayCircle,
  Search,
} from 'lucide-react';
import ArticleReader from '../components/course/ArticleReader.jsx';
import CourseSyllabus from '../components/course/CourseSyllabus.jsx';
import ContentStatusBadge from '../components/learning/ContentStatusBadge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import ExportMenu from '../components/ExportMenu.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { CardGridSkeleton } from '../components/LoadingState.jsx';
import { listContent, readContent, listOwnerContent, readOwnerContent } from '../api/content.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { useApiResource } from '../utilities/useApiResource.js';
import { plural } from '../utilities/format.js';

const byOrder = (left, right) =>
  (left.order ?? 0) - (right.order ?? 0) || String(left.id).localeCompare(String(right.id));

function buildTree(entities) {
  const byId = new Map(entities.map((entity) => [entity.id, entity]));
  const children = new Map();
  for (const entity of entities) {
    if (!entity.parentRef) continue;
    const list = children.get(entity.parentRef) ?? [];
    list.push(entity);
    children.set(entity.parentRef, list);
  }
  for (const list of children.values()) list.sort(byOrder);
  return { byId, children };
}

function descendantsOf(id, children, visited = new Set()) {
  if (visited.has(id)) return [];
  const next = new Set(visited).add(id);
  return (children.get(id) ?? []).flatMap((child) => [
    child,
    ...descendantsOf(child.id, children, next),
  ]);
}

function courseHref(entity, courseId) {
  return entity.source === 'file'
    ? `/courses/${encodeURIComponent(courseId)}/articles/${encodeURIComponent(entity.id)}`
    : `/questions/${entity.id}`;
}

function SourceTag({ source }) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
        source === 'file'
          ? 'bg-accent-soft text-accent'
          : 'bg-surface-2 text-muted',
      ].join(' ')}
    >
      {source === 'file' ? 'Code course' : 'Database'}
    </span>
  );
}

function Catalog({ all, progress, loading, error, reload }) {
  const [query, setQuery] = useState('');
  const { byId, children } = useMemo(() => buildTree(all), [all]);

  const progressById = useMemo(() => {
    const map = new Map();
    for (const entry of [...(progress?.courses ?? []), ...(progress?.skills ?? [])]) {
      if (entry?.id) map.set(entry.id, entry);
    }
    return map;
  }, [progress]);

  const courses = useMemo(() => {
    const skills = all.filter((entity) => entity.kind === 'skill');
    return skills
      .map((skill) => {
        const nodes = descendantsOf(skill.id, children);
        const modules = nodes.filter((entity) => entity.kind === 'module');
        const topics = nodes.filter(
          (entity) => entity.kind === 'article' && entity.role !== 'reference',
        );
        const published = topics.filter(
          (entity) => !entity.contentStatus || entity.contentStatus === 'published',
        );
        return {
          skill,
          modules: modules.length,
          topics: topics.length,
          published: published.length,
        };
      })
      .sort((left, right) => byOrder(left.skill, right.skill));
  }, [all, children]);

  const normalized = query.trim().toLowerCase();
  const visible = normalized
    ? courses.filter(({ skill }) =>
        `${skill.title} ${skill.description ?? ''} ${(skill.tags ?? []).join(' ')}`
          .toLowerCase()
          .includes(normalized),
      )
    : courses;

  const totalModules = courses.reduce((sum, entry) => sum + entry.modules, 0);
  const totalTopics = courses.reduce((sum, entry) => sum + entry.topics, 0);
  const totalPublished = courses.reduce((sum, entry) => sum + entry.published, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Learn"
        title="Courses"
        description="Structured, module-wise learning paths that combine code-based Markdown courses with your saved library answers. Read published topics, track completion, keep private notes and revise with flashcards."
        actions={
          <Link
            to="/revision"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-control bg-surface px-3 text-sm font-medium text-ink transition hover:bg-surface-2"
          >
            <PlayCircle size={15} aria-hidden="true" />
            Revision mode
          </Link>
        }
      />

      {loading && all.length === 0 && (
        <div className="mt-8">
          <CardGridSkeleton count={4} />
        </div>
      )}

      {!loading && error && (
        <div className="mt-8">
          <ErrorState error={error} onRetry={reload} title="Could not load courses" />
        </div>
      )}

      {!loading && !error && all.length === 0 && (
        <div className="mt-8">
          <EmptyState
            icon={BookOpen}
            title="No courses yet"
            description="Create a course from the admin dashboard or add Markdown course files under server/content/courses."
          />
        </div>
      )}

      {!loading && !error && courses.length > 0 && (
        <>
          <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: 'Courses', value: courses.length, icon: BookOpen },
              { label: 'Modules', value: totalModules, icon: Layers },
              { label: 'Planned topics', value: totalTopics, icon: FileText },
              { label: 'Published topics', value: totalPublished, icon: BookMarked },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3 shadow-card"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-bold leading-tight tabular-nums text-ink">
                    {value}
                  </span>
                  <span className="block truncate text-[11px] text-muted">{label}</span>
                </span>
              </div>
            ))}
          </div>

          {progress?.contentOverall?.total > 0 && (
            <div className="mt-4 rounded-card border border-line bg-surface px-4 py-3 shadow-card">
              <ProgressBar
                done={progress.contentOverall.done}
                total={progress.contentOverall.total}
                percent={progress.contentOverall.percent}
                label="Published course topics completed"
              />
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-label">Your catalogue</p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-ink">All courses</h2>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Find a course</span>
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Find a course…"
                className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
          </div>

          {visible.length === 0 ? (
            <p className="mt-5 rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">
              No courses match “{query}”.
            </p>
          ) : (
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {visible.map(({ skill, modules, topics, published }) => {
                const entry = progressById.get(skill.id);
                return (
                  <li key={skill.id} className="min-w-0">
                    <Link
                      to={`/courses/${encodeURIComponent(skill.id)}`}
                      className="group surface-card surface-card-hover flex h-full flex-col p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <SourceTag source={skill.source} />
                          <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-ink transition group-hover:text-accent">
                            {skill.title}
                          </h3>
                        </div>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                          <BookOpen size={18} aria-hidden="true" />
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {skill.description || 'No description provided yet.'}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Layers size={13} aria-hidden="true" />
                          {plural(modules, 'module')}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FileText size={13} aria-hidden="true" />
                          {topics > 0
                            ? `${published}/${topics} topics published`
                            : 'No topics yet'}
                        </span>
                      </div>

                      {entry?.total > 0 && (
                        <div className="mt-4">
                          <ProgressBar
                            compact
                            done={entry.done}
                            total={entry.total}
                            percent={entry.percent}
                            label="Your progress"
                          />
                        </div>
                      )}

                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent">
                        Open course
                        <ArrowRight
                          size={14}
                          aria-hidden="true"
                          className="transition group-hover:translate-x-0.5"
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

function CourseOverview({ course, all, progress, owner }) {
  const { byId, children } = useMemo(() => buildTree(all), [all]);
  const nodes = useMemo(() => descendantsOf(course.id, children), [course.id, children]);
  const modules = nodes.filter((entity) => entity.kind === 'module');
  const parts = nodes.filter((entity) => entity.kind === 'part');
  const articles = nodes.filter((entity) => entity.kind === 'article');
  const topics = articles.filter((entity) => entity.role !== 'reference');
  const publishedTopics = topics.filter(
    (entity) => !entity.contentStatus || entity.contentStatus === 'published',
  );
  const firstPublished = publishedTopics[0] ?? null;

  const progressById = useMemo(() => {
    const map = new Map();
    for (const entry of [
      ...(progress?.courses ?? []),
      ...(progress?.parts ?? []),
      ...(progress?.contentModules ?? []),
      ...(progress?.skills ?? []),
      ...(progress?.modules ?? []),
    ]) {
      if (entry?.id) map.set(entry.id, entry);
    }
    return map;
  }, [progress]);

  const courseProgress = progressById.get(course.id);

  const groups = parts.length
    ? parts.map((part) => ({
        part,
        modules: modules.filter((module) => {
          let current = module;
          const visited = new Set();
          while (current && !visited.has(current.id)) {
            if (current.parentRef === part.id) return true;
            visited.add(current.id);
            current = byId.get(current.parentRef);
          }
          return false;
        }),
      }))
    : [{ part: null, modules }];

  const renderModuleCard = (module) => {
    const topicRows = (children.get(module.id) ?? []).filter(
      (entity) => entity.kind === 'article' && entity.role !== 'reference',
    );
    const published = topicRows.filter(
      (entity) => !entity.contentStatus || entity.contentStatus === 'published',
    );
    const entry = progressById.get(module.id);
    return (
      <li key={module.id} className="surface-card p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-bold leading-snug text-ink">{module.title}</h3>
            <p className="mt-1 text-xs text-muted">
              {published.length > 0
                ? `${published.length} of ${topicRows.length} topics published`
                : 'Material not supplied yet'}
            </p>
          </div>
          {entry?.total > 0 && (
            <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-medium tabular-nums text-muted">
              {entry.done}/{entry.total} done
            </span>
          )}
        </div>

        {topicRows.length > 0 ? (
          <ul className="mt-3 space-y-1 border-t border-line/70 pt-3">
            {topicRows.map((topic) => {
              const locked = topic.contentStatus && topic.contentStatus !== 'published';
              return (
                <li key={topic.id}>
                  <Link
                    to={courseHref(topic, course.id)}
                    className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-ink/85 transition hover:bg-surface-2 hover:text-accent"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FileText size={13} className="shrink-0 text-muted" aria-hidden="true" />
                      <span className="truncate">{topic.title}</span>
                    </span>
                    {locked ? (
                      <ContentStatusBadge status={topic.contentStatus} />
                    ) : (
                      <ArrowRight size={13} className="shrink-0 text-muted" aria-hidden="true" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 border-t border-line/70 pt-3 text-xs text-muted">
            This module’s material has not been supplied yet.
          </p>
        )}
      </li>
    );
  };

  return (
    <div className="min-w-0 animate-rise">
      <div className="surface-card overflow-hidden">
        <div className="border-b border-line bg-gradient-to-br from-accent-soft/80 via-surface to-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <SourceTag source={course.source} />
            {course.difficulty && (
              <span className="rounded-full bg-surface/80 px-2.5 py-0.5 text-[11px] font-medium capitalize text-muted">
                {course.difficulty}
              </span>
            )}
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {course.title}
          </h1>
          {course.description && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {course.description}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Layers size={14} aria-hidden="true" />
              {plural(modules.length, 'module')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText size={14} aria-hidden="true" />
              {topics.length > 0 ? `${publishedTopics.length}/${topics.length} topics published` : 'No topics yet'}
            </span>
            {owner && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                Preparation {topics.length ? Math.round((publishedTopics.length / topics.length) * 100) : 0}%
              </span>
            )}
          </div>

          {(courseProgress?.total > 0 || owner) && (
            <div className="mt-5 max-w-md">
              {courseProgress?.total > 0 ? (
                <ProgressBar
                  done={courseProgress.done}
                  total={courseProgress.total}
                  percent={courseProgress.percent}
                  label="Your course progress"
                />
              ) : (
                <p className="text-xs text-muted">Learning progress: no published topics yet.</p>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {firstPublished && (
              <Link
                to={courseHref(firstPublished, course.id)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-on-accent shadow-sm transition hover:opacity-90"
              >
                <PlayCircle size={16} aria-hidden="true" />
                {courseProgress?.done > 0 ? 'Continue learning' : 'Start learning'}
              </Link>
            )}
            <ExportMenu scope="skill" id={course.id} />
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          {course.outlineStatus === 'awaiting-topic-roadmap' && (
            <p className="rounded-xl border border-line bg-surface-2/60 p-4 text-sm text-muted">
              The part and module outline is ready. Topic titles are waiting for the complete
              roadmap.
            </p>
          )}
          {course.outlineStatus === 'partial-source-imported' && (
            <p className="rounded-xl border border-line bg-surface-2/60 p-4 text-sm leading-relaxed text-muted">
              Supplied learning material is imported. Modules still missing from the source stay
              visible in the syllabus; topics without supplied answers remain pending. Pasted
              widget labels are shown as static text, not interactive exercises.
            </p>
          )}
          {modules.length === 0 ? (
            <EmptyState
              icon={Layers}
              title="No modules yet"
              description="Add modules from the admin dashboard or create a code-based module from the content authoring commands."
            />
          ) : (
            groups.map(({ part, modules: partModules }) => (
              <section key={part?.id ?? 'all'} className="space-y-3">
                {part && (
                  <div className="flex items-center gap-2 pt-2">
                    <span className="section-label">{part.title}</span>
                    <span className="h-px flex-1 bg-line" aria-hidden="true" />
                    <span className="text-[11px] text-muted">
                      {plural(partModules.length, 'module')}
                    </span>
                  </div>
                )}
                <ul className="grid gap-3 md:grid-cols-2">
                  {partModules.map(renderModuleCard)}
                </ul>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function CoursesPage() {
  const { courseId, articleId } = useParams();
  const { owner } = useAuth();
  const { progress } = useStudy();
  const resource = useApiResource(owner ? listOwnerContent : listContent, [Boolean(owner)]);
  const selected = useApiResource(
    (signal) =>
      articleId ? (owner ? readOwnerContent : readContent)(articleId, signal) : Promise.resolve(null),
    [articleId, Boolean(owner)],
  );

  const all = resource.data ?? [];
  const course = all.find((entity) => entity.id === courseId);

  if (resource.loading && all.length === 0) {
    return (
      <div className="mt-4">
        <CardGridSkeleton count={4} />
      </div>
    );
  }

  if (resource.error) {
    return (
      <div className="mt-4">
        <ErrorState error={resource.error} onRetry={resource.reload} title="Could not load courses" />
      </div>
    );
  }

  if (!courseId) {
    return (
      <Catalog
        all={all}
        progress={progress}
        loading={resource.loading}
        error={resource.error}
        reload={resource.reload}
      />
    );
  }

  if (!course) {
    return (
      <div className="mt-4 space-y-4">
        <Link to="/courses" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          <ChevronLeft size={15} aria-hidden="true" /> All courses
        </Link>
        <EmptyState
          icon={BookOpen}
          title="Course not found"
          description="That course does not exist or is not published yet."
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition hover:underline"
        >
          <ChevronLeft size={15} aria-hidden="true" /> All courses
        </Link>
        <span className="text-xs text-muted">
          {course.source === 'file'
            ? 'Markdown source under server/content/courses'
            : 'Stored in MongoDB'}
        </span>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto rounded-2xl border border-line bg-surface p-4 shadow-card">
            <CourseSyllabus
              all={all}
              courseId={course.id}
              articleId={articleId}
              progress={progress}
            />
          </div>
        </aside>

        <div className="min-w-0 space-y-5">
          <details className="rounded-2xl border border-line bg-surface p-4 shadow-card lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-ink">
              Course syllabus
            </summary>
            <div className="mt-3">
              <CourseSyllabus
                all={all}
                courseId={course.id}
                articleId={articleId}
                progress={progress}
              />
            </div>
          </details>

          {articleId ? (
            selected.loading && !selected.data ? (
              <div className="surface-card p-6" role="status">
                <div className="skeleton h-4 w-1/3" />
                <div className="skeleton mt-4 h-8 w-2/3" />
                <div className="skeleton mt-6 h-4 w-full" />
                <div className="skeleton mt-2 h-4 w-5/6" />
                <div className="skeleton mt-2 h-4 w-3/4" />
                <span className="sr-only">Loading learning content…</span>
              </div>
            ) : selected.error ? (
              <ErrorState
                error={selected.error}
                onRetry={selected.reload}
                title="Could not load this topic"
              />
            ) : selected.data ? (
              <ArticleReader article={selected.data} all={all} courseId={course.id} />
            ) : null
          ) : (
            <CourseOverview
              course={course}
              all={all}
              progress={progress}
              owner={Boolean(owner)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
