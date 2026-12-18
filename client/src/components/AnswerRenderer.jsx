import { useEffect, useRef } from 'react';
import DOMPurify from 'dompurify';
import { enhanceAnswer } from '../utilities/enhanceAnswer.js';

/**
 * Second layer of HTML defence (the first is server-side sanitisation on write).
 * Stored answers are untrusted input: they may come from a chat, a bulk import or
 * an older sanitiser version.
 */
export const ALLOWED_TAGS = [
  'p', 'br', 'div', 'span',
  'h1', 'h2', 'h3', 'h4',
  'strong', 'b', 'em', 'i', 'u', 's', 'mark', 'sub', 'sup',
  'ul', 'ol', 'li',
  'blockquote', 'hr',
  'a',
  'code', 'pre',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'img',
];

export const ALLOWED_ATTR = [
  'id',
  'href', 'title', 'target', 'rel',
  'src', 'alt', 'width', 'height',
  'colspan', 'rowspan', 'scope',
  'class',
];

const HLJS_CLASS = /^hljs-[a-z0-9_-]+$/i;
const HLJS_MODIFIER_CLASSES = new Set([
  'function_',
  'class_',
  'language_',
  'inherited__',
  'constant_',
  'invoke__',
]);

function cleanHighlightClasses(root) {
  for (const span of Array.from(root.querySelectorAll('span'))) {
    const classes = Array.from(span.classList).filter(
      (name) => HLJS_CLASS.test(name) || HLJS_MODIFIER_CLASSES.has(name),
    );
    const keep = Boolean(span.closest('code')) && classes.some((name) => HLJS_CLASS.test(name));
    if (!keep) {
      // Unwrap the disallowed span so its text is kept.
      span.replaceWith(...span.childNodes);
      continue;
    }
    span.className = classes.join(' ');
  }

  for (const element of root.querySelectorAll('[class]')) {
    if (element.tagName === 'SPAN' && element.closest('code')) continue;
    if (element.tagName === 'CODE') {
      const match = /(?:^|\s)(language-[\w+#.-]+)/i.exec(element.className);
      if (match) element.className = match[1].toLowerCase();
      else element.removeAttribute('class');
      continue;
    }
    element.removeAttribute('class');
  }
}

export function sanitizeAnswer(html) {
  const clean = DOMPurify.sanitize(html ?? '', {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'textarea', 'select', 'option', 'svg', 'math'],
    FORBID_ATTR: ['style', 'srcset', 'onerror', 'onload', 'onclick', 'onmouseover'],
  });

  // DOMPurify does not filter CSS class values, so enforce the small
  // syntax-highlighting allow-list separately: language-* on code and
  // hljs-* on spans inside code only.
  const template = document.createElement('template');
  template.innerHTML = clean;
  cleanHighlightClasses(template.content);
  return template.innerHTML;
}

export default function AnswerRenderer({ html, className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;

    // Written through the DOM (not dangerouslySetInnerHTML) so React never
    // reconciles the enhanced code blocks.
    element.innerHTML = sanitizeAnswer(html);
    const cleanup = enhanceAnswer(element);

    return () => {
      cleanup();
      element.innerHTML = '';
    };
  }, [html]);

  return <div ref={containerRef} className={`prose-answer ${className}`.trim()} />;
}
