import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FileText, ListChecks, Plus, RefreshCw } from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';
import { RowControls } from '../../components/admin/RowControls.jsx';
import { SkeletonLine } from '../../components/LoadingState.jsx';
import ContentStatusBadge from '../../components/learning/ContentStatusBadge.jsx';
import { listModules, listQuestions } from '../../api/lms.js';
import { deleteQuestion, reorderQuestions, setQuestionPublished } from '../../api/admin.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { usePreferences } from '../../context/PreferencesContext.jsx';
import { useSkills } from '../../context/SkillsContext.jsx';
import { messageFor } from '../../utilities/apiMessages.js';
import { formatDate, plural } from '../../utilities/format.js';

export default function QuestionsAdminPage() {
  const { preferences } = usePreferences();
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = preferences.adminWorkspace.rowsPerPage;
  const [searchParams, setSearchParams] = useSearchParams();
  const skillsQuery = useSkills();
  const skills = skillsQuery.data ?? [];

  const paramSkillId = searchParams.get('skillId');
  const skillId = skills.some((skill) => skill.id === paramSkillId)
    ? paramSkillId
    : skills[0]?.id ?? '';

  const modulesQuery = useApiResource(
    (signal) => (skillId ? listModules({ skillId }, signal) : Promise.resolve([])),
    [skillId],
  );
  const modules = modulesQuery.data ?? [];

  const paramModuleId = searchParams.get('moduleId');
  const moduleId = modules.some((module) => module.id === paramModuleId)
    ? paramModuleId
    : modules[0]?.id ?? '';

  const questionsQuery = useApiResource(
    (signal) => (moduleId ? listQuestions({ moduleId }, signal) : Promise.resolve([])),
    [moduleId],
  );
  const questions = questionsQuery.data ?? [];
  const pageCount = Math.max(1, Math.ceil(questions.length / pageSize));
  const currentPage = Math.min(pageIndex, pageCount - 1);
  const pageStart = currentPage * pageSize;
  const activeModule = modules.find((module) => module.id === moduleId) ?? null;

  useEffect(() => {
    setPageIndex(0);
  }, [moduleId]);

  useEffect(() => {
    setPageIndex((index) => Math.min(index, pageCount - 1));
  }, [pageCount]);

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [movingId, setMovingId] = useState(null);
  const [publishingId, setPublishingId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const selectSkill = (value) => {
    setPageIndex(0);
    setActionError(null);
    setSearchParams(value ? { skillId: value } : {});
  };
  const selectModule = (value) => {
    setPageIndex(0);
    setActionError(null);
    setSearchParams({ skillId, moduleId: value });
  };

  const move = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= questions.length) return;
    const next = [...questions];
    [next[index], next[target]] = [next[target], next[index]];
    setMovingId(questions[index].id);
    setActionError(null);
    try {
      await reorderQuestions(moduleId, next.map((question) => question.id));
      questionsQuery.reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setMovingId(null);
    }
  };

  const togglePublish = async (question) => {
    setPublishingId(question.id);
    setActionError(null);
    try {
      await setQuestionPublished(question.id, !question.published);
      questionsQuery.reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setPublishingId(null);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteQuestion(confirmTarget.id);
      setConfirmTarget(null);
      questionsQuery.reload();
      modulesQuery.reload();
      skillsQuery.reload();
    } catch (requestError) {
      if (requestError?.code === 'UNPUBLISH_FIRST' || requestError?.status === 404) {
        setConfirmTarget(null);
        setDeleteError(null);
        setActionError(requestError);
        questionsQuery.reload();
        modulesQuery.reload();
        skillsQuery.reload();
        return;
      }
      // HAS_USER_ACTIVITY (learner notes/marks) stays open with the reason.
      setDeleteError(messageFor(requestError));
    } finally {
      setDeleting(false);
    }
  };

  const newQuestionHref = moduleId
    ? `/admin/questions/new?moduleId=${moduleId}${skillId ? `&skillId=${skillId}` : ''}`
    : '/admin/questions/new';

  return (
    <div>
      <PageHeader
        eyebrow="Admin · Content"
        title="Questions"
        description="Each question holds one pasted answer. New questions start as Draft; learners see one only after the question, its module and its project are published. Editing is always allowed. Unpublish before deleting; learner notes or marks block deletion."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => questionsQuery.reload()} disabled={questionsQuery.loading}>
              <RefreshCw size={14} aria-hidden="true" />
              Refresh
            </Button>
            <Link to={newQuestionHref}>
              <Button size="sm" disabled={!moduleId}>
                <Plus size={14} aria-hidden="true" />
                New question
              </Button>
            </Link>
          </>
        }
      />

      {skillsQuery.loading && !skills.length && (
        <div className="mt-6 space-y-2" aria-busy="true" aria-label="Loading questions">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-card border border-line bg-surface p-4">
              <SkeletonLine className="w-1/3" />
            </div>
          ))}
        </div>
      )}

      {!skillsQuery.loading && skillsQuery.error && (
        <div className="mt-6">
          <ErrorState error={skillsQuery.error} onRetry={skillsQuery.reload} title="Could not load skills" />
        </div>
      )}

      {!skillsQuery.loading && !skillsQuery.error && skills.length === 0 && (
        <div className="mt-6">
          <EmptyState
            icon={ListChecks}
            title="Create a skill first"
            description="Questions live inside a module, and modules live inside a skill."
            action={
              <Link to="/admin/skills">
                <Button size="sm">
                  <Plus size={14} aria-hidden="true" />
                  Go to Skills
                </Button>
              </Link>
            }
          />
        </div>
      )}

      {skills.length > 0 && (
        <>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="question-skill-filter" className="block text-xs font-medium text-ink">
                Skill
              </label>
              <select
                id="question-skill-filter"
                value={skillId}
                onChange={(event) => selectSkill(event.target.value)}
                className="mt-1.5 h-9 w-full rounded-lg border border-line bg-surface px-2 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {skills.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="question-module-filter" className="block text-xs font-medium text-ink">
                Module
              </label>
              <select
                id="question-module-filter"
                value={moduleId}
                onChange={(event) => selectModule(event.target.value)}
                disabled={modulesQuery.loading || modules.length === 0}
                className="mt-1.5 h-9 w-full rounded-lg border border-line bg-surface px-2 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60"
              >
                {modules.length === 0 && <option value="">No modules</option>}
                {modules.map((module) => (
                  <option key={module.id} value={module.id}>
                    {module.title} ({module.questionCount})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {modulesQuery.loading && modules.length === 0 && (
            <div className="mt-4 space-y-2" aria-busy="true" aria-label="Loading modules">
              {Array.from({ length: 2 }).map((_, index) => (
                <div key={index} className="rounded-card border border-line bg-surface p-4">
                  <SkeletonLine className="w-1/3" />
                </div>
              ))}
            </div>
          )}

          {!modulesQuery.loading && modulesQuery.error && (
            <div className="mt-4">
              <ErrorState
                error={modulesQuery.error}
                onRetry={modulesQuery.reload}
                title="Could not load modules"
              />
            </div>
          )}

          {!modulesQuery.loading && !modulesQuery.error && modules.length === 0 && (
            <div className="mt-4">
              <EmptyState
                icon={ListChecks}
                title="No modules in this skill"
                description="Add a module before creating questions."
                action={
                  <Link to={`/admin/modules?skillId=${skillId}`}>
                    <Button size="sm">
                      <Plus size={14} aria-hidden="true" />
                      Go to Modules
                    </Button>
                  </Link>
                }
              />
            </div>
          )}

          {modules.length > 0 && (
            <div className="mt-4">
              {questionsQuery.loading && !questions.length && (
                <div className="space-y-2" aria-busy="true" aria-label="Loading questions">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="rounded-card border border-line bg-surface p-4">
                      <SkeletonLine className="w-1/2" />
                      <SkeletonLine className="mt-2 w-1/3" />
                    </div>
                  ))}
                </div>
              )}

              {!questionsQuery.loading && questionsQuery.error && (
                <ErrorState error={questionsQuery.error} onRetry={questionsQuery.reload} title="Could not load questions" />
              )}

              {!questionsQuery.loading && !questionsQuery.error && questions.length === 0 && (
                <EmptyState
                  icon={FileText}
                  title="No questions in this module"
                  description="Paste the first answer, then publish the question, its module and its project to make it visible to learners."
                  action={
                    <Link to={newQuestionHref}>
                      <Button size="sm">
                        <Plus size={14} aria-hidden="true" />
                        New question
                      </Button>
                    </Link>
                  }
                />
              )}

              {questions.length > 0 && (
                <ul className="admin-list rounded-card border border-line bg-surface shadow-card">
                  {questions.slice(pageStart, pageStart + pageSize).map((question, offset) => {
                    const index = pageStart + offset;
                    return (
                    <li key={question.id} className="p-3 sm:p-4">
                      <div className="admin-row">
                        <div className="min-w-0 flex-1">
                          <div className="flex min-w-0 items-center gap-2">
                            <Link
                              to={`/admin/questions/${question.id}/edit`}
                              className="truncate text-sm font-medium text-ink hover:text-accent"
                            >
                              {question.title}
                            </Link>
                            <ContentStatusBadge status={question.published ? 'published' : 'draft'} />
                          </div>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                            <span>{plural(question.tags?.length ?? 0, 'tag')}</span>
                            {!question.published && <span>Hidden from learners until published</span>}
                            {question.updatedAt && <span>updated {formatDate(question.updatedAt)}</span>}
                            {question.tags?.slice(0, 4).map((tag) => (
                              <span key={tag} className="rounded bg-surface-2 px-1.5 py-0.5 text-[11px]">
                                {tag}
                              </span>
                            ))}
                          </p>
                        </div>
                        <Link
                          to={`/questions/${question.id}`}
                          className="inline-flex rounded-lg px-2 py-1 text-xs text-muted hover:bg-surface-2 hover:text-ink"
                        >
                          View
                        </Link>
                        <RowControls
                          name={question.title}
                          published={question.published}
                          onTogglePublish={() => togglePublish(question)}
                          onUp={() => move(index, -1)}
                          onDown={() => move(index, 1)}
                          upDisabled={index === 0}
                          downDisabled={index === questions.length - 1}
                          onDelete={() => {
                            setDeleteError(null);
                            setConfirmTarget(question);
                          }}
                          deleteDisabled={question.published}
                          deleteDisabledReason={
                            question.published
                              ? 'Delete unavailable: unpublish this question before deleting it.'
                              : undefined
                          }
                          busy={movingId === question.id || publishingId === question.id}
                        />
                      </div>
                    </li>
                  ); })}
                </ul>
              )}
            </div>
          )}

          {actionError && (
            <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
              {messageFor(actionError)}
            </p>
          )}

          {activeModule && (
            <p className="mt-3 text-xs text-muted">
              {plural(activeModule.questionCount, 'question')} in {activeModule.title}. Delete is available only
              after unpublishing, and is blocked when any learner added notes or marks. Your own private state is
              removed with the question.
            </p>
          )}
          {pageCount > 1 && <nav aria-label="Question pages" className="settings-actions mt-4"><Button variant="secondary" disabled={currentPage === 0} onClick={() => setPageIndex(currentPage - 1)}>Previous page</Button><span>Page {currentPage + 1} of {pageCount}</span><Button variant="secondary" disabled={currentPage >= pageCount - 1} onClick={() => setPageIndex(currentPage + 1)}>Next page</Button></nav>}
        </>
      )}

      <ConfirmDialog
        open={Boolean(confirmTarget)}
        title="Delete this question?"
        message={
          confirmTarget
            ? 'The answer, its tags and your own private progress, favourites or notes attached to it are permanently removed. Deletion is blocked when any learner has notes or marks on this question.'
            : ''
        }
        requireText={confirmTarget?.title ?? null}
        busy={deleting}
        error={deleteError}
        onCancel={() => {
          setConfirmTarget(null);
          setDeleteError(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
