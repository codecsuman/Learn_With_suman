/**
 * Search helpers.
 *
 * The stored answer is sanitised HTML. Searching raw HTML would match tag names
 * ("strong", "class") and attribute values, so candidates are verified against a
 * plain-text projection of the answer before they are returned.
 */

export const SEARCH_QUERY_MAX_LENGTH = 200;
export const SEARCH_RESULT_LIMIT = 50;
export const SEARCH_PAGE_MAX_LIMIT = 100;
export const SNIPPET_RADIUS = 90;

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

function decodeEntities(text) {
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    const key = String(entity).toLowerCase();
    if (key.startsWith('#x')) {
      const codePoint = Number.parseInt(key.slice(2), 16);
      return Number.isFinite(codePoint) && codePoint > 0 && codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : ' ';
    }
    if (key.startsWith('#')) {
      const codePoint = Number.parseInt(key.slice(1), 10);
      return Number.isFinite(codePoint) && codePoint > 0 && codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : ' ';
    }
    return NAMED_ENTITIES[key] ?? match;
  });
}

/** HTML → readable text. Block boundaries become spaces, not glued words. */
export function answerToPlainText(html = '') {
  const text = String(html)
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|pre|tr|td|th|table|ul|ol)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return decodeEntities(text).replace(/\s+/g, ' ').trim();
}

export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizeSearchQuery(value) {
  return String(value).trim().replace(/\s+/g, ' ');
}

export function searchTerms(query) {
  return normalizeSearchQuery(query)
    .toLowerCase()
    .split(' ')
    .filter(Boolean);
}

/**
 * Every term must appear in the title, the tags or the plain-text answer.
 * Returns null when this question is not a match.
 */
export function evaluateQuestion(question, terms, phrase) {
  const title = String(question.title ?? '');
  const tags = Array.isArray(question.tags) ? question.tags.join(' ') : '';
  const plainText = question.searchText ?? answerToPlainText(question.answer ?? '');

  const titleLower = title.toLowerCase();
  const tagsLower = tags.toLowerCase();
  const answerLower = plainText.toLowerCase();

  let score = 0;
  let inTitle = false;
  let inTags = false;

  for (const term of terms) {
    const termInTitle = titleLower.includes(term);
    const termInTags = tagsLower.includes(term);
    const termInAnswer = answerLower.includes(term);

    if (!termInTitle && !termInTags && !termInAnswer) return null;

    if (termInTitle) score += 8;
    if (termInTags) score += 4;
    if (termInAnswer) score += 2;
    inTitle ||= termInTitle;
    inTags ||= termInTags;
  }

  // A contiguous title hit is the strongest signal for a personal library.
  if (phrase && titleLower.includes(phrase)) score += 6;

  const matchedIn = inTitle ? 'title' : inTags ? 'tags' : 'answer';
  return { plainText, score, matchedIn };
}

/**
 * A short plain-text excerpt around the first matching term, plus the character
 * ranges of every term occurrence inside that excerpt. Ranges let the client
 * highlight exactly what matched without regex-over-snippet guesswork and
 * without ever receiving HTML.
 */
export function buildSnippetRanges(plainText, terms, radius = SNIPPET_RADIUS) {
  const text = String(plainText ?? '').trim();
  if (!text) return { text: '', ranges: [] };

  const lower = text.toLowerCase();
  let index = -1;
  for (const term of terms) {
    const found = lower.indexOf(term);
    if (found !== -1 && (index === -1 || found < index)) index = found;
  }

  if (index === -1) {
    const truncated = text.length > radius * 2;
    return { text: truncated ? `${text.slice(0, radius * 2).trimEnd()}…` : text, ranges: [] };
  }

  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + radius);
  const window = text.slice(start, end);
  const core = window.trim();
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  const coreOffset = prefix.length;

  const coreLower = core.toLowerCase();
  const ranges = [];
  for (const term of terms) {
    if (!term) continue;
    let from = 0;
    for (;;) {
      const at = coreLower.indexOf(term, from);
      if (at === -1) break;
      ranges.push([coreOffset + at, coreOffset + at + term.length]);
      from = at + Math.max(1, term.length);
    }
  }
  ranges.sort((left, right) => left[0] - right[0] || left[1] - right[1]);
  const merged = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([range[0], range[1]]);
  }
  return { text: `${prefix}${core}${suffix}`, ranges: merged };
}

/** A short plain-text excerpt around the first matching term. */
export function buildSnippet(plainText, terms, radius = SNIPPET_RADIUS) {
  return buildSnippetRanges(plainText, terms, radius).text;
}
