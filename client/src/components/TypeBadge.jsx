import { MODULE_TYPE_LABELS } from '../utilities/moduleTypes.js';

/** Type pill for a module. Phase 6 gives each type its own learner rendering. */
export default function TypeBadge({ type = 'qa' }) {
  const label = MODULE_TYPE_LABELS[type] ?? MODULE_TYPE_LABELS.qa;
  return (
    <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
      {label}
    </span>
  );
}
