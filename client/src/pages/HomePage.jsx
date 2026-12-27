import { EMPTY_LIST } from '../utilities/contentTree.js';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Brain,
  FileText,
  Layers,
  ListChecks,
  RefreshCw,
  Search,
  Star,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Button, { buttonClasses } from '../components/Button.jsx';
import { CardGridSkeleton } from '../components/LoadingState.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { listContent } from '../api/content.js';
import { useSkills } from '../context/SkillsContext.jsx';
import { useStudy } from '../context/StudyContext.jsx';
import { useApiResource } from '../utilities/useApiResource.js';
import { plural, sumBy } from '../utilities/format.js';

function StatTile({ icon: Icon, label, value }) {
  return (
    <div className="workspace-stat flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3 shadow-card">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
        <Icon size={17} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-lg font-bold leading-tight tabular-nums text-ink">{value}</span>
        <span className="block truncate text-xs text-muted">{label}</span>
      </span>
    </div>
  );
}

export default function HomePage() {
  const { skills, loading, error, reload } = useSkills();
  const contentResource = useApiResource(listContent, []);
  const { progress } = useStudy();

  const content = contentResource.data ?? EMPTY_LIST;
  const courses = useMemo(
    () => content.filter((entity) => entity.kind === 'skill'),
    [content],
  );
  const moduleCount = content.filter((entity) => entity.kind === 'module').length;
  const publishedTopicCount = content.filter(
    (entity) =>
      entity.kind === 'article' &&
      entity.role !== 'reference' &&
      (!entity.contentStatus || entity.contentStatus === 'published'),
  ).length;

  const answerTotal = sumBy(skills, 'questionCount');
  const courseProgress = useMemo(() => {
    const map = new Map();
    for (const entry of [...(progress?.courses ?? []), ...(progress?.skills ?? [])]) {
      if (entry?.id) map.set(entry.id, entry);
    }
    return map;
  }, [progress]);

  const everythingEmpty =
    !loading && !contentResource.loading && skills.length === 0 && courses.length === 0;

  return (
    <div>
      <PageHeader
        eyebrow="Learn With Suman"
        title="Your learning workspace"
        description="Read structured courses, practise interview answers, keep private notes and revise what you miss — all backed by code files and your local MongoDB."
        actions={
          <>
            <Link to="/courses" className={buttonClasses({ variant: 'primary' })}>
              <BookOpen size={14} aria-hidden="true" />
              Browse courses
            </Link>
            <Link to="/search" className={buttonClasses({ variant: 'secondary' })}>
              <Search size={14} aria-hidden="true" />
              Search everything
            </Link>
          </>
        }
      />

      {!loading && error && skills.length === 0 && (
        <div className="mt-8">
          <ErrorState error={error} onRetry={reload} title="Could not load your library" />
        </div>
      )}

      {everythingEmpty && (
        <div className="mt-8">
          <EmptyState
            icon={BookOpen}
            title="Your workspace is ready"
            description="No courses or saved answers exist yet. Create content in Admin or add Markdown course files under server/content/courses."
            hint="You can also run npm --prefix server run seed:sample to insert demo answers without deleting anything."
            action={
              <Button variant="secondary" onClick={reload}>
                <RefreshCw size={14} aria-hidden="true" />
                Check again
              </Button>
            }
          />
        </div>
      )}

      {!everythingEmpty && (
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile icon={BookOpen} label="Courses" value={courses.length} />
            <StatTile icon={Layers} label="Modules" value={moduleCount} />
            <StatTile icon={FileText} label="Published topics" value={publishedTopicCount} />
            <StatTile icon={ListChecks} label="Saved answers" value={answerTotal} />
          </div>

          <div className="mt-3 min-h-[3.5rem]">
            {progress?.contentOverall?.total > 0 && (
              <div className="workspace-progress rounded-card border border-line bg-surface px-4 py-3 shadow-card">
                <ProgressBar
                  done={progress.contentOverall.done}
                  total={progress.contentOverall.total}
                  percent={progress.contentOverall.percent}
                  label="Course topics completed"
                />
              </div>
            )}
          </div>

          <section className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="section-label">Structured learning</p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-ink">Courses</h2>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                View all
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {contentResource.loading && courses.length === 0 && (
              <div className="mt-4">
                <CardGridSkeleton count={4} />
              </div>
            )}

            {contentResource.error && (
              <div className="mt-4">
                <ErrorState
                  error={contentResource.error}
                  onRetry={contentResource.reload}
                  title="Could not load courses"
                />
              </div>
            )}

            {!contentResource.loading && !contentResource.error && courses.length === 0 && (
              <p className="mt-4 rounded-xl border border-dashed border-line bg-surface p-5 text-sm text-muted">
                No courses yet. Add modules and topics from code using the content authoring
                commands, or create a database skill in Admin.
              </p>
            )}

            {courses.length > 0 && (
              <ul className="mt-3 grid gap-4 sm:grid-cols-2">
                {courses.map((course) => {
                  const entry = courseProgress.get(course.id);
                  return (
                    <li key={course.id} className="min-w-0">
                      <Link
                        to={`/courses/${encodeURIComponent(course.id)}`}
                        className="group surface-card surface-card-hover flex h-full flex-col p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span
                              className={[
                                'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
                                course.source === 'file'
                                  ? 'bg-accent-soft text-accent'
                                  : 'bg-surface-2 text-muted',
                              ].join(' ')}
                            >
                              {course.source === 'file' ? 'Code course' : 'Database'}
                            </span>
                            <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-ink transition group-hover:text-accent">
                              {course.title}
                            </h3>
                          </div>
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                            <BookOpen size={18} aria-hidden="true" />
                          </span>
                        </div>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                          {course.description || 'No description yet.'}
                        </p>

                        {entry?.total > 0 && (
                          <div className="mt-4">
                            <ProgressBar
                              compact
                              done={entry.done}
                              total={entry.total}
                              percent={entry.percent}
                              label="Progress"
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
          </section>

          {/* Sections below the course list wait for it to settle, so late data cannot shift painted content (CLS). */}
          {!contentResource.loading && (
          <section className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="section-label">Quick study</p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-ink">Study tools</h2>
              </div>
            </div>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {[
                {
                  to: '/revision',
                  icon: Brain,
                  title: 'Revision cards',
                  text: 'Flip answers and repeat only what you missed.',
                },
                {
                  to: '/favorites',
                  icon: Star,
                  title: 'Favorites',
                  text: 'Starred answers and course topics in one list.',
                },
                {
                  to: '/search',
                  icon: Search,
                  title: 'Unified search',
                  text: 'Search database answers and published course articles together.',
                },
              ].map(({ to, icon: Icon, title, text }) => (
                <li key={to}>
                  <Link to={to} className="surface-card surface-card-hover block h-full p-4">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-ink">{title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          )}

          {!contentResource.loading && skills.length > 0 && (
            <section className="mt-10">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="section-label">Saved library</p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-ink">
                    Question skills
                  </h2>
                </div>
                <span className="text-xs text-muted">
                  {plural(sumBy(skills, 'moduleCount'), 'module')} ·{' '}
                  {plural(answerTotal, 'saved answer')}
                </span>
              </div>

              <ul className="mt-3 grid gap-4 sm:grid-cols-2">
                {skills.map((skill) => {
                  const entry = courseProgress.get(skill.id);
                  return (
                    <li key={skill.id} className="min-w-0">
                      <Link
                        to={`/skills/${skill.id}`}
                        className="group surface-card surface-card-hover flex h-full flex-col p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-lg font-bold leading-snug text-ink group-hover:text-accent">
                            {skill.name}
                          </h3>
                          <span className="shrink-0 rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-medium text-muted">
                            {plural(skill.questionCount, 'answer')}
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                          {skill.description || 'No description yet.'}
                        </p>
                        {entry?.total > 0 && (
                          <div className="mt-4">
                            <ProgressBar
                              compact
                              done={entry.done}
                              total={entry.total}
                              percent={entry.percent}
                              label="Progress"
                            />
                          </div>
                        )}
                        <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-muted">
                          <span>{plural(skill.moduleCount, 'module')}</span>
                          <span aria-hidden="true">·</span>
                          <span>{plural(skill.questionCount, 'saved item')}</span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
