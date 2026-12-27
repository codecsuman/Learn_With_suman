import mongoose from 'mongoose';
import { StudyState } from '../models/StudyState.js';
import { GuestStudyState } from '../models/GuestStudyState.js';
import { NoteBoard } from '../models/NoteBoard.js';
import { HttpError } from '../utils/httpError.js';

/**
 * Delete safety for owner-created (database) content.
 *
 * Before a project, module or question can be deleted the owner must:
 *   1. Unpublish it (published content cannot be deleted directly).
 *   2. Make sure no learner has notes or study marks attached to it.
 *      The owner's own private study rows never block a delete; they are
 *      simply removed with the content.
 *
 * "Learner activity" means:
 *   - StudyState notes (non-empty `note`) for any account other than the owner
 *   - StudyState marks: done, favorite, revisionResult or lastReviewedAt
 *   - GuestStudyState `done` checklist marks
 *   - NoteBoard boards with at least one sticky/side note, for any topic that
 *     belongs to the content (`<questionId>`, `module:<moduleId>`,
 *     `skill:<skillId>`)
 */

export const DELETE_CONFIRMATION = 'DELETE';

export function requireDeleteConfirmation(value) {
  const typed = typeof value === 'string' ? value.trim() : '';
  if (typed !== DELETE_CONFIRMATION) {
    throw new HttpError(
      400,
      'CONFIRM_REQUIRED',
      'Type DELETE to confirm deleting this project.',
      { fields: { confirm: `Type ${DELETE_CONFIRMATION} to confirm.` } },
    );
  }
}

export function unpublishFirstError(label = 'content') {
  return new HttpError(
    409,
    'UNPUBLISH_FIRST',
    `Unpublish this ${label} before deleting it.`,
    { reason: 'PUBLISHED' },
  );
}

export function hasLearnerActivityError(activity) {
  const parts = [];
  if (activity.notes > 0) parts.push(`${activity.notes} learner note${activity.notes === 1 ? '' : 's'}`);
  if (activity.marks > 0) parts.push(`${activity.marks} learner mark${activity.marks === 1 ? '' : 's'}`);
  return new HttpError(
    409,
    'HAS_USER_ACTIVITY',
    `Cannot delete: ${parts.join(' and ')} exist on this content. Unpublish it instead to keep learner data safe.`,
    { ...activity },
  );
}

const objectIds = (ids = []) =>
  ids
    .map((id) => (id instanceof mongoose.Types.ObjectId ? id : new mongoose.Types.ObjectId(String(id))));

function topicIdsFor({ skillIds = [], moduleIds = [], questionIds = [] }) {
  const topics = [];
  for (const id of questionIds) topics.push(String(id));
  for (const id of moduleIds) topics.push(`module:${id}`);
  for (const id of skillIds) topics.push(`skill:${id}`);
  return topics;
}

/** Count learner notes/marks for a set of skills, modules and questions. */
export async function countLearnerActivity({
  skillIds = [],
  moduleIds = [],
  questionIds = [],
  ownerId = null,
} = {}) {
  const questionOids = objectIds(questionIds);
  const ownerFilter = ownerId ? { ownerId: { $ne: ownerId } } : {};
  const topicIds = topicIdsFor({ skillIds, moduleIds, questionIds });

  const studyQuestionFilter = questionOids.length
    ? { ...ownerFilter, questionId: { $in: questionOids } }
    : null;

  const [studyNotes, studyMarks, guestMarks, noteBoards] = await Promise.all([
    studyQuestionFilter
      ? StudyState.countDocuments({ ...studyQuestionFilter, note: { $ne: '' } })
      : Promise.resolve(0),
    studyQuestionFilter
      ? StudyState.countDocuments({
          ...studyQuestionFilter,
          $or: [
            { done: true },
            { favorite: true },
            { revisionResult: { $ne: '' } },
            { lastReviewedAt: { $ne: null } },
          ],
        })
      : Promise.resolve(0),
    questionOids.length
      ? GuestStudyState.countDocuments({ questionId: { $in: questionOids }, done: true })
      : Promise.resolve(0),
    topicIds.length
      ? NoteBoard.countDocuments({
          ...ownerFilter,
          topicId: { $in: topicIds },
          'notes.0': { $exists: true },
        })
      : Promise.resolve(0),
  ]);

  const notes = studyNotes + noteBoards;
  const marks = studyMarks + guestMarks;
  return {
    notes,
    marks,
    total: notes + marks,
    studyNotes,
    noteBoards,
    studyMarks,
    guestMarks,
  };
}

export async function assertNoLearnerActivity(scope, ownerId) {
  const activity = await countLearnerActivity({ ...scope, ownerId });
  if (activity.total > 0) throw hasLearnerActivityError(activity);
  return activity;
}

/** Remove private study rows / note boards attached to deleted questions/topics. */
export async function purgePrivateState({ skillIds = [], moduleIds = [], questionIds = [] }) {
  const questionOids = objectIds(questionIds);
  const topicIds = topicIdsFor({ skillIds, moduleIds, questionIds });
  const jobs = [];
  if (questionOids.length > 0) {
    jobs.push(StudyState.deleteMany({ questionId: { $in: questionOids } }));
    jobs.push(GuestStudyState.deleteMany({ questionId: { $in: questionOids } }));
  }
  if (topicIds.length > 0) {
    jobs.push(NoteBoard.deleteMany({ topicId: { $in: topicIds } }));
  }
  await Promise.all(jobs);
}
