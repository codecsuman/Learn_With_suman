import { BookOpen, CheckCircle2, CircleDashed, Pencil } from 'lucide-react';

/** Status tones stay separate from module colours. */
export const STATUSES = {
  published: { key: 'published', label: 'Published', icon: CheckCircle2 },
  pending: { key: 'pending', label: 'Pending', icon: CircleDashed },
  draft: { key: 'draft', label: 'Draft', icon: Pencil },
  reference: { key: 'reference', label: 'Reference', icon: BookOpen },
};

export const STATUS_TONES = {
  published: 'border-status-published/30 bg-status-published/10 text-status-published',
  pending: 'border-status-pending/30 bg-status-pending/10 text-status-pending',
  draft: 'border-status-draft/30 bg-status-draft/10 text-status-draft',
  reference: 'border-status-reference/30 bg-status-reference/10 text-status-reference',
};

export function statusFor(value) {
  return STATUSES[value] ?? STATUSES.pending;
}
