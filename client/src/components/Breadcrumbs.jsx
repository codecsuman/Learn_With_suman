import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** items: [{ label, to? }] — the last item is rendered as the current page. */
export default function Breadcrumbs({ items = [] }) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && <ChevronRight size={14} className="shrink-0 opacity-60" aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link to={item.to} className="break-words rounded transition hover:text-ink hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span
                  className={`break-words ${isLast ? 'font-medium text-ink' : ''}`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
