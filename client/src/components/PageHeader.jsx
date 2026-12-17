import { useLocation } from 'react-router-dom';
import { pageForPath } from '../config/pages.js';

/**
 * Page header band. The colour and icon come from the current route's page
 * identity (set by the layout), so pages never choose their own colours.
 */
export default function PageHeader({ eyebrow, title, description, actions }) {
  const page = pageForPath(useLocation().pathname);
  const Icon = page.icon;
  return (
    <header className="page-border mb-5 flex flex-col gap-4 rounded-2xl border bg-pg-soft px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex min-w-0 items-start gap-3">
        <span className="page-tile grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-pg-line/40">
          <Icon size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-wide text-pg-ink/80">{eyebrow}</p>
          )}
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-pg-ink sm:text-2xl">{title}</h1>
          {description && (
            <p className="mt-1 max-w-prose text-sm leading-relaxed text-pg-ink/80">{description}</p>
          )}
        </div>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
