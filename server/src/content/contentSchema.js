/**
 * Optional metadata accepted on content entities.
 * All fields are optional, so existing course files remain valid.
 */
export const TOPIC_VALUES = ['java', 'dsa', 'sql', 'backend', 'cs', 'placement', 'aptitude', 'html', 'css', 'javascript'];

export const MODULE_COLOR_VALUES = [
  'orange', 'violet', 'blue', 'fuchsia', 'cyan', 'rose',
  'gold', 'emerald', 'indigo', 'lime', 'sky', 'stone',
];

// easy/medium/hard describe problem difficulty; the remaining values are the
// legacy level labels already used by the imported course files.
export const DIFFICULTY_VALUES = [
  'easy', 'medium', 'hard',
  'beginner', 'intermediate', 'advanced', 'beginner-to-advanced',
];

const positiveInteger = value => Number.isInteger(value) && value > 0;

/** Returns a human-readable error message, or null when the metadata is valid. */
export function validateOptionalMetadata(meta, kind) {
  if (meta.topic !== undefined && !TOPIC_VALUES.includes(meta.topic)) {
    return `Unknown topic "${meta.topic}". Allowed topics: ${TOPIC_VALUES.join(', ')}.`;
  }
  if (meta.color !== undefined) {
    if (kind !== 'module') return 'color is only supported on modules.';
    if (!MODULE_COLOR_VALUES.includes(meta.color)) {
      return `Unknown color "${meta.color}". Allowed colors: ${MODULE_COLOR_VALUES.join(', ')}.`;
    }
  }
  if (meta.difficulty !== undefined && !DIFFICULTY_VALUES.includes(meta.difficulty)) {
    return `Unknown difficulty "${meta.difficulty}". Allowed difficulties: ${DIFFICULTY_VALUES.join(', ')}.`;
  }
  if (meta.leetcodeNumber !== undefined && !positiveInteger(meta.leetcodeNumber)) {
    return 'leetcodeNumber must be a positive integer.';
  }
  if (meta.estimatedMinutes !== undefined && !positiveInteger(meta.estimatedMinutes)) {
    return 'estimatedMinutes must be a positive integer.';
  }
  return null;
}
