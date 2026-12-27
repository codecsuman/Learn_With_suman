import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Sparkles,
  CheckCircle2,
  FileText,
  Layers,
  ListChecks,
  PenLine,
  RefreshCw,
  Star,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import Button from '../../components/Button.jsx';
import { SkeletonLine } from '../../components/LoadingState.jsx';
import CodeCoursesPanel from '../../components/admin/CodeCoursesPanel.jsx';
import { getAdminStats } from '../../api/admin.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatDate, plural } from '../../utilities/format.js';

function StatTile({ icon: Icon, label, value, hint }) {
  return (
    <div className="workspace-stat rounded-card border border-line bg-surface p-4 shadow-card">
      <div className="flex items-center gap-2 text-muted">
        <Icon size={15} aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-semibold leading-none text-ink">{value}</p>
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading dashboard">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="rounded-card border border-line bg-surface p-4">
            <SkeletonLine className="w-1/2" />
            <SkeletonLine className="mt-3 h-6 w-1/3" />
          </div>
        ))}
      </div>
      <SkeletonLine className="h-32 w-full" />
    </div>
  );
}

export default function AdminDashboardPage() {
  const { owner } = useAuth();
  const { data, error, loading, reload } = useApiResource((signal) => getAdminStats(signal), []);

  const counts = data?.counts;
  const isEmpty = counts && counts.skills === 0 && counts.questions === 0;

  return (
    <div>
      <PageHeader
        eyebrow="Admin"
        title="Dashboard"
        description={`Signed in as ${owner?.displayName || owner?.username}. Database counts come from MongoDB; code courses come from your course files.`}
        actions={
          <Button variant="secondary" size="sm" onClick={reload} disabled={loading}>
            <RefreshCw size={14} aria-hidden="true" />
            Refresh
          </Button>
        }
      />

      <div className="mt-6">
        {loading && !data && <DashboardSkeleton />}

        {!loading && error && (
          <ErrorState error={error} onRetry={reload} title="Could not load dashboard counts" />
        )}

        {data && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <StatTile icon={BookOpen} label="Skills" value={counts.skills} hint="Top-level subjects" />
            <StatTile icon={Layers} label="Modules" value={counts.modules} hint="Groups inside skills" />
            <StatTile icon={ListChecks} label="Questions" value={counts.questions} hint="Saved items with answers" />
            <StatTile icon={CheckCircle2} label="Marked done" value={counts.done} hint="Owner study progress" />
            <StatTile icon={Star} label="Favorites" value={counts.favorites} hint="Starred items" />
            <StatTile icon={PenLine} label="Notes" value={counts.notes} hint="Private notes written" />
          </div>
        )}

        <CodeCoursesPanel />

        {data && (
          <>
            {isEmpty ? (
              <div className="mt-6">
                <EmptyState
                  icon={FileText}
                  title="Database library is empty"
                  description="No website-managed skills or questions are stored in MongoDB yet. File-based code courses stay available above and in the learner view."
                  hint="Create content from Skills → Modules → Questions in the admin menu, or run: npm --prefix server run seed:sample — it only inserts what is missing and never deletes anything."
                  action={
                    <Button variant="secondary" onClick={reload}>
                      <RefreshCw size={14} aria-hidden="true" />
                      Check again
                    </Button>
                  }
                />
              </div>
            ) : (
              <section className="mt-6 rounded-card border border-line bg-surface shadow-card">
                <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
                  <h2 className="text-sm font-semibold text-ink">Recently updated</h2>
                  <span className="text-xs text-muted">{plural(data.recentQuestions.length, 'item')}</span>
                </div>

                {data.recentQuestions.length === 0 ? (
                  <p className="px-4 py-6 text-sm text-muted">No questions exist yet.</p>
                ) : (
                  <ul className="admin-list">
                    {data.recentQuestions.map((question) => (
                      <li key={question.id}>
                        <Link
                          to={`/questions/${question.id}`}
                          className="group flex items-center gap-3 px-4 py-3 transition"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-ink group-hover:text-accent">
                              {question.title}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-muted">
                              {[question.skillName, question.moduleTitle].filter(Boolean).join(' / ') || 'Unlinked'}
                              {question.updatedAt ? ` · updated ${formatDate(question.updatedAt)}` : ''}
                            </span>
                          </span>
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="shrink-0 text-muted transition group-hover:text-accent"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            <section className="mt-6 rounded-card border border-line bg-surface p-4 shadow-card">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Sparkles size={15} aria-hidden="true" />
                Content editing is live
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm text-muted">
                <li>• Owner-only create, edit, delete and reorder for database skills, modules and questions.</li>
                <li>• File-based code courses are read-only here: open them with all learner tools, but edit or delete files in your editor.</li>
                <li>• Answers pasted from a chat are sanitised on the server before they are stored.</li>
                <li>• These counts are live queries, not demo data.</li>
              </ul>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
                <Link to="/admin/skills" className="text-accent hover:underline">
                  Manage skills
                </Link>
                <Link to="/admin/modules" className="text-accent hover:underline">
                  Manage modules
                </Link>
                <Link to="/admin/questions" className="text-accent hover:underline">
                  Manage questions
                </Link>
                <Link
                  to="/"
                  className="ml-auto inline-flex items-center gap-1.5 text-muted hover:text-ink"
                >
                  View as learner
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
