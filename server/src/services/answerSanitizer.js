import sanitizeHtml from 'sanitize-html';
import { parse } from 'node-html-parser';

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
  'code', 'pre', 'span',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'img',
];

const ALLOWED_ATTRIBUTES = {
  a: ['href', 'title', 'target', 'rel'],
  img: ['src', 'alt', 'title', 'width', 'height'],
  th: ['colspan', 'rowspan', 'scope'],
  td: ['colspan', 'rowspan'],
  ol: ['start'],
};

const HLJS_CLASS = /^hljs-[a-z0-9_-]+$/i;
const HLJS_MODIFIER = /^(?:function_|class_|language_|inherited__|constant_|invoke__)$/i;
const CODE_LANGUAGE_CLASS = /^language-[a-z0-9+#.-]+$/i;

function safeHljsClasses(value) {
  return String(value ?? '')
    .split(/\s+/)
    .filter((name) => HLJS_CLASS.test(name) || HLJS_MODIFIER.test(name));
}

function hasHljsClass(node) {
  return safeHljsClasses(node.getAttribute('class')).some((name) => HLJS_CLASS.test(name));
}

function filterCodeNode(node) {
  if (node.nodeType !== 1) return [node];

  const tag = String(node.rawTagName ?? node.tagName ?? '').toLowerCase();
  if (tag === 'span') {
    // Only valid hljs spans remain after cleanHighlightMarkup().
    const children = node.childNodes.flatMap(filterCodeNode);
    node.set_content(children);
    return [node];
  }

  // Unwrap any other element inside code, keeping only its allowed text/spans.
  return node.childNodes.flatMap(filterCodeNode);
}

function cleanHighlightMarkup(html) {
  // Most answers do not contain code or spans; leave their bytes untouched.
  if (!/<(?:code|span)\b/i.test(html)) return html;

  const root = parse(html, { blockTextElements: {} });

  for (const span of root.querySelectorAll('span')) {
    const classes = safeHljsClasses(span.getAttribute('class'));
    const keep = Boolean(span.closest('code')) && classes.some((name) => HLJS_CLASS.test(name));
    if (!keep) {
      span.replaceWith(...span.childNodes);
      continue;
    }
    span.setAttribute('class', classes.join(' '));
  }

  for (const code of root.querySelectorAll('code')) {
    const match = /(?:^|\s)(language-[\w+#.-]+)/i.exec(code.getAttribute('class') ?? '');
    if (match) code.setAttribute('class', match[1].toLowerCase());
    else code.removeAttribute('class');

    const children = code.childNodes.flatMap(filterCodeNode);
    code.set_content(children);
  }

  return root.toString();
}

/**
 * Sanitises answer HTML.
 * - Scripts, event handlers, iframes, styles and unknown tags are dropped.
 * - Links keep http(s), mailto and relative URLs only; external links get
 *   target/rel so they cannot reach back into the app window.
 * - `code` keeps a single `language-*` class so Copy/language labels keep working.
 * - `span` is allowed only inside `code` and only with `hljs-*` classes produced
 *   by the syntax highlighter. Other markup inside code is unwrapped/removed.
 * - Images may be http(s) or inline data URIs (the body limit caps their size).
 */
export function sanitizeAnswerHtml(input) {
  if (typeof input !== 'string' || !input.trim()) return '';

  const sanitized = sanitizeHtml(input, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedClasses: {
      code: [CODE_LANGUAGE_CLASS],
      span: [HLJS_CLASS, HLJS_MODIFIER],
    },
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

  return cleanHighlightMarkup(sanitized);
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
