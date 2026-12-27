import { idOf, iso } from '../utils/normalize.js';

/** Owner identity. Never includes passwordHash. */
export function serializeOwner(doc) {
  return {
    id: idOf(doc._id),
    username: doc.username,
    displayName: doc.displayName ?? '',
    lastLoginAt: iso(doc.lastLoginAt),
  };
}

/** Registered learner identity. Same field contract as the owner identity. */
export function serializeUser(doc) {
  if (!doc) return null;
  return {
    id: idOf(doc._id),
    username: doc.username,
    displayName: doc.displayName ?? '',
    lastLoginAt: iso(doc.lastLoginAt),
  };
}

/**
 * One identity shape for either account kind, returned as `data.account` by
 * /auth/login, /auth/register and /auth/me. The owner payload stays alongside
 * for the original `data.owner` contract.
 */
export function serializeAccount(kind, doc) {
  return { kind, ...(kind === 'owner' ? serializeOwner(doc) : serializeUser(doc)), hasAvatar: doc.avatarPresent ?? false, avatarVersion: doc.avatarVersion ?? 0 };
}

/** Legacy documents saved before the `published` field exist are treated as published. */
export const isPublishedDoc = (doc) => doc?.published !== false;

/** Public shape of a skill. Counts are passed in from one aggregation per request. */
export function serializeSkill(doc, counts = {}) {
  return {
    id: idOf(doc._id),
    name: doc.name,
    description: doc.description ?? '',
    order: doc.order ?? 0,
    published: isPublishedDoc(doc),
    moduleCount: counts.moduleCount ?? 0,
    questionCount: counts.questionCount ?? 0,
    createdAt: iso(doc.createdAt),
    updatedAt: iso(doc.updatedAt),
  };
}

export function serializeModule(doc, counts = {}, skill = null) {
  return {
    id: idOf(doc._id),
    skillId: idOf(doc.skillId),
    skillName: skill?.name ?? counts.skillName ?? null,
    title: doc.title,
    type: doc.type ?? 'qa',
    order: doc.order ?? 0,
    published: isPublishedDoc(doc),
    questionCount: counts.questionCount ?? 0,
    createdAt: iso(doc.createdAt),
    updatedAt: iso(doc.updatedAt),
  };
}

/** List item: never carries the answer, so module pages stay small. */
export function serializeQuestionSummary(doc, module = null, skill = null) {
  return {
    id: idOf(doc._id),
    moduleId: idOf(doc.moduleId),
    moduleTitle: module?.title ?? null,
    skillId: module ? idOf(module.skillId) : null,
    skillName: skill?.name ?? null,
    title: doc.title,
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    order: doc.order ?? 0,
    published: isPublishedDoc(doc),
    updatedAt: iso(doc.updatedAt),
  };
}

export function serializeQuestion(doc) {
  return {
    id: idOf(doc._id),
    title: doc.title,
    answer: doc.answer ?? '',
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    order: doc.order ?? 0,
    published: isPublishedDoc(doc),
    createdAt: iso(doc.createdAt),
    updatedAt: iso(doc.updatedAt),
  };
}

export function serializeStudyState(doc) {
  if (!doc) return null;
  return {
    questionId: idOf(doc.questionId),
    done: Boolean(doc.done),
    favorite: Boolean(doc.favorite),
    note: doc.note ?? '',
    revisionResult: doc.revisionResult ?? '',
    lastReviewedAt: iso(doc.lastReviewedAt),
    updatedAt: iso(doc.updatedAt),
  };
}

/** Private study state for a permanent file article id (`file:...`). */
export function serializeContentStudyState(doc) {
  if (!doc) return null;
  return {
    contentId: doc.contentId,
    done: Boolean(doc.done),
    favorite: Boolean(doc.favorite),
    note: doc.note ?? '',
    revisionResult: doc.revisionResult ?? '',
    lastReviewedAt: iso(doc.lastReviewedAt),
    updatedAt: iso(doc.updatedAt),
  };
}
