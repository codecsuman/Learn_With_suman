import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Eye, Loader2, Pencil, Plus, Save } from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import AnswerRenderer from '../../components/AnswerRenderer.jsx';
import RichTextEditor from '../../components/RichTextEditor.jsx';
import { SkeletonLine } from '../../components/LoadingState.jsx';
import { getQuestion, listModules } from '../../api/lms.js';
import { createQuestion, updateQuestion } from '../../api/admin.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { useSkills } from '../../context/SkillsContext.jsx';
import { messageFor } from '../../utilities/apiMessages.js';

const inputClass =
  'mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60';

function EditorSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading question editor">
      <SkeletonLine className="h-10 w-full" />
      <SkeletonLine className="h-10 w-2/3" />
      <SkeletonLine className="h-[340px] w-full" />
    </div>
  );
}

export default function QuestionEditorPage() {
  const { questionId } = useParams();
  const [searchParams] = useSearchParams();
  const isEdit = Boolean(questionId);

  const skillsQuery = useSkills();
  const modulesQuery = useApiResource((signal) => listModules({}, signal), []);
  const questionQuery = useApiResource(
    (signal) => (isEdit ? getQuestion(questionId, signal) : Promise.resolve(null)),
    [questionId],
  );

  const loading =
    skillsQuery.loading ||
    modulesQuery.loading ||
    (isEdit && questionQuery.loading);
  const error = skillsQuery.error || modulesQuery.error || (isEdit ? questionQuery.error : null);

  const retry = () => {
    skillsQuery.reload();
    modulesQuery.reload();
    if (isEdit) questionQuery.reload();
  };

  if (loading) return <EditorSkeleton />;

  if (error) {
    return <ErrorState error={error} onRetry={retry} title="Could not open the question editor" />;
  }

  const skills = skillsQuery.data ?? [];
  const modules = modulesQuery.data ?? [];

  if (skills.length === 0 || modules.length === 0) {
    return (
      <div>
        <PageHeader eyebrow="Admin · Questions" title={isEdit ? 'Edit question' : 'New question'} />
        <div className="mt-6 rounded-card border border-line bg-surface p-6 text-center shadow-card">
          <h2 className="text-base font-semibold text-ink">
            {skills.length === 0 ? 'Create a skill and a module first' : 'Create a module first'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
            A question always belongs to a module, and a module belongs to a skill.
          </p>
          <Link to={skills.length === 0 ? '/admin/skills' : '/admin/modules'} className="mt-4 inline-flex">
            <Button size="sm">
              <Plus size={14} aria-hidden="true" />
              {skills.length === 0 ? 'Go to Skills' : 'Go to Modules'}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <QuestionEditorForm
      key={questionId ?? 'new'}
      existing={questionQuery.data}
      skills={skills}
      modules={modules}
      defaultModuleId={searchParams.get('moduleId')}
      defaultSkillId={searchParams.get('skillId')}
    />
  );
}

function QuestionEditorForm({
  existing,
  skills,
  modules,
  defaultModuleId,
  defaultSkillId,
}) {
  const navigate = useNavigate();
  const { reload: reloadSkills } = useSkills();

  const defaultModule = modules.find((module) => module.id === defaultModuleId) ?? null;
  const requestedSkillId = skills.some((skill) => skill.id === defaultSkillId)
    ? defaultSkillId
    : null;
  const initialSkillId =
    existing?.skill?.id ??
    defaultModule?.skillId ??
    requestedSkillId ??
    skills[0]?.id ??
    '';
  const initialModuleId =
    existing?.module?.id ??
    defaultModule?.id ??
    modules.find((module) => module.skillId === initialSkillId)?.id ??
    modules[0]?.id ??
    '';

  const [editingId] = useState(existing?.question?.id ?? null);
  const [skillId, setSkillId] = useState(initialSkillId);
  const [moduleId, setModuleId] = useState(initialModuleId);
  const [title, setTitle] = useState(existing?.question?.title ?? '');
  const [tagsText, setTagsText] = useState((existing?.question?.tags ?? []).join(', '));
  const [answer, setAnswer] = useState(existing?.question?.answer ?? '');
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [savedAt, setSavedAt] = useState(null);
  const [dirty, setDirty] = useState(false);

  const listParams = new URLSearchParams();
  if (skillId) listParams.set('skillId', skillId);
  if (moduleId) listParams.set('moduleId', moduleId);
  const listQuery = listParams.toString();
  const questionsHref = listQuery ? `/admin/questions?${listQuery}` : '/admin/questions';

  const modulesForSkill = useMemo(
    () => modules.filter((module) => module.skillId === skillId),
    [modules, skillId],
  );

  const plainAnswer = useMemo(
    () => answer.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim(),
    [answer],
  );
  const hasEmbedded = /<(img|table|hr)[\s>]/i.test(answer);
  const answerIsEmpty = plainAnswer.length === 0 && !hasEmbedded;

  // Warn before a browser reload/close, not only on the Cancel button.
  useEffect(() => {
    if (!dirty) return undefined;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const markDirty = () => {
    setDirty(true);
    setSavedAt(null);
    setSaveError(null);
  };

  const changeSkill = (value) => {
    setSkillId(value);
    const first = modules.find((module) => module.skillId === value);
    setModuleId(first?.id ?? '');
    markDirty();
  };

  const save = async (event) => {
    event.preventDefault();

    if (!moduleId) {
      setSaveError('Choose a module for this question.');
      return;
    }
    if (!title.trim()) {
      setSaveError('The title is required.');
      return;
    }
    if (answerIsEmpty) {
      setSaveError('The answer is required. Paste or write something first.');
      return;
    }

    setSaving(true);
    setSaveError(null);

    const payload = {
      title: title.trim(),
      answer,
      tags: tagsText
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        const data = await updateQuestion(editingId, payload);
        setAnswer(data.question.answer);
      } else {
        const data = await createQuestion({ moduleId, ...payload });
        reloadSkills();
        setDirty(false);
        // Move to the canonical edit URL so a refresh reopens the saved record.
        navigate(`/admin/questions/${data.question.id}/edit`, { replace: true });
        return;
      }
      setDirty(false);
      setSavedAt(new Date());
    } catch (requestError) {
      setSaveError(messageFor(requestError));
    } finally {
      setSaving(false);
    }
  };

  const cancel = () => {
    if (dirty && !window.confirm('Discard unsaved changes?')) return;
    navigate(questionsHref);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Admin · Questions"
        title={editingId ? 'Edit question' : 'New question'}
        description="Write or paste the answer. Preview uses the same renderer as the learner view."
        actions={
          <Link
            to={questionsHref}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-muted hover:bg-surface-2 hover:text-ink"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to questions
          </Link>
        }
      />

      {savedAt && (
        <div
          role="status"
          className="mt-5 flex flex-wrap items-center gap-3 rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-sm text-success"
        >
          <span className="inline-flex items-center gap-1.5">
            <Save size={15} aria-hidden="true" />
            Saved to MongoDB.
          </span>
          {editingId && (
            <Link to={`/questions/${editingId}`} className="font-medium underline underline-offset-2">
              View as learner
            </Link>
          )}
        </div>
      )}

      <form onSubmit={save} className="mt-5 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="question-skill" className="block text-sm font-medium text-ink">
              Skill
            </label>
            <select
              id="question-skill"
              value={skillId}
              onChange={(event) => changeSkill(event.target.value)}
              disabled={Boolean(editingId)}
              className={inputClass}
            >
              {skills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="question-module" className="block text-sm font-medium text-ink">
              Module <span className="text-danger">*</span>
            </label>
            <select
              id="question-module"
              value={moduleId}
              onChange={(event) => {
                setModuleId(event.target.value);
                markDirty();
              }}
              disabled={Boolean(editingId)}
              className={inputClass}
            >
              {modulesForSkill.length === 0 && <option value="">No modules in this skill</option>}
              {modulesForSkill.map((module) => (
                <option key={module.id} value={module.id}>
                  {module.title}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="question-title" className="block text-sm font-medium text-ink">
              Title <span className="text-danger">*</span>
            </label>
            <input
              id="question-title"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                markDirty();
              }}
              maxLength={200}
              required
              placeholder="What is Java?"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="question-tags" className="block text-sm font-medium text-ink">
              Tags <span className="text-xs font-normal text-muted">(comma separated, max 20)</span>
            </label>
            <input
              id="question-tags"
              value={tagsText}
              onChange={(event) => {
                setTagsText(event.target.value);
                markDirty();
              }}
              placeholder="java, oop, collections"
              className={inputClass}
            />
          </div>
        </div>

        {editingId && (
          <p className="text-xs text-muted">
            Skill and module are fixed once a question is saved. Delete and recreate it to move it elsewhere.
          </p>
        )}

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-ink">
              Answer <span className="text-danger">*</span>
            </span>
            <div className="flex items-center gap-1 rounded-lg border border-line bg-surface p-0.5">
              <button
                type="button"
                aria-pressed={!preview}
                onClick={() => setPreview(false)}
                className={[
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition',
                  !preview ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink',
                ].join(' ')}
              >
                <Pencil size={13} aria-hidden="true" />
                Write
              </button>
              <button
                type="button"
                aria-pressed={preview}
                onClick={() => setPreview(true)}
                className={[
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition',
                  preview ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink',
                ].join(' ')}
              >
                <Eye size={13} aria-hidden="true" />
                Preview
              </button>
            </div>
          </div>

          <div className="mt-1.5">
            {preview ? (
              <div className="min-h-[280px] rounded-lg border border-line bg-surface px-4 py-3">
                {answerIsEmpty ? (
                  <p className="text-sm text-muted">Nothing to preview yet.</p>
                ) : (
                  <AnswerRenderer html={answer} />
                )}
              </div>
            ) : (
              <RichTextEditor
                initialHtml={answer}
                onChange={(html) => {
                  setAnswer(html);
                  setDirty(true);
                  setSavedAt(null);
                  setSaveError(null);
                }}
              />
            )}
          </div>
          <p className="mt-1.5 text-xs text-muted">
            Stored as sanitised HTML (headings, lists, tables, code blocks, links, images). Scripts and event
            handlers are removed on the server.
          </p>
        </div>

        {saveError && (
          <p role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {saveError}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                Saving…
              </>
            ) : (
              <>
                <Save size={15} aria-hidden="true" />
                Save question
              </>
            )}
          </Button>
          <Button variant="secondary" onClick={cancel} disabled={saving}>
            Cancel
          </Button>
          {dirty && <span className="text-xs text-muted">Unsaved changes</span>}
          {editingId && (
            <Link
              to={`/questions/${editingId}`}
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              View as learner
            </Link>
          )}
        </div>
      </form>
    </div>
  );
}
