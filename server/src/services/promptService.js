import { parse } from 'node-html-parser';

/**
 * Prompt library helpers.
 *
 * Prompt modules store their prompts as sanitised HTML (the same editor format
 * as every other item). A "Copy prompt" button must copy the ORIGINAL prompt
 * text — placeholders such as {{topic}} and code-block indentation/newlines
 * included — and must NOT copy viewer chrome (code-block Copy buttons,
 * language labels, table wrappers) that the client adds after rendering.
 *
 * `answerToCopyText` therefore converts the stored HTML into plain text on the
 * server; the client copies that string verbatim.
 */

export const PROMPTS_LIMIT = 200;
export const PROMPT_QUERY_MAX_LENGTH = 200;
export const PROMPT_TAG_MAX_LENGTH = 60;

const INLINE_TAGS = new Set([
  'a', 'abbr', 'b', 'bdi', 'bdo', 'cite', 'code', 'del', 'em', 'i', 'ins', 'kbd',
  'mark', 'q', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var',
]);
const PARAGRAPH_TAGS = new Set(['p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote']);
const LIST_TAGS = new Set(['ul', 'ol']);
const LIST_ITEM_TAGS = new Set(['li']);
const TABLE_TAGS = new Set(['table', 'thead', 'tbody', 'tfoot']);
const PRE_PLACEHOLDER = /\u0000PRE(\d+)\u0000/g;

const tagOf = (node) => (node.rawTagName || '').toLowerCase();

/** Decode HTML entities without interpreting the text as markup. */
function decodeEntities(escaped) {
  return parse(`<p>${escaped}</p>`).textContent;
}

function preText(node) {
  // node-html-parser treats <pre> content as raw text, so innerHTML is the
  // escaped text plus (usually) a single wrapping <code> element.
  const inner = String(node.innerHTML ?? '')
    .replace(/^\s*<code\b[^>]*>/i, '')
    .replace(/<\/code>\s*$/i, '');
  return decodeEntities(inner).replace(/\r\n?/g, '\n').replace(/\n+$/, '');
}

function renderChildren(node, parts, preBlocks) {
  for (const child of node.childNodes ?? []) renderNode(child, parts, preBlocks);
}

function renderNode(node, parts, preBlocks) {
  if (node.nodeType === 3) {
    const text = node.text;
    if (text.trim() === '') {
      // Whitespace between blocks in pretty-printed HTML is not prompt text,
      // but a space between inline elements (A <strong>B</strong>) is kept.
      const previous = parts[parts.length - 1] ?? '';
      if (previous.endsWith('\n\n') || previous === '') return;
    }
    parts.push(text);
    return;
  }
  if (node.nodeType !== 1) return;

  const tag = tagOf(node);

  if (tag === 'br') {
    parts.push('\n');
    return;
  }
  if (tag === 'img') {
    const alt = node.getAttribute('alt');
    if (alt) parts.push(alt);
    return;
  }
  if (tag === 'hr') {
    parts.push('\n\n---\n\n');
    return;
  }
  if (tag === 'pre') {
    const index = preBlocks.push(preText(node)) - 1;
    parts.push(`\n\n\u0000PRE${index}\u0000\n\n`);
    return;
  }
  if (LIST_ITEM_TAGS.has(tag)) {
    const previous = parts[parts.length - 1] ?? '';
    if (!previous.endsWith('\n')) parts.push('\n');
    parts.push('- ');
    for (const child of node.childNodes ?? []) {
      // TipTap wraps list item text in <p>; do not turn that into a paragraph break.
      if (child.nodeType === 1 && PARAGRAPH_TAGS.has(tagOf(child))) {
        renderChildren(child, parts, preBlocks);
      } else {
        renderNode(child, parts, preBlocks);
      }
    }
    parts.push('\n');
    return;
  }
  if (LIST_TAGS.has(tag)) {
    parts.push('\n');
    renderChildren(node, parts, preBlocks);
    parts.push('\n');
    return;
  }
  if (tag === 'tr') {
    parts.push('\n');
    const cells = (node.childNodes ?? []).filter(
      (child) => child.nodeType === 1 && ['td', 'th'].includes(tagOf(child)),
    );
    cells.forEach((cell, index) => {
      if (index > 0) parts.push(' | ');
      renderChildren(cell, parts, preBlocks);
    });
    parts.push('\n');
    return;
  }
  if (TABLE_TAGS.has(tag)) {
    parts.push('\n');
    renderChildren(node, parts, preBlocks);
    parts.push('\n');
    return;
  }
  if (PARAGRAPH_TAGS.has(tag)) {
    parts.push('\n\n');
    renderChildren(node, parts, preBlocks);
    parts.push('\n\n');
    return;
  }
  if (INLINE_TAGS.has(tag)) {
    renderChildren(node, parts, preBlocks);
    return;
  }
  renderChildren(node, parts, preBlocks);
}

/**
 * Sanitised answer HTML → the exact prompt text a user expects to paste.
 * Preformatted code keeps its internal whitespace and newlines byte-for-byte;
 * everything else is normalised to single blank lines between blocks.
 */
export function answerToCopyText(html = '') {
  const source = String(html ?? '');
  if (!source.trim()) return '';

  const parts = [];
  const preBlocks = [];
  renderChildren(parse(source, { comment: false }), parts, preBlocks);

  let text = parts
    .join('')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\n+|\n+$/g, '');

  text = text.replace(PRE_PLACEHOLDER, (_match, index) => preBlocks[Number(index)] ?? '');
  return text.replace(/\n+$/, '');
}

export function normalizePromptTag(value) {
  return String(value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}
