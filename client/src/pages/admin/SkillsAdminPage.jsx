import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Loader2, Plus, RefreshCw, X } from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';
import { RowControls } from '../../components/admin/RowControls.jsx';
import { SkeletonLine } from '../../components/LoadingState.jsx';
import ContentStatusBadge from '../../components/learning/ContentStatusBadge.jsx';

import { createSkill, deleteSkill, reorderSkills, setSkillPublished, updateSkill } from '../../api/admin.js';
import { useSkills } from '../../context/SkillsContext.jsx';
import { messageFor } from '../../utilities/apiMessages.js';
import { plural } from '../../utilities/format.js';
import { findDuplicate } from '../../utilities/validation.js';

const inputClass =
  'mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60';

export default function SkillsAdminPage() {
  const { skills: data, loading, error, reload } = useSkills();
  const skills = data ?? [];

  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', description: '' });

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [movingId, setMovingId] = useState(null);
  const [publishingId, setPublishingId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const createDuplicate = findDuplicate(skills, form.name, { valueKey: 'name' });
  const editDuplicate = findDuplicate(skills, editForm.name, {
    valueKey: 'name',
    excludeId: editingId,
  });

  const submitCreate = async (event) => {
    event.preventDefault();
    if (createDuplicate) return;
    setSaving(true);
    setFormError(null);
    try {
      await createSkill({ name: form.name, description: form.description });
      setForm({ name: '', description: '' });
      setCreating(false);
      reload();
    } catch (requestError) {
      setFormError(requestError);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (skill) => {
    setEditingId(skill.id);
    setEditForm({ name: skill.name, description: skill.description ?? '' });
    setActionError(null);
  };

  const submitEdit = async (event) => {
    event.preventDefault();
    if (editDuplicate) return;
    setSaving(true);
    setActionError(null);
    try {
      await updateSkill(editingId, editForm);
      setEditingId(null);
      reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setSaving(false);
    }
  };

  const move = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= skills.length) return;
    const next = [...skills];
    [next[index], next[target]] = [next[target], next[index]];
    setMovingId(skills[index].id);
    setActionError(null);
    try {
      await reorderSkills(next.map((skill) => skill.id));
      reload();
    } catch (requestError) {
      setActionError(requestError);
    } finally {
      setMovingId(null);
    }
  };

  const togglePublish = async (skill) => {
    setPublishingId(skill.id);
    setActionError(null);
    try {
      await setSkillPublished(skill.id, !skill.published);
      reload();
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
      await deleteSkill(confirmTarget.id, 'DELETE');
      setConfirmTarget(null);
      reload();
    } catch (requestError) {
      // Stale publish/child state: close the dialog, refresh, and show the
      // server's message. Learner-activity blocks stay visible in the dialog.
      if (
        requestError?.code === 'HAS_CHILDREN' ||
        requestError?.code === 'UNPUBLISH_FIRST' ||
        requestError?.status === 404
      ) {
        setConfirmTarget(null);
        setDeleteError(null);
        setActionError(requestError);
        reload();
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
        title="Skills"
        description="A skill is a learning project. New projects start as Draft; publish the project, its modules and its questions to make them visible to learners. Editing is always allowed. Delete requires the project to be unpublished, typed DELETE confirmation, and no learner notes or marks inside it."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={reload} disabled={loading}>
              <RefreshCw size={14} aria-hidden="true" />
              Refresh
            </Button>
            <Button size="sm" onClick={() => setCreating(true)} disabled={creating}>
              <Plus size={14} aria-hidden="true" />
              New skill
            </Button>
          </>
        }
      />

      {creating && (
        <form onSubmit={submitCreate} className="mt-5 rounded-card border border-line bg-surface p-4 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-ink">New skill</h2>
            <button
              type="button"
              aria-label="Close new skill form"
              onClick={() => {
                setCreating(false);
                setFormError(null);
              }}
              className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="skill-name" className="block text-sm font-medium text-ink">
                Name <span className="text-danger">*</span>
              </label>
              <input
                id="skill-name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                maxLength={120}
                required
                autoFocus
                placeholder="Java"
                aria-invalid={Boolean(createDuplicate) || undefined}
                aria-describedby={createDuplicate ? 'skill-name-duplicate' : undefined}
                className={inputClass}
              />
              {createDuplicate && (
                <p id="skill-name-duplicate" role="alert" className="mt-1.5 text-xs text-danger">
                  A skill with this name already exists.
                </p>
              )}
            </div>
            <div>
              <label htmlFor="skill-description" className="block text-sm font-medium text-ink">
                Description <span className="text-xs font-normal text-muted">(optional)</span>
              </label>
              <input
                id="skill-description"
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                maxLength={2000}
                placeholder="What this skill covers"
                className={inputClass}
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="mt-3 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
              {messageFor(formError)}
            </p>
          )}

          <div className="mt-4 flex gap-2">
            <Button type="submit" size="sm" disabled={saving || !form.name.trim() || Boolean(createDuplicate)}>
              {saving ? (
                <>
                  <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                  Creating…
                </>
              ) : (
                'Create skill'
              )}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setCreating(false);
                setFormError(null);
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {actionError && (
        <p role="alert" className="mt-5 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
          {messageFor(actionError)}
        </p>
      )}

      <div className="mt-6">
        {loading && !skills.length && (
          <div className="space-y-2" aria-busy="true" aria-label="Loading skills">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="rounded-card border border-line bg-surface p-4">
                <SkeletonLine className="w-1/3" />
                <SkeletonLine className="mt-2 w-1/2" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && <ErrorState error={error} onRetry={reload} title="Could not load skills" />}

        {!loading && !error && skills.length === 0 && (
          <EmptyState
            icon={BookOpen}
            title="No skills yet"
            description="Create the first skill, then add modules and questions inside it."
            action={
              <Button size="sm" onClick={() => setCreating(true)}>
                <Plus size={14} aria-hidden="true" />
                Create first skill
              </Button>
            }
          />
        )}

        {skills.length > 0 && (
          <ul className="admin-list rounded-card border border-line bg-surface shadow-card">
            {skills.map((skill, index) => (
              <li key={skill.id} className="p-3 sm:p-4">
                {editingId === skill.id ? (
                  <form onSubmit={submitEdit} className="space-y-2">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <label htmlFor={`edit-name-${skill.id}`} className="block text-xs font-medium text-ink">
                          Name
                        </label>
                        <input
                          id={`edit-name-${skill.id}`}
                          value={editForm.name}
                          onChange={(event) => setEditForm({ ...editForm, name: event.target.value })}
                          maxLength={120}
                          required
                          aria-invalid={Boolean(editDuplicate) || undefined}
                          aria-describedby={editDuplicate ? `edit-name-duplicate-${skill.id}` : undefined}
                          className={inputClass}
                        />
                        {editDuplicate && (
                          <p
                            id={`edit-name-duplicate-${skill.id}`}
                            role="alert"
                            className="mt-1.5 text-xs text-danger"
                          >
                            A skill with this name already exists.
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor={`edit-description-${skill.id}`} className="block text-xs font-medium text-ink">
                          Description
                        </label>
                        <input
                          id={`edit-description-${skill.id}`}
                          value={editForm.description}
                          onChange={(event) => setEditForm({ ...editForm, description: event.target.value })}
                          maxLength={2000}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <Button type="submit" size="sm" disabled={saving || !editForm.name.trim() || Boolean(editDuplicate)}>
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
                          to={`/admin/modules?skillId=${skill.id}`}
                          className="truncate text-sm font-medium text-ink hover:text-accent"
                        >
                          {skill.name}
                        </Link>
                        <ContentStatusBadge status={skill.published ? 'published' : 'draft'} />
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted">
                        {plural(skill.moduleCount, 'module')} · {plural(skill.questionCount, 'question')}
                        {!skill.published ? ' · Hidden from learners until published' : ''}
                        {skill.description ? ` · ${skill.description}` : ''}
                      </p>
                    </div>
                    <RowControls
                      name={skill.name}
                      published={skill.published}
                      onTogglePublish={() => togglePublish(skill)}
                      onUp={() => move(index, -1)}
                      onDown={() => move(index, 1)}
                      upDisabled={index === 0}
                      downDisabled={index === skills.length - 1}
                      onEdit={() => startEdit(skill)}
                      onDelete={() => {
                        setDeleteError(null);
                        setConfirmTarget(skill);
                      }}
                      deleteDisabled={skill.published}
                      deleteDisabledReason={
                        skill.published
                          ? 'Delete unavailable: unpublish this project before deleting it.'
                          : undefined
                      }
                      busy={movingId === skill.id || publishingId === skill.id}
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(confirmTarget)}
        title="Delete this project?"
        message={
          confirmTarget
            ? `"${confirmTarget.name}" and all ${plural(confirmTarget.moduleCount, 'module')} and ${plural(confirmTarget.questionCount, 'question')} inside it will be permanently removed. If any learner has added notes or marks to this project, deletion is blocked.`
            : ''
        }
        requireText="DELETE"
        confirmLabel="Delete project"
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
