import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Layers, Loader2, Plus, RefreshCw, X } from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';
import { RowControls } from '../../components/admin/RowControls.jsx';
import { SkeletonLine } from '../../components/LoadingState.jsx';
import ContentStatusBadge from '../../components/learning/ContentStatusBadge.jsx';
import { listModules } from '../../api/lms.js';
import { createModule, deleteModule, reorderModules, setModulePublished, updateModule } from '../../api/admin.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { useSkills } from '../../context/SkillsContext.jsx';
import { messageFor } from '../../utilities/apiMessages.js';
import { MODULE_TYPE_LABELS } from '../../utilities/moduleTypes.js';
import { plural } from '../../utilities/format.js';
import { findDuplicate } from '../../utilities/validation.js';

const inputClass =
  'mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60';

const TYPES = Object.keys(MODULE_TYPE_LABELS);

export default function ModulesAdminPage() {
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
  const activeSkill = skills.find((skill) => skill.id === skillId) ?? null;

  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ title: '', type: 'qa' });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', type: 'qa' });

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [movingId, setMovingId] = useState(null);
  const [publishingId, setPublishingId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const createDuplicate = findDuplicate(modules, form.title, { valueKey: 'title' });
  const editDuplicate = findDuplicate(modules, editForm.title, {
    valueKey: 'title',
    excludeId: editingId,
  });

  const selectSkill = (value) => {
    setEditingId(null);
    setCreating(false);
    setFormError(null);
    setActionError(null);
    setSearchParams(value ? { skillId: value } : {});
  };

  const reloadAll = () => {
    skillsQuery.reload();
    modulesQuery.reload();
  };

  const submitCreate = async (event) => {
    event.preventDefault();
    if (!skillId || createDuplicate) return;
    setSaving(true);
    setFormError(null);
    try {
      await createModule({ skillId, title: form.title, type: form.type });
      skillsQuery.reload();
      setForm({ title: '', type: 'qa' });
      setCreating(false);
      modulesQuery.reload();
    } catch (requestError) {
      setFormError(requestError);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (module) => {
    setEditingId(module.id);
    setEditForm({ title: module.title, type: module.type ?? 'qa' });
    setActionError(null);
  };

  const submitEdit = async (event) => {
    event.preventDefault();
    if (editDuplicate) return;
    setSaving(true);
    setActionError(null);
    try {
      await updateModule(editingId, editForm);
      setEditingId(null);
      modulesQuery.reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setSaving(false);
    }
  };

  const move = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= modules.length) return;
    const next = [...modules];
    [next[index], next[target]] = [next[target], next[index]];
    setMovingId(modules[index].id);
    setActionError(null);
    try {
      await reorderModules(skillId, next.map((module) => module.id));
      modulesQuery.reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setMovingId(null);
    }
  };

  const togglePublish = async (module) => {
    setPublishingId(module.id);
    setActionError(null);
    try {
      await setModulePublished(module.id, !module.published);
      modulesQuery.reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setPublishingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!confirmTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteModule(confirmTarget.id);
      setConfirmTarget(null);
      modulesQuery.reload();
      skillsQuery.reload();
    } catch (requestError) {
      // State may have changed since the list loaded. Close the dialog,
      // refresh the counts, and report the authoritative server message.
      if (
        requestError?.code === 'HAS_CHILDREN' ||
        requestError?.code === 'UNPUBLISH_FIRST' ||
        requestError?.status === 404
      ) {
        setConfirmTarget(null);
        setDeleteError(null);
        setActionError(requestError);
        modulesQuery.reload();
        skillsQuery.reload();
        return;
      }
      setDeleteError(messageFor(requestError));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Admin · Content"
        title="Modules"
        description="Modules group questions inside a skill/project. New modules start as Draft; learners see a module only after it, its project and its questions are published. Editing is always allowed. Unpublish before deleting; modules with questions or learner notes/marks cannot be deleted."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={reloadAll} disabled={skillsQuery.loading || modulesQuery.loading}>
              <RefreshCw size={14} aria-hidden="true" />
              Refresh
            </Button>
            <Button size="sm" onClick={() => setCreating(true)} disabled={!skillId || creating}>
              <Plus size={14} aria-hidden="true" />
              New module
            </Button>
          </>
        }
      />

      {skillsQuery.loading && !skills.length && (
        <div className="mt-6 space-y-2" aria-busy="true" aria-label="Loading modules">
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
            icon={Layers}
            title="Create a skill first"
            description="Modules live inside a skill, so the library needs at least one skill before you can add modules."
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
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <label htmlFor="module-skill-filter" className="text-sm font-medium text-ink">
              Skill
            </label>
            <select
              id="module-skill-filter"
              value={skillId}
              onChange={(event) => selectSkill(event.target.value)}
              className="h-9 w-full rounded-lg border border-line bg-surface px-2 text-sm text-ink focus:border-accent focus:outline-none sm:w-64"
            >
              {skills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.name} ({skill.moduleCount})
                </option>
              ))}
            </select>
            {activeSkill && (
              <p className="text-xs text-muted">
                {plural(activeSkill.moduleCount, 'module')} · {plural(activeSkill.questionCount, 'question')} in this skill
              </p>
            )}
          </div>

          {creating && (
            <form onSubmit={submitCreate} className="mt-4 rounded-card border border-line bg-surface p-4 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-ink">
                  New module in {activeSkill?.name ?? 'this skill'}
                </h2>
                <button
                  type="button"
                  aria-label="Close new module form"
                  onClick={() => {
                    setCreating(false);
                    setFormError(null);
                  }}
                  className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_180px]">
                <div>
                  <label htmlFor="module-title" className="block text-sm font-medium text-ink">
                    Title <span className="text-danger">*</span>
                  </label>
                  <input
                    id="module-title"
                    value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                    maxLength={160}
                    required
                    autoFocus
                    placeholder="Java Fundamentals"
                    aria-invalid={Boolean(createDuplicate) || undefined}
                    aria-describedby={createDuplicate ? 'module-title-duplicate' : undefined}
                    className={inputClass}
                  />
                  {createDuplicate && (
                    <p id="module-title-duplicate" role="alert" className="mt-1.5 text-xs text-danger">
                      A module with this title already exists in this skill.
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="module-type" className="block text-sm font-medium text-ink">
                    Type
                  </label>
                  <select
                    id="module-type"
                    value={form.type}
                    onChange={(event) => setForm({ ...form, type: event.target.value })}
                    className={inputClass}
                  >
                    {TYPES.map((type) => (
                      <option key={type} value={type}>
                        {MODULE_TYPE_LABELS[type]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {formError && (
                <p role="alert" className="mt-3 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
                  {messageFor(formError)}
                </p>
              )}

              <div className="mt-4 flex gap-2">
                <Button
                  type="submit"
                  size="sm"
                  disabled={saving || !form.title.trim() || Boolean(createDuplicate)}
                >
                  {saving ? (
                    <>
                      <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                      Creating…
                    </>
                  ) : (
                    'Create module'
                  )}
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setCreating(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {actionError && (
            <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
              {messageFor(actionError)}
            </p>
          )}

          <div className="mt-4">
            {modulesQuery.loading && !modules.length && (
              <div className="space-y-2" aria-busy="true" aria-label="Loading modules">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="rounded-card border border-line bg-surface p-4">
                    <SkeletonLine className="w-1/3" />
                  </div>
                ))}
              </div>
            )}

            {!modulesQuery.loading && modulesQuery.error && (
              <ErrorState error={modulesQuery.error} onRetry={modulesQuery.reload} title="Could not load modules" />
            )}

            {!modulesQuery.loading && !modulesQuery.error && modules.length === 0 && (
              <EmptyState
                icon={Layers}
                title="No modules in this skill"
                description="Add the first module to start grouping answers."
                action={
                  <Button size="sm" onClick={() => setCreating(true)}>
                    <Plus size={14} aria-hidden="true" />
                    New module
                  </Button>
                }
              />
            )}

            {modules.length > 0 && (
              <ul className="surface-card admin-list rounded-card border border-line bg-surface shadow-card">
                {modules.map((module, index) => (
                  <li key={module.id} className="p-3 sm:p-4">
                    {editingId === module.id ? (
                      <form onSubmit={submitEdit} className="space-y-2">
                        <div className="grid gap-2 sm:grid-cols-[1fr_180px]">
                          <div>
                            <label htmlFor={`edit-module-title-${module.id}`} className="block text-xs font-medium text-ink">
                              Title
                            </label>
                            <input
                              id={`edit-module-title-${module.id}`}
                              value={editForm.title}
                              onChange={(event) => setEditForm({ ...editForm, title: event.target.value })}
                              maxLength={160}
                              required
                              aria-invalid={Boolean(editDuplicate) || undefined}
                              aria-describedby={
                                editDuplicate ? `edit-module-title-duplicate-${module.id}` : undefined
                              }
                              className={inputClass}
                            />
                            {editDuplicate && (
                              <p
                                id={`edit-module-title-duplicate-${module.id}`}
                                role="alert"
                                className="mt-1.5 text-xs text-danger"
                              >
                                A module with this title already exists in this skill.
                              </p>
                            )}
                          </div>
                          <div>
                            <label htmlFor={`edit-module-type-${module.id}`} className="block text-xs font-medium text-ink">
                              Type
                            </label>
                            <select
                              id={`edit-module-type-${module.id}`}
                              value={editForm.type}
                              onChange={(event) => setEditForm({ ...editForm, type: event.target.value })}
                              className={inputClass}
                            >
                              {TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {MODULE_TYPE_LABELS[type]}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="flex gap-2 pt-1">
                          <Button
                            type="submit"
                            size="sm"
                            disabled={saving || !editForm.title.trim() || Boolean(editDuplicate)}
                          >
                            Save
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => setEditingId(null)}>
                            Cancel
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <div className="admin-row">
                        <div className="min-w-0 flex-1">
                          <div className="flex min-w-0 items-center gap-2">
                            <Link
                              to={`/admin/questions?skillId=${skillId}&moduleId=${module.id}`}
                              className="truncate text-sm font-medium text-ink hover:text-accent"
                            >
                              {module.title}
                            </Link>
                            <ContentStatusBadge status={module.published ? 'published' : 'draft'} />
                          </div>
                          <p className="mt-0.5 truncate text-xs text-muted">
                            {MODULE_TYPE_LABELS[module.type] ?? module.type} · {plural(module.questionCount, 'question')}
                            {!module.published ? ' · Hidden from learners until published' : ''}
                          </p>
                        </div>
                        <Link
                          to={`/admin/questions/new?moduleId=${module.id}&skillId=${skillId}`}
                          className="inline-flex rounded-lg px-2 py-1 text-xs text-muted hover:bg-surface-2 hover:text-ink"
                        >
                          Add question
                        </Link>
                        <RowControls
                          name={module.title}
                          published={module.published}
                          onTogglePublish={() => togglePublish(module)}
                          onUp={() => move(index, -1)}
                          onDown={() => move(index, 1)}
                          upDisabled={index === 0}
                          downDisabled={index === modules.length - 1}
                          onEdit={() => startEdit(module)}
                          onDelete={() => {
                            setDeleteError(null);
                            setConfirmTarget(module);
                          }}
                          deleteDisabled={module.published || module.questionCount > 0}
                          deleteDisabledReason={
                            module.published
                              ? 'Delete unavailable: unpublish this module before deleting it.'
                              : module.questionCount > 0
                                ? `Delete unavailable: this module still has ${plural(module.questionCount, 'question')}. Remove its questions first.`
                                : undefined
                          }
                          busy={movingId === module.id || publishingId === module.id}
                        />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(confirmTarget)}
        title="Delete this module?"
        message={
          confirmTarget
            ? `"${confirmTarget.title}" will be permanently removed.${confirmTarget.questionCount > 0 ? ` It still has ${plural(confirmTarget.questionCount, 'question')}, so deletion is refused until they are removed.` : ''} If any learner has notes or marks on this module, deletion is blocked.`
            : ''
        }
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
