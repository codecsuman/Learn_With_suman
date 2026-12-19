const VARIANTS = {
  primary:
    'bg-accent text-on-accent hover:opacity-90 active:opacity-95 disabled:opacity-50 dark:hover:bg-accent-hover dark:hover:opacity-100 dark:active:bg-accent-pressed dark:active:opacity-100 dark:disabled:bg-accent-disabled dark:disabled:text-accent-disabled-text dark:disabled:opacity-100',
  // Only for actions inside learning content; the colour comes from the context.
  module:
    'ctx-bg text-bg hover:opacity-90 active:opacity-95 disabled:opacity-50 dark:text-ink',
  secondary:
    'border border-control bg-surface text-ink hover:bg-surface-2 disabled:opacity-50 dark:hover:bg-surface-hover dark:disabled:text-disabled dark:disabled:opacity-100',
  ghost:
    'text-muted hover:bg-surface-2 hover:text-ink disabled:opacity-50 dark:hover:bg-surface-hover dark:disabled:text-disabled dark:disabled:opacity-100',
  danger:
    'bg-danger text-on-danger hover:opacity-90 disabled:opacity-50 dark:hover:bg-danger-hover dark:hover:opacity-100 dark:active:bg-danger-pressed dark:active:opacity-100',
  'danger-outline':
    'border border-danger text-danger hover:bg-danger/10 disabled:opacity-50 dark:hover:border-danger-hover dark:hover:bg-danger-soft dark:hover:text-danger-hover dark:disabled:border-disabled dark:disabled:text-disabled dark:disabled:opacity-100',
};

const SIZES = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
};

export function buttonClasses({ variant = 'primary', size = 'md', className = '' } = {}) {
  return [
    'inline-flex items-center justify-center rounded-lg font-medium transition',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[size] ?? SIZES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export default function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
