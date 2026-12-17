/** Problem difficulty pills, separate from module colours. */
export const DIFFICULTIES = {
  easy: { key: 'easy', label: 'Easy', className: 'border-diff-easy/30 bg-diff-easy/10 text-diff-easy' },
  medium: { key: 'medium', label: 'Medium', className: 'border-diff-medium/30 bg-diff-medium/10 text-diff-medium' },
  hard: { key: 'hard', label: 'Hard', className: 'border-diff-hard/30 bg-diff-hard/10 text-diff-hard' },
};

export function difficultyFor(value) {
  return DIFFICULTIES[String(value ?? '').toLowerCase()] ?? null;
}
