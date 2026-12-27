import { Skill } from '../models/Skill.js';
import { Module, MODULE_TYPES } from '../models/Module.js';
import { Question } from '../models/Question.js';
import { StudyState } from '../models/StudyState.js';
import { ContentStudyState } from '../models/ContentStudyState.js';
import { NoteBoard } from '../models/NoteBoard.js';
import { env } from '../config/env.js';
import { sanitizeAnswerHtml, ANSWER_MAX_LENGTH } from './answerSanitizer.js';
import { normalizeNoteBoard } from './noteBoardService.js';
import { idOf, isObjectId, normalizeKey, normalizeTags } from '../utils/normalize.js';

export const BACKUP_FORMAT = 'learn-with-suman-backup';
export const BACKUP_SCHEMA_VERSION = 1;
export const BACKUP_CONFIRMATION = 'REPLACE';

const MAX_NOTE_LENGTH = 20_000;
const REVISION_RESULTS = ['', 'got-it', 'review'];
const CONTENT_ID_PATTERN = /^file:[a-z0-9][a-z0-9-]{0,119}$/;

/** Optional study/note count keys stay omitted when empty so older backups/tests keep the same shape. */
function withOptionalCounts(counts, contentStudyStates, noteBoards) {
  const result = { ...counts };
  if (contentStudyStates > 0) result.contentStudyStates = contentStudyStates;
  if (noteBoards > 0) result.noteBoards = noteBoards;
  return result;
}

const isPlainObject = (value) =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const orderValue = (value) => {
  if (value === undefined || value === null) return 0;
  const number = Number(value);
  return Number.isFinite(number) ? Math.trunc(number) : null;
};

/** A complete, secret-free snapshot. Study state and note boards are owner-private and included. */
export async function buildBackup(ownerId) {
  const [skills, modules, questions, studyStates, contentStudyStates, noteBoards] = await Promise.all([
    Skill.find().sort({ order: 1, _id: 1 }).lean(),
    Module.find().sort({ skillId: 1, order: 1, _id: 1 }).lean(),
    Question.find().sort({ moduleId: 1, order: 1, _id: 1 }).lean(),
    ownerId
      ? StudyState.find({ ownerId }).sort({ questionId: 1 }).lean()
      : Promise.resolve([]),
    ownerId
      ? ContentStudyState.find({ ownerId }).sort({ contentId: 1 }).lean()
      : Promise.resolve([]),
    ownerId
      ? NoteBoard.find({ ownerId }).sort({ kind: 1, topicId: 1 }).lean()
      : Promise.resolve([]),
  ]);

  return {
    format: BACKUP_FORMAT,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    appVersion: env.version,
    exportedAt: new Date().toISOString(),
    counts: withOptionalCounts(
      {
        skills: skills.length,
        modules: modules.length,
        questions: questions.length,
        studyStates: studyStates.length,
      },
      contentStudyStates.length,
      noteBoards.length,
    ),
    data: {
      skills: skills.map((skill) => ({
        id: idOf(skill._id),
        name: skill.name,
        description: skill.description ?? '',
        order: skill.order ?? 0,
        published: skill.published !== false,
      })),
      modules: modules.map((module) => ({
        id: idOf(module._id),
        skillId: idOf(module.skillId),
        title: module.title,
        type: module.type ?? 'qa',
        order: module.order ?? 0,
        published: module.published !== false,
      })),
      questions: questions.map((question) => ({
        id: idOf(question._id),
        moduleId: idOf(question.moduleId),
        title: question.title,
        answer: question.answer ?? '',
        tags: Array.isArray(question.tags) ? question.tags : [],
        order: question.order ?? 0,
        published: question.published !== false,
      })),
      studyStates: studyStates.map((state) => ({
        questionId: idOf(state.questionId),
        done: Boolean(state.done),
        favorite: Boolean(state.favorite),
        note: state.note ?? '',
        revisionResult: state.revisionResult ?? '',
        lastReviewedAt: state.lastReviewedAt ? new Date(state.lastReviewedAt).toISOString() : null,
      })),
      ...(contentStudyStates.length
        ? {
            contentStudyStates: contentStudyStates.map((state) => ({
              contentId: state.contentId,
              done: Boolean(state.done),
              favorite: Boolean(state.favorite),
              note: state.note ?? '',
              revisionResult: state.revisionResult ?? '',
              lastReviewedAt: state.lastReviewedAt
                ? new Date(state.lastReviewedAt).toISOString()
                : null,
            })),
          }
        : {}),
      ...(noteBoards.length
        ? {
            noteBoards: noteBoards.map((board) => ({
              kind: board.kind,
              topicId: board.topicId,
              notes: board.notes ?? [],
            })),
          }
        : {}),
    },
  };
}

export async function destinationCounts(ownerId) {
  const ownerFilter = ownerId ? { ownerId } : {};
  const [skills, modules, questions, studyStates, contentStudyStates, noteBoards] = await Promise.all([
    Skill.countDocuments(),
    Module.countDocuments(),
    Question.countDocuments(),
    StudyState.countDocuments(ownerFilter),
    ContentStudyState.countDocuments(ownerFilter),
    NoteBoard.countDocuments(ownerFilter),
  ]);
  return withOptionalCounts(
    { skills, modules, questions, studyStates },
    contentStudyStates,
    noteBoards,
  );
}

/**
 * Whole-file validation. Collects every problem instead of throwing on the first,
 * so the preview can explain exactly which rows are broken.
 */
export function validateBackup(payload) {
  const errors = [];

  if (!isPlainObject(payload)) {
    return {
      valid: false,
      errors: [{ path: '', message: 'The file must contain one JSON object.' }],
      counts: { skills: 0, modules: 0, questions: 0, studyStates: 0 },
      normalized: null,
    };
  }

  if (payload.format !== BACKUP_FORMAT) {
    errors.push({ path: 'format', message: `Expected "${BACKUP_FORMAT}".` });
  }
  if (payload.schemaVersion !== BACKUP_SCHEMA_VERSION) {
    errors.push({
      path: 'schemaVersion',
      message: `Only schema version ${BACKUP_SCHEMA_VERSION} is supported.`,
    });
  }

  const data = isPlainObject(payload.data) ? payload.data : null;
  if (!data) {
    errors.push({ path: 'data', message: 'Missing the data object.' });
  } else {
    for (const key of ['skills', 'modules', 'questions', 'studyStates']) {
      if (!Array.isArray(data[key])) {
        errors.push({ path: `data.${key}`, message: 'Expected an array.' });
      }
    }
    if (data.contentStudyStates !== undefined && !Array.isArray(data.contentStudyStates)) {
      errors.push({
        path: 'data.contentStudyStates',
        message: 'Expected an array when present.',
      });
    }
    if (data.noteBoards !== undefined && !Array.isArray(data.noteBoards)) {
      errors.push({
        path: 'data.noteBoards',
        message: 'Expected an array when present.',
      });
    }
  }

  // A format/version problem is reported alongside row errors, but missing arrays
  // make the rest of the validation unsafe to attempt.
  if (!data || !Array.isArray(data.skills) || !Array.isArray(data.modules) || !Array.isArray(data.questions) || !Array.isArray(data.studyStates)) {
    return {
      valid: false,
      errors,
      counts: { skills: 0, modules: 0, questions: 0, studyStates: 0 },
      normalized: null,
    };
  }

  const skills = [];
  const modules = [];
  const questions = [];
  const studyStates = [];
  const contentStudyStates = [];
  const noteBoards = [];

  const skillIds = new Set();
  const skillKeys = new Set();

  data.skills.forEach((raw, index) => {
    const path = `data.skills[${index}]`;
    if (!isPlainObject(raw)) {
      errors.push({ path, message: 'Expected an object.' });
      return;
    }
    if (!isObjectId(raw.id)) {
      errors.push({ path: `${path}.id`, message: 'Expected a 24-character hex id.' });
      return;
    }
    if (skillIds.has(raw.id)) {
      errors.push({ path: `${path}.id`, message: 'Duplicate skill id.' });
      return;
    }
    skillIds.add(raw.id);
    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    if (!name) {
      errors.push({ path: `${path}.name`, message: 'Skill name is required.' });
      return;
    }
    if (name.length > 120) {
      errors.push({ path: `${path}.name`, message: 'Skill name must be 120 characters or fewer.' });
      return;
    }
    const description = raw.description === undefined ? '' : raw.description;
    if (typeof description !== 'string' || description.length > 2000) {
      errors.push({ path: `${path}.description`, message: 'Description must be text up to 2000 characters.' });
      return;
    }
    const order = orderValue(raw.order);
    if (order === null) {
      errors.push({ path: `${path}.order`, message: 'Order must be a number.' });
      return;
    }
    const key = normalizeKey(name);
    if (skillKeys.has(key)) {
      errors.push({ path: `${path}.name`, message: `Duplicate skill name "${name}".` });
      return;
    }
    if (raw.published !== undefined && typeof raw.published !== 'boolean') {
      errors.push({ path: `${path}.published`, message: 'published must be true or false.' });
      return;
    }

    skillKeys.add(key);
    skills.push({
      _id: raw.id,
      name,
      description,
      order,
      // Backups made before publishing existed restored as visible content.
      published: raw.published === undefined ? true : raw.published,
      normalizedName: key,
    });
  });

  const moduleIds = new Set();
  const moduleKeys = new Set();

  data.modules.forEach((raw, index) => {
    const path = `data.modules[${index}]`;
    if (!isPlainObject(raw)) {
      errors.push({ path, message: 'Expected an object.' });
      return;
    }
    if (!isObjectId(raw.id)) {
      errors.push({ path: `${path}.id`, message: 'Expected a 24-character hex id.' });
      return;
    }
    if (moduleIds.has(raw.id)) {
      errors.push({ path: `${path}.id`, message: 'Duplicate module id.' });
      return;
    }
    moduleIds.add(raw.id);
    if (!isObjectId(raw.skillId) || !skillIds.has(raw.skillId)) {
      errors.push({ path: `${path}.skillId`, message: 'Broken reference: the skill does not exist in this file.' });
      return;
    }
    const title = typeof raw.title === 'string' ? raw.title.trim() : '';
    if (!title) {
      errors.push({ path: `${path}.title`, message: 'Module title is required.' });
      return;
    }
    if (title.length > 160) {
      errors.push({ path: `${path}.title`, message: 'Module title must be 160 characters or fewer.' });
      return;
    }
    const type = raw.type === undefined ? 'qa' : raw.type;
    if (!MODULE_TYPES.includes(type)) {
      errors.push({ path: `${path}.type`, message: `Type must be one of: ${MODULE_TYPES.join(', ')}.` });
      return;
    }
    const order = orderValue(raw.order);
    if (order === null) {
      errors.push({ path: `${path}.order`, message: 'Order must be a number.' });
      return;
    }
    const key = `${raw.skillId}::${normalizeKey(title)}`;
    if (moduleKeys.has(key)) {
      errors.push({ path: `${path}.title`, message: `Duplicate module title "${title}" in this skill.` });
      return;
    }
    if (raw.published !== undefined && typeof raw.published !== 'boolean') {
      errors.push({ path: `${path}.published`, message: 'published must be true or false.' });
      return;
    }

    moduleKeys.add(key);
    modules.push({
      _id: raw.id,
      skillId: raw.skillId,
      title,
      type,
      order,
      published: raw.published === undefined ? true : raw.published,
      normalizedTitle: normalizeKey(title),
    });
  });

  const questionIds = new Set();

  data.questions.forEach((raw, index) => {
    const path = `data.questions[${index}]`;
    if (!isPlainObject(raw)) {
      errors.push({ path, message: 'Expected an object.' });
      return;
    }
    if (!isObjectId(raw.id)) {
      errors.push({ path: `${path}.id`, message: 'Expected a 24-character hex id.' });
      return;
    }
    if (questionIds.has(raw.id)) {
      errors.push({ path: `${path}.id`, message: 'Duplicate question id.' });
      return;
    }
    questionIds.add(raw.id);
    if (!isObjectId(raw.moduleId) || !moduleIds.has(raw.moduleId)) {
      errors.push({ path: `${path}.moduleId`, message: 'Broken reference: the module does not exist in this file.' });
      return;
    }
    const title = typeof raw.title === 'string' ? raw.title.trim() : '';
    if (!title) {
      errors.push({ path: `${path}.title`, message: 'Question title is required.' });
      return;
    }
    if (title.length > 200) {
      errors.push({ path: `${path}.title`, message: 'Question title must be 200 characters or fewer.' });
      return;
    }
    const rawAnswer = raw.answer === undefined ? '' : raw.answer;
    if (typeof rawAnswer !== 'string') {
      errors.push({ path: `${path}.answer`, message: 'Answer must be text.' });
      return;
    }
    if (rawAnswer.length > ANSWER_MAX_LENGTH * 2) {
      errors.push({ path: `${path}.answer`, message: 'Answer is too large.' });
      return;
    }
    let answer = '';
    try {
      answer = sanitizeAnswerHtml(rawAnswer);
    } catch {
      errors.push({ path: `${path}.answer`, message: 'Answer HTML could not be read.' });
      return;
    }
    if (rawAnswer.trim() && !answer.trim()) {
      errors.push({ path: `${path}.answer`, message: 'Answer contains no readable content after sanitisation.' });
      return;
    }
    if (!Array.isArray(raw.tags)) {
      errors.push({ path: `${path}.tags`, message: 'Tags must be an array.' });
      return;
    }
    if (raw.tags.length > 20) {
      errors.push({ path: `${path}.tags`, message: 'A question can have at most 20 tags.' });
      return;
    }
    const tags = normalizeTags(raw.tags);
    const order = orderValue(raw.order);
    if (order === null) {
      errors.push({ path: `${path}.order`, message: 'Order must be a number.' });
      return;
    }
    if (raw.published !== undefined && typeof raw.published !== 'boolean') {
      errors.push({ path: `${path}.published`, message: 'published must be true or false.' });
      return;
    }

    questions.push({
      _id: raw.id,
      moduleId: raw.moduleId,
      title,
      answer,
      tags,
      order,
      published: raw.published === undefined ? true : raw.published,
      normalizedTitle: normalizeKey(title),
    });
  });

  const stateIds = new Set();

  data.studyStates.forEach((raw, index) => {
    const path = `data.studyStates[${index}]`;
    if (!isPlainObject(raw)) {
      errors.push({ path, message: 'Expected an object.' });
      return;
    }
    if (!isObjectId(raw.questionId)) {
      errors.push({ path: `${path}.questionId`, message: 'Expected a 24-character hex id.' });
      return;
    }
    if (stateIds.has(raw.questionId)) {
      errors.push({ path: `${path}.questionId`, message: 'Duplicate study state for one question.' });
      return;
    }
    stateIds.add(raw.questionId);
    if (!questionIds.has(raw.questionId)) {
      errors.push({ path: `${path}.questionId`, message: 'Broken reference: the question does not exist in this file.' });
      return;
    }
    if (raw.done !== undefined && typeof raw.done !== 'boolean') {
      errors.push({ path: `${path}.done`, message: 'done must be true or false.' });
      return;
    }
    if (raw.favorite !== undefined && typeof raw.favorite !== 'boolean') {
      errors.push({ path: `${path}.favorite`, message: 'favorite must be true or false.' });
      return;
    }
    const note = raw.note === undefined ? '' : raw.note;
    if (typeof note !== 'string' || note.length > MAX_NOTE_LENGTH) {
      errors.push({ path: `${path}.note`, message: 'Note must be text up to 20000 characters.' });
      return;
    }
    const revisionResult = raw.revisionResult === undefined ? '' : raw.revisionResult;
    if (!REVISION_RESULTS.includes(revisionResult)) {
      errors.push({ path: `${path}.revisionResult`, message: 'Unknown revision result.' });
      return;
    }
    let lastReviewedAt = null;
    if (raw.lastReviewedAt !== undefined && raw.lastReviewedAt !== null) {
      const date = new Date(raw.lastReviewedAt);
      if (Number.isNaN(date.getTime())) {
        errors.push({ path: `${path}.lastReviewedAt`, message: 'lastReviewedAt must be a date.' });
        return;
      }
      lastReviewedAt = date;
    }

    studyStates.push({
      questionId: raw.questionId,
      done: raw.done ?? false,
      favorite: raw.favorite ?? false,
      note,
      revisionResult,
      lastReviewedAt,
    });
  });

  if (Array.isArray(data.contentStudyStates)) {
    const contentIds = new Set();

    data.contentStudyStates.forEach((raw, index) => {
      const path = `data.contentStudyStates[${index}]`;
      if (!isPlainObject(raw)) {
        errors.push({ path, message: 'Expected an object.' });
        return;
      }
      if (typeof raw.contentId !== 'string' || !CONTENT_ID_PATTERN.test(raw.contentId)) {
        errors.push({
          path: `${path}.contentId`,
          message: 'Expected a permanent file content id such as "file:my-article".',
        });
        return;
      }
      if (contentIds.has(raw.contentId)) {
        errors.push({ path: `${path}.contentId`, message: 'Duplicate study state for one content id.' });
        return;
      }
      contentIds.add(raw.contentId);
      if (raw.done !== undefined && typeof raw.done !== 'boolean') {
        errors.push({ path: `${path}.done`, message: 'done must be true or false.' });
        return;
      }
      if (raw.favorite !== undefined && typeof raw.favorite !== 'boolean') {
        errors.push({ path: `${path}.favorite`, message: 'favorite must be true or false.' });
        return;
      }
      const note = raw.note === undefined ? '' : raw.note;
      if (typeof note !== 'string' || note.length > MAX_NOTE_LENGTH) {
        errors.push({ path: `${path}.note`, message: 'Note must be text up to 20000 characters.' });
        return;
      }
      const revisionResult = raw.revisionResult === undefined ? '' : raw.revisionResult;
      if (!REVISION_RESULTS.includes(revisionResult)) {
        errors.push({ path: `${path}.revisionResult`, message: 'Unknown revision result.' });
        return;
      }
      let lastReviewedAt = null;
      if (raw.lastReviewedAt !== undefined && raw.lastReviewedAt !== null) {
        const date = new Date(raw.lastReviewedAt);
        if (Number.isNaN(date.getTime())) {
          errors.push({ path: `${path}.lastReviewedAt`, message: 'lastReviewedAt must be a date.' });
          return;
        }
        lastReviewedAt = date;
      }

      contentStudyStates.push({
        contentId: raw.contentId,
        done: raw.done ?? false,
        favorite: raw.favorite ?? false,
        note,
        revisionResult,
        lastReviewedAt,
      });
    });
  }

  if (Array.isArray(data.noteBoards)) {
    const boardKeys = new Set();

    data.noteBoards.forEach((raw, index) => {
      const path = `data.noteBoards[${index}]`;
      if (!isPlainObject(raw)) {
        errors.push({ path, message: 'Expected an object.' });
        return;
      }
      let board;
      try {
        board = normalizeNoteBoard(raw);
      } catch (error) {
        const [field, message] = Object.entries(error.details?.fields ?? {})[0] ?? ['', error.message];
        errors.push({ path: field ? `${path}.${field}` : path, message });
        return;
      }
      const key = `${board.kind}::${board.topicId}`;
      if (boardKeys.has(key)) {
        errors.push({
          path,
          message: 'Duplicate note board for this kind and topic.',
        });
        return;
      }
      boardKeys.add(key);
      noteBoards.push(board);
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    counts: withOptionalCounts(
      {
        skills: skills.length,
        modules: modules.length,
        questions: questions.length,
        studyStates: studyStates.length,
      },
      contentStudyStates.length,
      noteBoards.length,
    ),
    normalized:
      errors.length === 0
        ? {
            skills,
            modules,
            questions,
            studyStates,
            ...(contentStudyStates.length ? { contentStudyStates } : {}),
            ...(noteBoards.length ? { noteBoards } : {}),
          }
        : null,
  };
}

async function snapshotCollections(ownerId) {
  const [skills, modules, questions, studyStates, contentStudyStates, noteBoards] = await Promise.all([
    Skill.collection.find({}).toArray(),
    Module.collection.find({}).toArray(),
    Question.collection.find({}).toArray(),
    StudyState.collection.find({ ownerId }).toArray(),
    ContentStudyState.collection.find({ ownerId }).toArray(),
    NoteBoard.collection.find({ ownerId }).toArray(),
  ]);
  return { skills, modules, questions, studyStates, contentStudyStates, noteBoards };
}

async function clearContent(ownerId) {
  // Only the restoring owner's private state is replaced; learner accounts keep
  // their own study progress and note boards untouched.
  await NoteBoard.deleteMany({ ownerId });
  await ContentStudyState.deleteMany({ ownerId });
  await StudyState.deleteMany({ ownerId });
  await Question.deleteMany({});
  await Module.deleteMany({});
  await Skill.deleteMany({});
}

async function rawInsert(snapshot) {
  if (snapshot.skills.length) await Skill.collection.insertMany(snapshot.skills);
  if (snapshot.modules.length) await Module.collection.insertMany(snapshot.modules);
  if (snapshot.questions.length) await Question.collection.insertMany(snapshot.questions);
  if (snapshot.studyStates.length) {
    await StudyState.collection.insertMany(snapshot.studyStates);
  }
  if (snapshot.contentStudyStates?.length) {
    await ContentStudyState.collection.insertMany(snapshot.contentStudyStates);
  }
  if (snapshot.noteBoards?.length) {
    await NoteBoard.collection.insertMany(snapshot.noteBoards);
  }
}

/**
 * Replaces all content plus the restoring owner's study state and note boards.
 * The caller writes a safety snapshot first. If an insert fails, the previous
 * content and owner collections are restored best-effort.
 */
export async function restoreBackup(ownerId, normalized) {
  const previous = await snapshotCollections(ownerId);

  await clearContent(ownerId);

  try {
    if (normalized.skills.length) await Skill.insertMany(normalized.skills, { ordered: true });
    if (normalized.modules.length) await Module.insertMany(normalized.modules, { ordered: true });
    if (normalized.questions.length) {
      await Question.insertMany(normalized.questions, { ordered: true });
    }
    if (normalized.studyStates.length) {
      await StudyState.insertMany(
        normalized.studyStates.map((state) => ({ ...state, ownerId })),
        { ordered: true },
      );
    }
    const contentStates = normalized.contentStudyStates ?? [];
    if (contentStates.length) {
      await ContentStudyState.insertMany(
        contentStates.map((state) => ({ ...state, ownerId })),
        { ordered: true },
      );
    }
    const noteBoards = normalized.noteBoards ?? [];
    if (noteBoards.length) {
      await NoteBoard.insertMany(
        noteBoards.map((board) => ({ ...board, ownerId })),
        { ordered: true },
      );
    }
  } catch (error) {
    await clearContent(ownerId);
    await rawInsert(previous);
    throw error;
  }

  return withOptionalCounts(
    {
      skills: normalized.skills.length,
      modules: normalized.modules.length,
      questions: normalized.questions.length,
      studyStates: normalized.studyStates.length,
    },
    (normalized.contentStudyStates ?? []).length,
    (normalized.noteBoards ?? []).length,
  );
}
