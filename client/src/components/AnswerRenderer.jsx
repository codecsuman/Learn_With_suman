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

export function sanitizeAnswer(html) {
  return DOMPurify.sanitize(html ?? '', {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'textarea', 'select', 'option', 'svg', 'math'],
    FORBID_ATTR: ['style', 'srcset', 'onerror', 'onload', 'onclick', 'onmouseover'],
  });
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
