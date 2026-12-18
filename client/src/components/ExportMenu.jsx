import { useRef } from 'react';
import { ChevronDown, Download, FileDown, FileText, Presentation } from 'lucide-react';
import { apiBaseUrl } from '../api/client.js';

const FORMATS = [
  { format: 'pdf', label: 'PDF', hint: 'Print-ready document', icon: FileDown },
  { format: 'docx', label: 'Word', hint: 'Editable .docx', icon: FileText },
  { format: 'pptx', label: 'PowerPoint', hint: 'One item per slide', icon: Presentation },
];

/** Download links for one question, module or skill. Public reads; no session needed. */
export default function ExportMenu({ scope, id, label = 'Export' }) {
  const detailsRef = useRef(null);
  const disabled = !scope || !id;

  return (
    <details ref={detailsRef} className="relative">
      <summary
        aria-label={label ? `${label} ${scope}` : `Export ${scope}`}
        aria-disabled={disabled || undefined}
        className={[
          'inline-flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-lg border border-control bg-surface px-3 text-sm font-medium text-ink transition',
          'hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
          '[&::-webkit-details-marker]:hidden',
          disabled ? 'pointer-events-none opacity-50' : '',
        ].join(' ')}
      >
        <Download size={14} aria-hidden="true" />
        {label}
        <ChevronDown size={13} aria-hidden="true" className="text-muted" />
      </summary>

      <ul className="absolute right-0 z-20 mt-1 w-56 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-lift">
        {FORMATS.map(({ format, label: formatLabel, hint, icon: Icon }) => (
          <li key={format}>
            <a
              href={`${apiBaseUrl}/exports/${scope}/${id}?format=${format}`}
              onClick={() => {
                if (detailsRef.current) detailsRef.current.open = false;
              }}
              className="flex items-start gap-2 rounded-lg px-2.5 py-2 text-sm text-ink transition hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Icon size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-muted" />
              <span>
                <span className="block font-medium">{formatLabel}</span>
                <span className="block text-xs text-muted">{hint}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
