import { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Download,
  FileJson,
  Loader2,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import { exportBackup, restoreBackup, validateBackup } from '../../api/admin.js';
import { useSkills } from '../../context/SkillsContext.jsx';
import { useStudy } from '../../context/StudyContext.jsx';
import { messageFor } from '../../utilities/apiMessages.js';
import { plural } from '../../utilities/format.js';

function CountGrid({ counts, label }) {
  const entries = [
    ['Skills', counts.skills],
    ['Modules', counts.modules],
    ['Questions', counts.questions],
    ['Study states', counts.studyStates],
    ...(counts.contentStudyStates === undefined ? [] : [['Article study states', counts.contentStudyStates]]),
    ...(counts.noteBoards === undefined ? [] : [['Note boards', counts.noteBoards]]),
  ];
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {entries.map(([name, value]) => (
          <div key={name} className="rounded-lg border border-line bg-bg px-3 py-2">
            <dt className="text-xs text-muted">{name}</dt>
            <dd className="text-lg font-semibold tabular-nums text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AdminBackupPage() {
  const fileInputRef = useRef(null);
  const { reload: reloadSkills } = useSkills();
  const { refresh: refreshStudy } = useStudy();
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState('');
  const [backup, setBackup] = useState(null);
  const [preview, setPreview] = useState(null);
  const [confirm, setConfirm] = useState('');
  const [result, setResult] = useState(null);

  const handleDownload = async () => {
    setBusy('download');
    setError(null);
    try {
      const { blob, filename } = await exportBackup();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download =
        filename ??
        `learn-with-suman-backup-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (downloadError) {
      setError(downloadError);
    } finally {
      setBusy(null);
    }
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setError(null);
    setPreview(null);
    setBackup(null);
    setResult(null);
    setConfirm('');

    if (file.size > 25 * 1024 * 1024) {
      setError(new Error('That file is larger than 25 MB. Restore a backup exported by this app.'));
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(await file.text());
    } catch {
      setError(new Error('That file is not valid JSON. Choose a .json backup exported by this app.'));
      return;
    }

    setBusy('validate');
    try {
      const validation = await validateBackup(parsed);
      setBackup(parsed);
      setPreview(validation);
    } catch (validationError) {
      setError(validationError);
    } finally {
      setBusy(null);
    }
  };

  const handleRestore = async () => {
    if (!backup || confirm !== 'REPLACE') return;
    setBusy('restore');
    setError(null);
    setResult(null);
    try {
      const restored = await restoreBackup(backup, confirm);
      setResult(restored);
      setBackup(null);
      setPreview(null);
      setFileName('');
      setConfirm('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      // The library and owner study data were replaced, so refresh the
      // providers shared across pages instead of leaving stale state mounted.
      reloadSkills();
      await refreshStudy();
    } catch (restoreError) {
      setError(restoreError);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Data safety"
        title="Backup & restore"
        description="Download a complete JSON snapshot, or replace the library from a validated file. Your study progress, study-state notes and sticky/side note boards are included."
      />

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <section className="rounded-card border border-line bg-surface p-5 shadow-card">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
              <Database size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold text-ink">Download a backup</h2>
              <p className="mt-1 text-sm text-muted">
                One versioned JSON file with skills, modules, answers, tags, order, study notes, note boards,
                favourites and revision results. Owner credentials and session secrets are never included.
              </p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-sm text-ink/80">
            <li className="flex gap-2">
              <CheckCircle2 size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              Keep the file somewhere private — it contains your notes.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              The server also writes a pre-restore snapshot before every restore.
            </li>
          </ul>

          <Button className="mt-5" onClick={handleDownload} disabled={Boolean(busy)}>
            {busy === 'download' ? (
              <Loader2 size={16} aria-hidden="true" className="animate-spin" />
            ) : (
              <Download size={16} aria-hidden="true" />
            )}
            {busy === 'download' ? 'Preparing…' : 'Download JSON backup'}
          </Button>
        </section>

        <section className="rounded-card border border-line bg-surface p-5 shadow-card">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface-2 text-muted">
              <Upload size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold text-ink">Restore from a file</h2>
              <p className="mt-1 text-sm text-muted">
                Validation runs first and changes nothing. A restore replaces all current content plus your
                owner study state and note boards; learner accounts keep their own private state.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="backup-file" className="text-sm font-medium text-ink">
              Backup file (.json)
            </label>
            <input
              ref={fileInputRef}
              id="backup-file"
              type="file"
              accept="application/json,.json"
              onChange={handleFile}
              className="mt-1.5 block w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink file:mr-3 file:rounded-md file:border-0 file:bg-accent-soft file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-accent"
            />
            {fileName && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
                <FileJson size={13} aria-hidden="true" /> {fileName}
              </p>
            )}
          </div>

          {busy === 'validate' && (
            <p className="mt-3 flex items-center gap-2 text-sm text-muted">
              <Loader2 size={15} aria-hidden="true" className="animate-spin" /> Validating…
            </p>
          )}

          {preview && (
            <div className="mt-4 space-y-4 rounded-xl border border-line bg-bg p-4">
              <div className="flex items-center gap-2">
                {preview.valid ? (
                  <CheckCircle2 size={16} aria-hidden="true" className="text-accent" />
                ) : (
                  <ShieldAlert size={16} aria-hidden="true" className="text-danger" />
                )}
                <p className="text-sm font-semibold text-ink">
                  {preview.valid ? 'File is valid' : `${plural(preview.errors.length, 'problem')} found`}
                </p>
              </div>

              <CountGrid counts={preview.counts} label="In this file" />
              <CountGrid counts={preview.destination} label="Current library" />

              {preview.errors.length > 0 && (
                <ul className="max-h-48 space-y-1 overflow-y-auto rounded-lg border border-danger/30 bg-danger/5 p-2 text-xs text-danger">
                  {preview.errors.map((problem, index) => (
                    <li key={`${problem.path}-${index}`}>
                      <span className="font-mono">{problem.path || 'file'}:</span> {problem.message}
                    </li>
                  ))}
                </ul>
              )}

              {preview.valid && (
                <>
                  <div className="flex items-start gap-2 rounded-lg border border-warning/40 bg-warning-soft p-3 text-xs text-warning">
                    <AlertTriangle size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
                    <p>
                      This replaces every skill, module and question, plus your owner study state and note
                      boards. Learner accounts keep their own progress and notes. Download a fresh backup
                      first if you might need the current data.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="backup-confirm" className="text-sm font-medium text-ink">
                      Type <span className="font-mono font-semibold">REPLACE</span> to confirm
                    </label>
                    <input
                      id="backup-confirm"
                      value={confirm}
                      onChange={(event) => setConfirm(event.target.value)}
                      autoComplete="off"
                      spellCheck={false}
                      className="mt-1.5 h-10 w-full rounded-lg border border-line bg-surface px-3 font-mono text-sm uppercase text-ink focus:border-accent focus:outline-none"
                    />
                  </div>

                  <Button
                    variant="danger"
                    onClick={handleRestore}
                    disabled={confirm !== 'REPLACE' || Boolean(busy)}
                  >
                    {busy === 'restore' ? (
                      <Loader2 size={16} aria-hidden="true" className="animate-spin" />
                    ) : (
                      <Upload size={16} aria-hidden="true" />
                    )}
                    {busy === 'restore' ? 'Restoring…' : 'Replace library from backup'}
                  </Button>
                </>
              )}
            </div>
          )}

          {result && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-accent/30 bg-accent-soft/50 p-4 text-sm text-ink"
            >
              <p className="flex items-center gap-2 font-semibold">
                <CheckCircle2 size={16} aria-hidden="true" className="text-accent" /> Restore complete
              </p>
              <p className="mt-1 text-muted">
                Restored {result.restored.skills} skills, {result.restored.modules} modules,{' '}
                {result.restored.questions} questions and {result.restored.studyStates} study states
                {result.restored.contentStudyStates === undefined
                  ? ''
                  : `, ${result.restored.contentStudyStates} article study states`}
                {result.restored.noteBoards === undefined
                  ? ''
                  : ` and ${plural(result.restored.noteBoards, 'note board')}`}
                .
              </p>
              {result.safetyBackup && (
                <p className="mt-2 break-all text-xs text-muted">
                  Pre-restore snapshot: <span className="font-mono">{result.safetyBackup}</span>
                </p>
              )}
            </div>
          )}

          {error && (
            <p role="alert" className="mt-3 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
              {messageFor(error)}
            </p>
          )}
        </section>
      </div>

      <p className="mt-5 text-xs text-muted">
        JSON restore is versioned; files with an unknown schema version or broken references are rejected
        before anything is deleted. This screen uses the owner session and never exposes the owner row.
      </p>
    </div>
  );
}
