import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Layers, Lock } from 'lucide-react';
import ErrorState from '../ErrorState.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { listOwnerContent } from '../../api/content.js';
import { useStudy } from '../../context/StudyContext.jsx';
import { EMPTY_LIST, fileCourseSummaries } from '../../utilities/contentTree.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { plural } from '../../utilities/format.js';

/**
 * Read-only list of file-backed courses for the admin dashboard. Opening a
 * course uses the normal learner route so all study tools keep working, while
 * file courses stay uneditable and undeletable in Admin.
 */
export default function CodeCoursesPanel() {
  const resource = useApiResource(listOwnerContent, []);
  const { progress } = useStudy();
  const entities = resource.data ?? EMPTY_LIST;
  const courses = useMemo(() => fileCourseSummaries(entities), [entities]);
  const progressById = useMemo(() => {
    const map = new Map();
    for (const entry of [...(progress?.courses ?? []), ...(progress?.skills ?? [])]) {
      if (entry?.id) map.set(entry.id, entry);
    }
    return map;
  }, [progress]);

  return (
    <section className="mt-6" aria-labelledby="admin-code-courses-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="section-label">Structured learning</p>
          <h2
            id="admin-code-courses-title"
            className="mt-1 text-xl font-bold tracking-tight text-ink"
          >
            Code courses
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">
            File-based courses are read-only in Admin. Open one to use the normal learner features
            for progress, favorites and notes. To change or remove a course, edit the files under{' '}
            <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[11px]">
              server/content/courses
            </code>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted">
            {plural(courses.length, 'course')}
          </span>
          <Link
            to="/admin/content"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            Content manager
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {resource.loading && courses.length === 0 && (
        <div
          className="mt-4 grid gap-4 sm:grid-cols-2"
          aria-busy="true"
          aria-label="Loading code courses"
        >
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="skeleton h-44" />
          ))}
        </div>
      )}

      {resource.error && (
        <div className="mt-4">
          <ErrorState
            error={resource.error}
            onRetry={resource.reload}
            title="Could not load code courses"
          />
        </div>
      )}

      {!resource.loading && !resource.error && courses.length === 0 && (
        <p className="mt-4 rounded-xl border border-dashed border-line bg-surface p-5 text-sm text-muted">
          No code courses found under{' '}
          <code className="font-mono text-[11px]">server/content/courses</code>.
        </p>
      )}

      {!resource.error && courses.length > 0 && (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {courses.map(({ course, moduleCount, topicCount, publishedTopicCount }) => {
            const entry = progressById.get(course.id);
            return (
              <li key={course.id} className="min-w-0">
                <Link
                  to={`/courses/${encodeURIComponent(course.id)}`}
                  className="group surface-card surface-card-hover flex h-full flex-col p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
                          Code course
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-0.5 text-[11px] font-medium text-muted">
                          <Lock size={11} aria-hidden="true" />
                          Read-only in Admin
                        </span>
                      </div>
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

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers size={13} aria-hidden="true" />
                      {plural(moduleCount, 'module')}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileText size={13} aria-hidden="true" />
                      {topicCount > 0
                        ? `${publishedTopicCount}/${topicCount} topics published`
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
  );
}
