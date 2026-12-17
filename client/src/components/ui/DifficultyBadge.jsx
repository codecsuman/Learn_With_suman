import { difficultyFor } from '../../config/difficulty.js';

export default function DifficultyBadge({ difficulty, className = '' }) {
  const info = difficultyFor(difficulty);
  if (!info) return null;
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${info.className} ${className}`}>
      {info.label}
    </span>
  );
}
