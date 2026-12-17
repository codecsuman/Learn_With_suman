import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  FileText,
  FileUp,
  Loader2,
  Upload,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import { buttonClasses } from '../../components/Button.jsx';
import { useSkills } from '../../context/SkillsContext.jsx';
import { listModules } from '../../api/lms.js';
import { commitImport, previewImport } from '../../api/admin.js';
import { useApiResource } from '../../utilities/useApiResource.js';
import { messageFor } from '../../utilities/apiMessages.js';
import { plural } from '../../utilities/format.js';

const MAX_CONTENT_LENGTH = 500_000;

const FORMAT_HELP = {
  json: {
    label: 'JSON',
    summary:
      'A JSON array of questions, or an object with a "questions" array. Answers can be Markdown or HTML; tags are optional.',
    placeholder: `[
  {
    "title": "What is the difference between == and ===?",
    "answer": "Markdown or HTML answer here.",
    "tags": ["javascript", "basics"]
  }
]`,
  },
  markdown: {
    label: 'Markdown',
    summary:
      'Each "## Heading" outside a fenced code block starts a new question. Deeper headings such as "###" stay inside the answer. The body is converted from Markdown and sanitised.',
    placeholder: `## First question
Your answer in **Markdown**.

### A sub-heading stays in the answer

## Second question
Another answer.`,
  },
  text: {
    label: 'Plain text',
    summary:
      'Separate questions with a line containing only "---". The first line of each block is the title; the remaining lines are the answer. Single line breaks are kept.',
    placeholder: `First question title
Line one of the answer
Line two of the answer

---
Second question title
Another answer here.`,
  },
};

const STATUS_STYLES = {
  new: 'border-accent/40 bg-accent-soft text-accent',
  duplicate: 'border-amber-400/50 bg-amber-400/10 text-amber-700 dark:text-amber-300',
  error: 'border-danger/40 bg-danger/10 text-danger',
};

const STATUS_LABELS = {
  new: 'New',
  duplicate: 'Duplicate · skipped',
  error: 'Error',
};

function SummaryTile({ label, value, tone }) {
  return (
    <div className="rounded-lg border border-line bg-bg px-3 py-2">
      <span
        className={`block text-lg font-semibold tabular-nums ${
          tone === 'good' ? 'text-accent' : tone === 'bad' ? 'text-danger' : 'text-ink'
        }`}
      >
        {value}
      </span>
      <span className="block text-xs text-muted">{label}</span>
    </div>
  );
}

function DuplicateNote({ duplicate }) {
  if (!duplicate) return null;
  if (duplicate.type === 'existing') {
    return (
      <p className="mt-1.5 text-xs text-muted">
        Already exists in this module:{' '}
        <Link
          to={`/questions/${duplicate.questionId}`}
          className="font-medium text-accent hover:underline"
        >
          open existing question
        </Link>
        . This row will be skipped.
      </p>
    );
  }
  return (
    <p className="mt-1.5 text-xs text-muted">
      Duplicate of row {duplicate.row} in this same import. This row will be skipped.
    </p>
  );
}

export default function AdminImportPage() {
  const fileInputRef = useRef(null);
  const { skills, loading: skillsLoading, error: skillsError, reload: reloadSkills } = useSkills();

  const [skillId, setSkillId] = useState('');
  const [moduleId, setModuleId] = useState('');
  const [format, setFormat] = useState('markdown');
  const [content, setContent] = useState('');
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState('');
  const [preview, setPreview] = useState(null);
  const [previewSignature, setPreviewSignature] = useState('');
  const [result, setResult] = useState(null);

  const {
    data: modulesData,
    loading: modulesLoading,
    error: modulesError,
    reload: reloadModules,
  } = useApiResource(
    (signal) => (skillId ? listModules({ skillId }, signal) : Promise.resolve([])),
    [skillId],
  );
  const modules = modulesData ?? [];

  const help = FORMAT_HELP[format] ?? FORMAT_HELP.markdown;
  const signature = JSON.stringify({ skillId, moduleId, format, content });
  const previewIsCurrent = Boolean(preview && previewSignature === signature);
  const previewStale = Boolean(preview && !previewIsCurrent);
  const canPreview = Boolean(
    skillId && moduleId && content.trim() && content.length <= MAX_CONTENT_LENGTH && !busy,
  );

  function invalidateReport() {
    if (result) setResult(null);
  }

  function handleSkillChange(value) {
    setSkillId(value);
    setModuleId('');
    setError(null);
    setNotice('');
    invalidateReport();
  }

  function handleFile(event) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    setBusy('file');
    setError(null);
    setNotice('');
    invalidateReport();

    file
      .text()
      .then((text) => {
        if (text.length > MAX_CONTENT_LENGTH) {
          setError(
            new Error(
              `That file is ${text.length.toLocaleString()} characters; the import limit is ${MAX_CONTENT_LENGTH.toLocaleString()} characters.`,
            ),
          );
          return;
        }
        setContent(text);
        if (/\.json$/i.test(file.name)) setFormat('json');
        else if (/\.(md|markdown)$/i.test(file.name)) setFormat('markdown');
        else if (/\.txt$/i.test(file.name)) setFormat('text');
        setNotice(`Loaded ${file.name} (${text.length.toLocaleString()} characters). Check the format selector before previewing.`);
      })
      .catch(() => {
        setError(new Error('Could not read that file from your computer. Try pasting the text instead.'));
      })
      .finally(() => {
        setBusy(null);
        input.value = '';
      });
  }

  async function handlePreview() {
    if (!canPreview) return;
    const snapshot = { skillId, moduleId, format, content };
    const snapshotSignature = JSON.stringify(snapshot);
    setBusy('preview');
    setError(null);
    setNotice('');
    try {
      const data = await previewImport(snapshot);
      setPreview(data);
      setPreviewSignature(snapshotSignature);
      setResult(null);
    } catch (previewError) {
      setError(previewError);
    } finally {
      setBusy(null);
    }
  }

  async function handleCommit() {
    if (!previewIsCurrent || !preview || preview.summary.ready === 0 || busy) return;
    setBusy('commit');
    setError(null);
    setNotice('');
    try {
      const report = await commitImport({ skillId, moduleId, format, content, confirm: true });
      setResult(report);
      setPreview(null);
      setPreviewSignature('');
    } catch (commitError) {
      setError(commitError);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Admin"
        title="Bulk import"
        description="Paste or load AI answers in bulk, preview every row before anything is written, then confirm the import. Imported answers are sanitised on the server."
      />

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-card border border-danger/30 bg-danger/5 p-4 text-sm text-danger"
        >
          {messageFor(error)}
        </div>
      )}
      {notice && (
        <p role="status" className="mt-5 rounded-card border border-line bg-surface p-3 text-sm text-muted shadow-card">
          {notice}
        </p>
      )}

      <section className="mt-6 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
        <h2 className="text-base font-semibold text-ink">1. Destination and content</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="import-skill" className="block text-xs font-semibold uppercase tracking-wide text-muted">
              Destination skill
            </label>
            <select
              id="import-skill"
              value={skillId}
              onChange={(event) => handleSkillChange(event.target.value)}
              disabled={skillsLoading || Boolean(busy)}
              className="mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:opacity-60"
            >
              <option value="">{skillsLoading ? 'Loading skills…' : 'Choose a skill'}</option>
              {skills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.name} ({plural(skill.moduleCount, 'module')})
                </option>
              ))}
            </select>
            {skillsError && (
              <p role="alert" className="mt-1.5 flex items-center gap-2 text-xs text-danger">
                Could not load skills: {messageFor(skillsError)}
                <button type="button" onClick={reloadSkills} className="underline">
                  Retry
                </button>
              </p>
            )}
            {!skillsLoading && !skillsError && skills.length === 0 && (
              <p className="mt-1.5 text-xs text-muted">
                Create a skill and module first in Admin → Skills.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="import-module" className="block text-xs font-semibold uppercase tracking-wide text-muted">
              Destination module
            </label>
            <select
              id="import-module"
              value={moduleId}
              onChange={(event) => {
                setModuleId(event.target.value);
                setError(null);
                invalidateReport();
              }}
              disabled={!skillId || modulesLoading || Boolean(busy)}
              className="mt-1.5 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="">
                {!skillId
                  ? 'Choose a skill first'
                  : modulesLoading
                    ? 'Loading modules…'
                    : 'Choose a module'}
              </option>
              {modules.map((module) => (
                <option key={module.id} value={module.id}>
                  {module.title} ({plural(module.questionCount, 'item')})
                </option>
              ))}
            </select>
            {modulesError && (
              <p role="alert" className="mt-1.5 flex items-center gap-2 text-xs text-danger">
                Could not load modules: {messageFor(modulesError)}
                <button type="button" onClick={reloadModules} className="underline">
                  Retry
                </button>
              </p>
            )}
            {skillId && !modulesLoading && !modulesError && modules.length === 0 && (
              <p className="mt-1.5 text-xs text-muted">This skill has no modules yet.</p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <label htmlFor="import-format" className="block text-xs font-semibold uppercase tracking-wide text-muted">
                Content format
              </label>
              <select
                id="import-format"
                value={format}
                onChange={(event) => setFormat(event.target.value)}
                disabled={Boolean(busy)}
                className="mt-1.5 h-10 w-full min-w-48 rounded-lg border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:opacity-60"
              >
                {Object.entries(FORMAT_HELP).map(([value, entry]) => (
                  <option key={value} value={value}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <input
                ref={fileInputRef}
                id="import-file"
                type="file"
                accept=".json,.md,.markdown,.txt,application/json,text/markdown,text/plain"
                onChange={handleFile}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={Boolean(busy)}
                className={buttonClasses({ variant: 'secondary' })}
              >
                {busy === 'file' ? (
                  <Loader2 size={14} aria-hidden="true" className="animate-spin" />
                ) : (
                  <Upload size={14} aria-hidden="true" />
                )}
                Load from file
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">{help.summary}</p>
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="import-content" className="text-xs font-semibold uppercase tracking-wide text-muted">
              {help.label} content
            </label>
            <span
              className={`text-xs tabular-nums ${
                content.length > MAX_CONTENT_LENGTH ? 'text-danger' : 'text-muted'
              }`}
            >
              {content.length.toLocaleString()} / {MAX_CONTENT_LENGTH.toLocaleString()} characters
            </span>
          </div>
          <textarea
            id="import-content"
            value={content}
            onChange={(event) => {
              setContent(event.target.value);
              setError(null);
            }}
            rows={14}
            spellCheck="false"
            placeholder={help.placeholder}
            className="mt-1.5 w-full resize-y rounded-lg border border-line bg-bg px-3 py-2 font-mono text-sm leading-relaxed text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
          />
          <p className="mt-1.5 text-xs text-muted">
            Up to 500 questions per import. Duplicate titles in the same module (ignoring case and extra
            spaces) are skipped. Nothing is written until you preview and confirm.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={handlePreview}
            disabled={!canPreview}
            className={buttonClasses({ variant: 'primary' })}
          >
            {busy === 'preview' ? (
              <Loader2 size={15} aria-hidden="true" className="animate-spin" />
            ) : (
              <FileUp size={15} aria-hidden="true" />
            )}
            {preview ? 'Refresh preview' : 'Preview import'}
          </button>
          <span className="text-xs text-muted">
            {!skillId
              ? 'Choose a destination skill to begin.'
              : !moduleId
                ? 'Choose a destination module to begin.'
                : !content.trim()
                  ? 'Paste content or load a file to preview.'
                  : content.length > MAX_CONTENT_LENGTH
                    ? 'Content is over the character limit.'
                    : 'Preview validates every row and checks duplicates without writing anything.'}
          </span>
        </div>
      </section>

      {preview && (
        <section className="mt-6 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-ink">2. Preview</h2>
              <p className="mt-1 text-sm text-muted">
                {preview.destination.skill.name} / {preview.destination.module.title} · {help.label}
              </p>
            </div>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                previewIsCurrent
                  ? 'border-accent/40 bg-accent-soft text-accent'
                  : 'border-amber-400/50 bg-amber-400/10 text-amber-700 dark:text-amber-300'
              }`}
            >
              {previewIsCurrent ? 'Preview matches the form' : 'Form changed since preview'}
            </span>
          </div>

          <div className="mt-4 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4">
            <SummaryTile label="Rows" value={preview.summary.total} />
            <SummaryTile label="Ready to import" value={preview.summary.ready} tone="good" />
            <SummaryTile label="Duplicates (skip)" value={preview.summary.duplicate} />
            <SummaryTile label="Errors" value={preview.summary.error} tone="bad" />
          </div>

          {previewStale && (
            <p
              role="status"
              className="mt-4 flex items-start gap-2 rounded-lg border border-amber-400/50 bg-amber-400/10 p-3 text-sm text-amber-800 dark:text-amber-200"
            >
              <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
              The destination, format or content changed after this preview. Refresh the preview before
              importing so the server report matches what you see.
            </p>
          )}

          <ol className="mt-4 space-y-2">
            {preview.rows.map((row) => (
              <li
                key={row.row}
                className="rounded-lg border border-line bg-bg p-3.5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-14 shrink-0 text-xs font-medium tabular-nums text-muted">
                    Row {row.row}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-xs font-medium ${
                      STATUS_STYLES[row.status] ?? STATUS_STYLES.error
                    }`}
                  >
                    {STATUS_LABELS[row.status] ?? row.status}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                    {row.title || <span className="italic text-muted">(no title)</span>}
                  </span>
                  {row.tags?.length > 0 && (
                    <span className="text-xs text-muted">
                      {row.tags.map((tag) => `#${tag}`).join(' ')}
                    </span>
                  )}
                </div>

                {row.preview && (
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/80">{row.preview}</p>
                )}

                <DuplicateNote duplicate={row.duplicate} />

                {row.errors?.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-danger">
                    {row.errors.map((message, index) => (
                      <li key={index}>{message}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button
              type="button"
              onClick={handleCommit}
              disabled={!previewIsCurrent || preview.summary.ready === 0 || Boolean(busy)}
              className={buttonClasses({ variant: 'primary' })}
            >
              {busy === 'commit' ? (
                <Loader2 size={15} aria-hidden="true" className="animate-spin" />
              ) : (
                <CheckCircle2 size={15} aria-hidden="true" />
              )}
              Import {plural(preview.summary.ready, 'new question')} into {preview.destination.module.title}
            </button>
            <p className="text-xs text-muted">
              {preview.summary.ready === 0
                ? 'Nothing to import: every row is a duplicate or has errors.'
                : `${plural(preview.summary.duplicate, 'duplicate')} and ${plural(preview.summary.error, 'row')} with errors will not be written.`}
            </p>
          </div>
        </section>
      )}

      {result && (
        <section className="mt-6 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
          <h2 className="text-base font-semibold text-ink">Import report</h2>
          <p className="mt-1 text-sm text-muted">
            Server report for {result.destination.skill.name} / {result.destination.module.title}.
          </p>

          <div className="mt-4 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4">
            <SummaryTile label="Rows checked" value={result.summary.total} />
            <SummaryTile label="Created" value={result.summary.created} tone="good" />
            <SummaryTile label="Skipped duplicates" value={result.summary.skipped} />
            <SummaryTile label="Failed" value={result.summary.failed} tone="bad" />
          </div>

          {result.created.length > 0 && (
            <div className="mt-5">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                <CheckCircle2 size={15} aria-hidden="true" className="text-accent" />
                Created
              </h3>
              <ul className="mt-2 space-y-1.5">
                {result.created.map((entry) => (
                  <li key={entry.id} className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="w-14 shrink-0 text-xs tabular-nums text-muted">Row {entry.row}</span>
                    <Link
                      to={`/questions/${entry.id}`}
                      className="min-w-0 flex-1 truncate text-ink hover:text-accent hover:underline"
                    >
                      {entry.title}
                    </Link>
                    <Link
                      to={`/admin/questions/${entry.id}/edit`}
                      className="shrink-0 text-xs text-accent hover:underline"
                    >
                      Edit
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.skipped.length > 0 && (
            <div className="mt-5">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                <Copy size={15} aria-hidden="true" className="text-muted" />
                Skipped duplicates
              </h3>
              <ul className="mt-2 space-y-2">
                {result.skipped.map((entry) => (
                  <li key={entry.row} className="rounded-lg border border-line bg-bg p-3 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-14 shrink-0 text-xs tabular-nums text-muted">Row {entry.row}</span>
                      <span className="min-w-0 flex-1 truncate text-ink">{entry.title}</span>
                    </div>
                    <DuplicateNote duplicate={entry.duplicate} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.failed.length > 0 && (
            <div className="mt-5">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                <AlertTriangle size={15} aria-hidden="true" className="text-danger" />
                Failed rows (not imported)
              </h3>
              <ul className="mt-2 space-y-2">
                {result.failed.map((entry) => (
                  <li key={entry.row} className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-14 shrink-0 text-xs tabular-nums text-muted">Row {entry.row}</span>
                      <span className="min-w-0 flex-1 truncate font-medium text-ink">
                        {entry.title || '(no title)'}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-inside list-disc space-y-0.5 text-danger">
                      {entry.errors.map((message, index) => (
                        <li key={index}>{message}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-xs text-muted">
            <FileText size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
            Imported answers are already saved and sanitised. Previewing the same content again is safe:
            rows created above will appear as duplicates and will not be inserted twice.
          </p>
        </section>
      )}
    </div>
  );
}
