import { parse } from 'node-html-parser';

/**
 * The stored answer is sanitised HTML with a small allow-list. This converts it to
 * a renderer-neutral block list for DOCX/PPTX (and the PDFKit fallback).
 *
 * Blocks:
 *   { type: 'heading', level, runs }
 *   { type: 'paragraph', runs }
 *   { type: 'list', ordered, items: [{ level, runs }] }
 *   { type: 'code', text }
 *   { type: 'quote', runs }
 *   { type: 'table', rows: [[runs]] }
 *   { type: 'image', alt }
 *   { type: 'rule' }
 */

const INLINE_STYLE_TAGS = {
  strong: 'bold',
  b: 'bold',
  em: 'italic',
  i: 'italic',
  u: 'underline',
  s: 'strike',
  del: 'strike',
  code: 'code',
};

const normalizeInlineText = (text) => String(text ?? '').replace(/\s+/g, ' ');

function textNode(value, style) {
  const text = normalizeInlineText(value);
  return text ? [{ text, ...style }] : [];
}

export function runsFromNode(node, style = {}) {
  if (!node) return [];

  if (node.nodeType === 3) return textNode(node.text, style);

  const tag = String(node.tagName ?? '').toLowerCase();
  if (tag === 'br') return [{ text: '\n', ...style }];

  const next = { ...style };
  const styleKey = INLINE_STYLE_TAGS[tag];
  if (styleKey) next[styleKey] = true;
  if (tag === 'a') {
    const href = node.getAttribute('href');
    if (href) next.link = href;
  }

  return mergeRuns((node.childNodes ?? []).flatMap((child) => runsFromNode(child, next)));
}

export function mergeRuns(runs) {
  const merged = [];
  for (const run of runs) {
    if (!run.text) continue;
    const previous = merged[merged.length - 1];
    const same =
      previous &&
      Boolean(previous.bold) === Boolean(run.bold) &&
      Boolean(previous.italic) === Boolean(run.italic) &&
      Boolean(previous.underline) === Boolean(run.underline) &&
      Boolean(previous.strike) === Boolean(run.strike) &&
      Boolean(previous.code) === Boolean(run.code) &&
      previous.link === run.link;
    if (same) previous.text += run.text;
    else merged.push({ ...run });
  }
  return merged;
}

export function runsToText(runs) {
  return mergeRuns(runs)
    .map((run) => run.text)
    .join('')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function blockFromElement(element) {
  const tag = String(element.tagName ?? '').toLowerCase();

  if (/^h[1-6]$/.test(tag)) {
    const level = Number(tag.slice(1));
    return { type: 'heading', level, runs: runsFromNode(element) };
  }

  if (tag === 'p') return { type: 'paragraph', runs: runsFromNode(element) };

  if (tag === 'ul' || tag === 'ol') {
    const items = [];
    const walk = (list, level) => {
      for (const li of list.childNodes.filter(
        (child) => child.nodeType === 1 && String(child.tagName).toLowerCase() === 'li',
      )) {
        const inlineChildren = li.childNodes.filter(
          (child) =>
            !(child.nodeType === 1 && ['ul', 'ol'].includes(String(child.tagName).toLowerCase())),
        );
        items.push({ level, runs: mergeRuns(inlineChildren.flatMap((child) => runsFromNode(child))) });
        for (const nested of inlineChildren) {
          if (nested.nodeType === 1) {
            const nestedTag = String(nested.tagName).toLowerCase();
            if (nestedTag === 'ul' || nestedTag === 'ol') walk(nested, level + 1);
          }
        }
        for (const nested of li.childNodes) {
          if (nested.nodeType === 1) {
            const nestedTag = String(nested.tagName).toLowerCase();
            if (nestedTag === 'ul' || nestedTag === 'ol') walk(nested, level + 1);
          }
        }
      }
    };
    walk(element, 0);
    return { type: 'list', ordered: tag === 'ol', items };
  }

  if (tag === 'pre') {
    return { type: 'code', text: String(element.text ?? '').replace(/\n+$/, '') };
  }

  if (tag === 'blockquote') {
    return { type: 'quote', runs: runsFromNode(element) };
  }

  if (tag === 'hr') return { type: 'rule' };

  if (tag === 'img') {
    return { type: 'image', alt: element.getAttribute('alt') ?? '' };
  }

  if (tag === 'table') {
    const rows = element
      .querySelectorAll('tr')
      .map((row) =>
        row
          .querySelectorAll('th,td')
          .map((cell) => mergeRuns(runsFromNode(cell))),
      )
      .filter((row) => row.length > 0);
    return { type: 'table', rows };
  }

  return { type: 'container', children: blocksFromNodes(element.childNodes ?? []) };
}

function blocksFromNodes(nodes) {
  const blocks = [];
  for (const node of nodes) {
    if (node.nodeType === 3) {
      const runs = textNode(node.text, {});
      if (runs.length) blocks.push({ type: 'paragraph', runs });
      continue;
    }
    if (node.nodeType !== 1) continue;

    const block = blockFromElement(node);
    if (!block) continue;
    if (block.type === 'container') blocks.push(...block.children);
    else if (block.type === 'heading' || block.type === 'paragraph') {
      if (runsToText(block.runs)) blocks.push(block);
    } else if (block.type === 'list') {
      if (block.items.length) blocks.push(block);
    } else if (block.type === 'table') {
      if (block.rows.length) blocks.push(block);
    } else blocks.push(block);
  }
  return blocks;
}

export function htmlToBlocks(html) {
  const root = parse(String(html ?? ''), { blockTextElements: { pre: true } });
  return blocksFromNodes(root.childNodes ?? []);
}

/** Plain-text lines for slide/fallback rendering. No silent dropping of content. */
export function blocksToLines(blocks) {
  const lines = [];
  for (const block of blocks) {
    if (block.type === 'heading') lines.push(runsToText(block.runs));
    else if (block.type === 'paragraph') lines.push(runsToText(block.runs));
    else if (block.type === 'quote') lines.push(`“${runsToText(block.runs)}”`);
    else if (block.type === 'code') lines.push(...block.text.split('\n').map((line) => `    ${line}`));
    else if (block.type === 'list') {
      block.items.forEach((item, index) => {
        const bullet = block.ordered ? `${index + 1}.` : '•';
        lines.push(`${'  '.repeat(item.level)}${bullet} ${runsToText(item.runs)}`);
      });
    } else if (block.type === 'table') {
      for (const row of block.rows) lines.push(row.map((cell) => runsToText(cell)).join(' | '));
    } else if (block.type === 'image') {
      lines.push(`[Image omitted from this export${block.alt ? `: ${block.alt}` : ''}]`);
    } else if (block.type === 'rule') {
      lines.push('―――');
    }
  }
  return lines.filter((line) => String(line).trim() !== '');
}
