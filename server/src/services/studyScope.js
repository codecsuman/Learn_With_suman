import { StudyState } from '../models/StudyState.js';
import { ContentStudyState } from '../models/ContentStudyState.js';
import { GuestStudyState } from '../models/GuestStudyState.js';
import { GuestContentStudyState } from '../models/GuestContentStudyState.js';

/**
 * Maps a resolved learner (owner account, registered learner or guest) to the
 * matching checkbox collections. Account sessions share StudyState /
 * ContentStudyState with `ownerId` holding the account's _id, so the owner can
 * review every learner's progress from the admin panel. Only progress
 * endpoints use this helper; account study fields (favourite, note, revision)
 * keep writing to StudyState / ContentStudyState directly.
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

  if (!req.account) {
    throw new Error('studyScope requires a resolved account or guest learner.');
  }

  const ownerId = req.account.id;
  return {
    kind: req.account.kind,
    ownerId,
    questionModel: StudyState,
    contentModel: ContentStudyState,
    query: (extra = {}) => ({ ownerId, ...extra }),
    insert: (extra = {}) => ({ ownerId, ...extra }),
  };
}
