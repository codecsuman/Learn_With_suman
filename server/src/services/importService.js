import { marked } from 'marked';
import { Question } from '../models/Question.js';
import { ANSWER_MAX_LENGTH, isBlankAnswer, sanitizeAnswerHtml } from './answerSanitizer.js';
import { answerToPlainText } from './searchService.js';
import { normalizeKey, normalizeTags } from '../utils/normalize.js';
import { validationError } from '../utils/contentHelpers.js';

export const IMPORT_FORMATS = ['json', 'markdown', 'text'];
export const IMPORT_CONTENT_MAX_LENGTH = 500_000;
export const IMPORT_MAX_ROWS = 500;
export const IMPORT_TITLE_MAX_LENGTH = 200;

const TEXT_SEPARATOR = /^\s*-{3,}\s*$/;

/** Validates the format/content half of a preview or commit request. */
export function readImportInput(body = {}) {
  if (typeof body.format !== 'string' || !body.format.trim()) {
    throw validationError({ format: 'Choose an import format: json, markdown or text.' });
  }
  const format = body.format.trim().toLowerCase();
  if (!IMPORT_FORMATS.includes(format)) {
    throw validationError({ format: 'format must be one of: json, markdown, text.' });
  }

  if (typeof body.content !== 'string' || !body.content.trim()) {
    throw validationError({ content: 'Paste or load some content to import.' });
  }
  if (body.content.length > IMPORT_CONTENT_MAX_LENGTH) {
    throw validationError({
      content: `Import content must be ${IMPORT_CONTENT_MAX_LENGTH.toLocaleString('en-US')} characters or fewer.`,
    });
  }

  return { format, content: body.content };
}

function assertRowLimit(count) {
  if (count > IMPORT_MAX_ROWS) {
    throw validationError({
      content: `An import can contain at most ${IMPORT_MAX_ROWS} questions. Split it into smaller imports.`,
    });
  }
}

function readJsonRows(content) {
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (error) {
    throw validationError(
      { content: `Content is not valid JSON: ${error.message}` },
      'Could not read the JSON import.',
    );
  }

  let list;
  if (Array.isArray(parsed)) {
    list = parsed;
  } else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.questions)) {
    list = parsed.questions;
  } else {
    throw validationError({
      content: 'JSON must be an array of questions or an object with a "questions" array.',
    });
  }

  if (list.length === 0) {
    throw validationError({ content: 'Add at least one question to import.' });
  }
  assertRowLimit(list.length);

  return list.map((item, index) => {
    const isObject = item !== null && typeof item === 'object' && !Array.isArray(item);
    return {
      row: index + 1,
      invalidShape: !isObject,
      rawTitle: isObject ? item.title : undefined,
      rawAnswer: isObject ? item.answer : undefined,
      tagsRaw: isObject ? item.tags : undefined,
    };
  });
}

function markdownHeadingTitle(line) {
  // Only `##` (not `###` or deeper) starts a new item.
  const match = /^##(?!#)(?:[ \t]+(.*))?$/.exec(line);
  if (!match) return null;
  return (match[1] ?? '')
    .replace(/[ \t]+#+[ \t]*$/, '')
    .trim();
}

function readMarkdownRows(content) {
  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const rawRows = [];
  let preamble = [];
  let current = null;
  let fence = null;

  for (const line of lines) {
    let fenceBoundary = false;

    if (fence) {
      const closePattern = new RegExp(`^ {0,3}${fence.char}{${fence.length},}[ \\t]*$`);
      if (closePattern.test(line)) {
        fence = null;
        fenceBoundary = true;
      }
    } else {
      const opening = /^ {0,3}(`{3,}|~{3,})/.exec(line);
      if (opening) {
        fence = { char: opening[1][0] === '`' ? '`' : '~', length: opening[1].length };
        fenceBoundary = true;
      }
    }

    if (!fence && !fenceBoundary) {
      const heading = markdownHeadingTitle(line);
      if (heading !== null) {
        if (current) {
          rawRows.push(current);
        } else if (preamble.some((entry) => entry.trim())) {
          const firstLine = preamble.find((entry) => entry.trim()).trim();
          rawRows.push({
            row: 0,
            title: firstLine.slice(0, IMPORT_TITLE_MAX_LENGTH),
            parserErrors: [
              'Text before the first "## " heading is not attached to a question. Start each question with a "## " heading.',
            ],
          });
        }
        current = { row: 0, rawTitle: heading, rawAnswer: '', lines: [] };
        preamble = [];
        continue;
      }
    }

    if (current) current.lines.push(line);
    else preamble.push(line);
  }

  if (current) {
    rawRows.push(current);
  } else if (rawRows.length === 0 && preamble.some((entry) => entry.trim())) {
    const firstLine = preamble.find((entry) => entry.trim()).trim();
    rawRows.push({
      row: 0,
      title: firstLine.slice(0, IMPORT_TITLE_MAX_LENGTH),
      parserErrors: [
        'No "## " heading was found. In Markdown format, each question starts with a level-two heading such as "## My question".',
      ],
    });
  }

  assertRowLimit(rawRows.length);

  return rawRows.map((entry, index) => ({
    ...entry,
    row: index + 1,
    rawAnswer: entry.lines ? entry.lines.join('\n').trim() : '',
    tagsRaw: undefined,
  }));
}

function readTextRows(content) {
  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const blocks = [];
  let current = [];

  for (const line of lines) {
    if (TEXT_SEPARATOR.test(line)) {
      blocks.push(current);
      current = [];
    } else {
      current.push(line);
    }
  }
  blocks.push(current);

  const nonEmptyBlocks = blocks.filter((block) => block.some((line) => line.trim()));
  if (nonEmptyBlocks.length === 0) {
    throw validationError({ content: 'Add at least one question to import.' });
  }
  assertRowLimit(nonEmptyBlocks.length);

  return nonEmptyBlocks.map((block, index) => {
    const titleIndex = block.findIndex((line) => line.trim());
    const rawTitle = block[titleIndex].trim();
    const rawAnswer = block.slice(titleIndex + 1).join('\n').trim();
    return {
      row: index + 1,
      rawTitle,
      rawAnswer,
      tagsRaw: undefined,
    };
  });
}

function convertAnswer(rawAnswer, format) {
  const rendered = marked.parse(rawAnswer, {
    async: false,
    gfm: true,
    breaks: format === 'text',
  });
  const html = typeof rendered === 'string' ? rendered : '';
  const sanitized = sanitizeAnswerHtml(html);
  if (!sanitized || isBlankAnswer(sanitized)) return { html: '', error: 'Answer is empty after converting and sanitising.' };
  if (sanitized.length > ANSWER_MAX_LENGTH) {
    return { html: '', error: `Answer must be ${ANSWER_MAX_LENGTH} characters or fewer.` };
  }
  return { html: sanitized, error: null };
}

function validateRow(raw, format) {
  const errors = [...(raw.parserErrors ?? [])];
  const title = typeof raw.rawTitle === 'string' ? raw.rawTitle.trim() : '';

  if (raw.invalidShape) {
    errors.push('Each item must be an object with "title" and "answer".');
  } else if (!raw.parserErrors) {
    if (!title) errors.push('Title is required.');
    else if (title.length > IMPORT_TITLE_MAX_LENGTH) {
      errors.push(`Title must be ${IMPORT_TITLE_MAX_LENGTH} characters or fewer.`);
    }
  }

  let answer = '';
  let preview = '';
  if (!raw.invalidShape && !raw.parserErrors) {
    if (typeof raw.rawAnswer !== 'string' || !raw.rawAnswer.trim()) {
      errors.push('Answer is required.');
    } else if (raw.rawAnswer.length > ANSWER_MAX_LENGTH) {
      errors.push(`Answer must be ${ANSWER_MAX_LENGTH} characters or fewer.`);
    } else {
      try {
        const converted = convertAnswer(raw.rawAnswer, format);
        if (converted.error) errors.push(converted.error);
        else {
          answer = converted.html;
          preview = answerToPlainText(answer).slice(0, 240);
        }
      } catch {
        errors.push('Answer could not be converted to HTML.');
      }
    }
  }

  let tags = [];
  if (raw.tagsRaw !== undefined) {
    if (!Array.isArray(raw.tagsRaw) || raw.tagsRaw.some((tag) => typeof tag !== 'string')) {
      errors.push('Tags must be a list of text values.');
    } else {
      const normalized = normalizeTags(raw.tagsRaw);
      if (normalized.length > 20) errors.push('A question can have at most 20 tags.');
      else tags = normalized;
    }
  }

  return {
    row: raw.row,
    title,
    tags,
    answer,
    preview,
    errors,
  };
}

/** Parses + validates rows without touching the database. */
export function parseImportRows(format, content) {
  let rawRows;
  if (format === 'json') rawRows = readJsonRows(content);
  else if (format === 'markdown') rawRows = readMarkdownRows(content);
  else rawRows = readTextRows(content);

  return rawRows.map((raw) => validateRow(raw, format));
}

/**
 * Full import plan: parsing, validation and duplicate detection against the
 * destination module (both existing questions and earlier rows in the same
 * import). Used by preview and repeated by commit so the commit revalidates.
 */
export async function buildImportPlan({ format, content, moduleId }) {
  const rows = parseImportRows(format, content);
  const existing = await Question.find({ moduleId }).select('title').lean();
  const existingByTitle = new Map(existing.map((entry) => [normalizeKey(entry.title), String(entry._id)]));
  const seenInFile = new Map();

  let ready = 0;
  let duplicate = 0;
  let error = 0;

  const analysed = rows.map((row) => {
    if (row.errors.length > 0) {
      error += 1;
      return { ...row, status: 'error', duplicate: null };
    }

    const key = normalizeKey(row.title);
    if (existingByTitle.has(key)) {
      duplicate += 1;
      return {
        ...row,
        status: 'duplicate',
        duplicate: { type: 'existing', questionId: existingByTitle.get(key) },
      };
    }
    if (seenInFile.has(key)) {
      duplicate += 1;
      return {
        ...row,
        status: 'duplicate',
        duplicate: { type: 'in-file', row: seenInFile.get(key) },
      };
    }

    seenInFile.set(key, row.row);
    ready += 1;
    return { ...row, status: 'new', duplicate: null };
  });

  return {
    rows: analysed,
    summary: { total: rows.length, ready, duplicate, error },
  };
}
