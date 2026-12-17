import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  FileText,
  RefreshCw,
  Server,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import PageHeader from '../../components/PageHeader.jsx';
import Button from '../../components/Button.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import { useApiResource } from '../../utilities/useApiResource.js';
import { getSystemStatus } from '../../api/admin.js';

const TONES = {
  ok: { label: 'Operational', className: 'border-success/30 bg-success/10 text-success', icon: CheckCircle2 },
  degraded: { label: 'Degraded', className: 'border-diff-medium/30 bg-diff-medium/10 text-diff-medium', icon: AlertTriangle },
  down: { label: 'Down', className: 'border-danger/30 bg-danger/10 text-danger', icon: XCircle },
};

function StatusPill({ status }) {
  const tone = TONES[status] ?? TONES.down;
  const Icon = tone.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${tone.className}`}>
      <Icon size={12} aria-hidden="true" />
      {tone.label}
    </span>
  );
}

function Card({ title, icon: Icon, status, children }) {
  return (
    <section className="surface-card p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
          <span className="page-tile grid h-7 w-7 place-items-center rounded-lg">
            <Icon size={15} aria-hidden="true" />
          </span>
          {title}
        </h2>
        {status && <StatusPill status={status} />}
      </div>
      <dl className="mt-3 space-y-1.5 text-sm">{children}</dl>
    </section>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium tabular-nums text-ink">{value}</dd>
    </div>
  );
}

export default function ApiStatusPage() {
  const { data, error, loading, reload } = useApiResource((signal) => getSystemStatus(signal), []);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Admin · System"
        title="API status"
        description="Read-only health of the API, database, content registry and owner session."
        actions={
          <Button variant="secondary" onClick={reload} disabled={loading}>
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
            Refresh
          </Button>
        }
      />

      {loading && !data && (
        <div className="grid gap-4 sm:grid-cols-2" aria-busy="true" aria-label="Loading system status">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-card border border-line bg-surface p-5">
              <div className="skeleton h-4 w-1/3" />
              <div className="skeleton mt-4 h-3 w-full" />
              <div className="skeleton mt-2 h-3 w-4/5" />
            </div>
          ))}
        </div>
      )}

      {error && <ErrorState error={error} onRetry={reload} title="Could not load system status" />}

      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card title="API" icon={Server} status={data.api.status}>
              <Row label="Version" value={`v${data.api.version}`} />
              <Row label="Uptime" value={`${data.api.uptimeSeconds}s`} />
              <Row label="Last checked" value={new Date(data.generatedAt).toLocaleTimeString()} />
            </Card>
            <Card title="Database" icon={Database} status={data.database.state === 'connected' ? 'ok' : 'down'}>
              <Row label="State" value={data.database.state} />
              <Row label="Name" value={data.database.name ?? '—'} />
            </Card>
            <Card title="Content registry" icon={FileText} status={data.content.errors === 0 ? 'ok' : 'degraded'}>
              <Row label="Entities" value={data.content.entities} />
              <Row label="Validation errors" value={data.content.errors} />
              <Row label="Topics (published / planned)" value={`${data.content.publishedTopics} / ${data.content.plannedTopics}`} />
              <Row label="Pending" value={data.content.pendingTopics} />
              <Row label="Last reload" value={data.content.scannedAt ? new Date(data.content.scannedAt).toLocaleTimeString() : 'not loaded'} />
            </Card>
            <Card title="Auth" icon={ShieldCheck} status={data.auth.ownerSession ? 'ok' : 'down'}>
              <Row label="Owner session" value={data.auth.ownerSession ? 'valid' : 'missing'} />
              <Row label="Access" value="owner-only, read-only" />
            </Card>
          </div>

          <section className="surface-card p-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Activity size={15} aria-hidden="true" className="page-text" />
              Endpoint groups
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              This screen only reads status. Writes, imports, restores and study changes are tested by
              their own suites, not from here.
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                    <th className="py-2 pr-4 font-semibold">Group</th>
                    <th className="py-2 pr-4 font-semibold">Examples</th>
                    <th className="py-2 font-semibold">Access</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Public reads', 'GET /api/skills, /api/content, /api/search', 'public'],
                    ['Owner writes', 'POST /api/skills, /api/modules, /api/questions', 'owner'],
                    ['Study', 'GET/POST /api/study/*', 'owner'],
                    ['Import', 'POST /api/import/preview, /commit', 'owner'],
                    ['Backup', 'GET /api/backup/export, POST /api/backup/restore', 'owner'],
                    ['Content', 'GET /api/content/*, GET /api/admin/system', 'public reads / owner diagnostics'],
                  ].map(([group, examples, access]) => (
                    <tr key={group} className="border-b border-line/60 last:border-0">
                      <td className="py-2 pr-4 font-medium text-ink">{group}</td>
                      <td className="py-2 pr-4 text-muted">{examples}</td>
                      <td className="py-2 text-muted">{access}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
