import { Link } from 'react-router-dom';
import { Inbox } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  hint,
  action,
  className = '',
  headingLevel = 2,
}) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <div
      className={[
        'workspace-empty flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-surface px-6 py-12 text-center',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="grid h-11 w-11 place-items-center rounded-full bg-surface-2 text-muted">
        <Icon size={20} aria-hidden="true" />
      </span>
      <Heading className="mt-4 text-base font-semibold text-ink">{title}</Heading>
      {description && <p className="mt-1.5 max-w-md text-sm text-muted">{description}</p>}
      {hint && <p className="mt-3 max-w-md text-xs text-muted">{hint}</p>}
      {action && <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action}</div>}
    </div>
  );
}

export function BackLink({ to = '/', children = 'Back to library' }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center justify-center rounded-lg border border-control bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:bg-surface-2"
    >
      {children}
    </Link>
  );
}
