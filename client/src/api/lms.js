import { api } from './client.js';

const unwrap = (response) => response.data.data;

export const getHealth = (signal) => api.get('/health', { signal }).then(unwrap);

export const listSkills = (signal) => api.get('/skills', { signal }).then(unwrap);

export const getSkill = (skillId, signal) => api.get(`/skills/${skillId}`, { signal }).then(unwrap);

export const listModules = ({ skillId } = {}, signal) =>
  api.get('/modules', { params: skillId ? { skillId } : {}, signal }).then(unwrap);

export const getModule = (moduleId, signal) => api.get(`/modules/${moduleId}`, { signal }).then(unwrap);

export const getModuleContent = (moduleId, signal) =>
  api.get(`/modules/${moduleId}/content`, { signal }).then(unwrap);

export const listQuestions = ({ moduleId } = {}, signal) =>
  api.get('/questions', { params: moduleId ? { moduleId } : {}, signal }).then(unwrap);

export const getQuestion = (questionId, signal) =>
  api.get(`/questions/${questionId}`, { signal }).then(unwrap);

export const searchLibrary = ({ q, skillId, moduleId, limit, offset } = {}, signal) =>
  api
    .get('/search', {
      params: {
        q,
        ...(skillId ? { skillId } : {}),
        ...(moduleId ? { moduleId } : {}),
        ...(limit ? { limit } : {}),
        ...(offset ? { offset } : {}),
      },
      signal,
    })
    .then(unwrap);

export const listPrompts = ({ q, tag } = {}, signal) =>
  api
    .get('/prompts', {
      params: {
        ...(q ? { q } : {}),
        ...(tag ? { tag } : {}),
      },
      signal,
    })
    .then(unwrap);

/**
 * File-based articles use permanent `file:<id>` identities and their own study
 * endpoints. MongoDB questions keep the original `/study/:questionId` contract.
 */
const studyBase = (id) =>
  String(id ?? '').startsWith('file:')
    ? `/study/content/${encodeURIComponent(id)}`
    : `/study/${id}`;

export const getStudyState = (questionId, signal) =>
  api.get(studyBase(questionId), { signal }).then(unwrap);

export const ensureGuestSession = (signal) =>
  api.post('/study/guest/session', {}, { signal }).then(unwrap);

export const getProgress = (signal) => api.get('/study/progress', { signal }).then(unwrap);

export const setProgress = (questionId, done) =>
  api.put(`${studyBase(questionId)}/progress`, { done }).then(unwrap);

export const setProgressBulk = (ids, done) =>
  api.put('/study/progress/bulk', { ids, done }).then(unwrap);

export const setFavorite = (questionId, favorite) =>
  api.put(`${studyBase(questionId)}/favorite`, { favorite }).then(unwrap);

export const setNote = (questionId, note) =>
  api.put(`${studyBase(questionId)}/note`, { note }).then(unwrap);

export const listFavorites = ({ q } = {}, signal) =>
  api
    .get('/study/favorites', {
      params: q ? { q } : {},
      signal,
    })
    .then(unwrap);

export const setRevisionResult = (questionId, revisionResult) =>
  api.put(`${studyBase(questionId)}/revision`, { revisionResult }).then(unwrap);

/**
 * Sticky / side note boards for registered accounts. Anonymous visitors never
 * call these — their boards live in sessionStorage (see utilities/noteBoard.js).
 */
export const getNoteBoard = (kind, topicId, signal) =>
  api.get(`/study/boards/${kind}/${encodeURIComponent(topicId)}`, { signal }).then(unwrap);

export const saveNoteBoard = (kind, topicId, notes) =>
  api.put(`/study/boards/${kind}/${encodeURIComponent(topicId)}`, { notes }).then(unwrap);

export const getRevisionCards = ({ skillId, moduleId, scope = 'review' } = {}, signal) =>
  api
    .get('/study/revision', {
      params: {
        ...(skillId ? { skillId } : {}),
        ...(moduleId ? { moduleId } : {}),
        ...(scope ? { scope } : {}),
      },
      signal,
    })
    .then(unwrap);
