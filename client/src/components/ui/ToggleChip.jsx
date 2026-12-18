/** Filter pill. Uses the current context colour when active. */
export default function ToggleChip({ active = false, children, className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
        active
          ? 'ctx-border ctx-bg ctx-text'
          : 'border-control bg-surface text-muted hover:bg-surface-2 hover:text-ink'
      } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
