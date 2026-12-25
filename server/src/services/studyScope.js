import { StudyState } from '../models/StudyState.js';
import { ContentStudyState } from '../models/ContentStudyState.js';
import { GuestStudyState } from '../models/GuestStudyState.js';
import { GuestContentStudyState } from '../models/GuestContentStudyState.js';

/**
 * Maps a resolved learner (owner or guest) to the matching checkbox collections.
 * Only progress endpoints use this helper; owner-only study fields keep writing
 * to StudyState / ContentStudyState directly.
 */
export function studyScope(req) {
  if (req.learner?.kind === 'guest') {
    const guestId = req.learner.id;
    return {
      kind: 'guest',
      questionModel: GuestStudyState,
      contentModel: GuestContentStudyState,
      query: (extra = {}) => ({ guestId, ...extra }),
      insert: (extra = {}) => ({ guestId, ...extra }),
    };
  }

  if (!req.owner) {
    throw new Error('studyScope requires a resolved owner or guest learner.');
  }

  const ownerId = req.owner._id;
  return {
    kind: 'owner',
    questionModel: StudyState,
    contentModel: ContentStudyState,
    query: (extra = {}) => ({ ownerId, ...extra }),
    insert: (extra = {}) => ({ ownerId, ...extra }),
  };
}
