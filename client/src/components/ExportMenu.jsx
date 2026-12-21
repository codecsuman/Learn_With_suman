import { useEffect, useRef, useState } from 'react';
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
  const optionsRef = useRef(null);
  const [open, setOpen] = useState(false);
  const disabled = !scope || !id;

  useEffect(() => {
    if (!open) return undefined;
    function positionOptions() {
      const options = optionsRef.current;
      if (!options) return;
      options.style.transform = '';
      options.style.bottom = '';
      const rect = options.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const shift = Math.max(16 - rect.left, Math.min(0, viewportWidth - 16 - rect.right));
      options.style.transform = `translateX(${shift}px)`;
      const trigger = detailsRef.current?.querySelector('summary').getBoundingClientRect();
      if (trigger && rect.bottom > window.innerHeight - 80 && trigger.top > rect.height + 16) {
        options.style.bottom = 'calc(100% + 0.25rem)';
      }
    }
    positionOptions();
    window.addEventListener('resize', positionOptions);
    window.addEventListener('scroll', positionOptions, { passive: true });
    return () => {
      window.removeEventListener('resize', positionOptions);
      window.removeEventListener('scroll', positionOptions);
    };
  }, [open]);

  return (
    <details ref={detailsRef} onToggle={(event) => setOpen(event.currentTarget.open)} className="relative">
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

      <ul ref={optionsRef} className="export-options absolute right-0 z-20 mt-1 rounded-xl border border-line bg-surface p-1 shadow-lift">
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
