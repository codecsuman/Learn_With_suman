const styles = {
  pending: 'bg-surface-2 text-muted',
  draft: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200',
  published: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200',
};
export default function ContentStatusBadge({ status }) {
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${styles[status] ?? styles.pending}`}>{status === 'published' ? 'Published' : status === 'draft' ? 'Draft' : 'Pending'}</span>;
}
