import sanitizeHtml from 'sanitize-html';

/** Hard cap on one answer. The JSON body limit is lower, so this is a sanity guard. */
export const ANSWER_MAX_LENGTH = 300_000;

/**
 * Server-side allow-list. The client sanitises again before rendering, but stored
 * HTML must already be safe because exports (Phase 5) and future clients reuse it.
 *
 * `b`, `i` and `del` are accepted because pasted Markdown commonly produces them;
 * they map to the same semantics as strong/em/s.
 */
const ALLOWED_TAGS = [
  'p', 'br',
  'h1', 'h2', 'h3', 'h4',
  'strong', 'b', 'em', 'i', 'u', 's', 'del',
  'ul', 'ol', 'li',
  'blockquote', 'hr',
  'a',
  'code', 'pre',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'img',
];

const ALLOWED_ATTRIBUTES = {
  a: ['href', 'title', 'target', 'rel'],
  img: ['src', 'alt', 'title', 'width', 'height'],
  code: ['class'],
  pre: ['class'],
  th: ['colspan', 'rowspan', 'scope'],
  td: ['colspan', 'rowspan'],
  ol: ['start'],
};

/**
 * Sanitises answer HTML.
 * - Scripts, event handlers, iframes, styles and unknown tags are dropped.
 * - Links keep http(s), mailto and relative URLs only; external links get
 *   target/rel so they cannot reach back into the app window.
 * - `code` keeps a single `language-*` class so Copy/language labels keep working.
 * - Images may be http(s) or inline data URIs (the body limit caps their size).
 */
export function sanitizeAnswerHtml(input) {
  if (typeof input !== 'string' || !input.trim()) return '';

  return sanitizeHtml(input, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: { img: ['http', 'https', 'data'] },
    allowProtocolRelative: false,
    disallowedTagsMode: 'discard',
    parseStyleAttributes: false,
    transformTags: {
      a(tagName, attribs) {
        const href = attribs.href ?? '';
        const external = /^https?:/i.test(href);
        return {
          tagName,
          attribs: {
            ...attribs,
            ...(external
              ? { target: '_blank', rel: 'noopener noreferrer nofollow' }
              : { rel: 'nofollow' }),
          },
        };
      },
      code(tagName, attribs) {
        const match = /(?:^|\s)(language-[\w+#.-]+)/i.exec(attribs.class ?? '');
        return { tagName, attribs: match ? { class: match[1].toLowerCase() } : {} };
      },
    },
  }).trim();
}

/**
 * True when the sanitised answer has no text and no meaningful embedded content.
 * An answer that is only an image, table or horizontal rule is allowed.
 */
export function isBlankAnswer(html) {
  if (/<(img|hr|table)[\s>]/i.test(html)) return false;
  const text = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;/gi, ' ')
    .trim();
  return text.length === 0;
}
