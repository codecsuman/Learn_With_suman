import { api } from './client.js';

const unwrap = (response) => response.data.data;

export const getAdminStats = (signal) => api.get('/admin/stats', { signal }).then(unwrap);
export const getSystemStatus = (signal) => api.get('/admin/system', { signal }).then(unwrap);
export const listGuestProgress = (signal) => api.get('/admin/guests', { signal }).then(unwrap);
export const resetGuestProgress = (guestId) =>
  api.delete(`/admin/guests/${encodeURIComponent(guestId)}/progress`).then(unwrap);

// Registered learners: what each account stored on the server.
export const listRegisteredUsers = (signal) =>
  api.get('/admin/users', { signal }).then(unwrap);
export const getRegisteredUserStudy = (userId, signal) =>
  api.get(`/admin/users/${encodeURIComponent(userId)}/study`, { signal }).then(unwrap);

export const createSkill = (payload) => api.post('/skills', payload).then(unwrap);
export const updateSkill = (id, payload) => api.patch(`/skills/${id}`, payload).then(unwrap);
export const setSkillPublished = (id, published) => updateSkill(id, { published });
// Project delete needs typed DELETE confirmation; the server rejects without it.
export const deleteSkill = (id, confirm = 'DELETE') =>
  api.delete(`/skills/${id}`, { params: { confirm } });
export const reorderSkills = (orderedIds) =>
  api.patch('/skills/reorder', { orderedIds }).then(unwrap);

export const createModule = (payload) => api.post('/modules', payload).then(unwrap);
export const updateModule = (id, payload) => api.patch(`/modules/${id}`, payload).then(unwrap);
export const setModulePublished = (id, published) => updateModule(id, { published });
export const deleteModule = (id) => api.delete(`/modules/${id}`);
export const reorderModules = (skillId, orderedIds) =>
  api.patch('/modules/reorder', { skillId, orderedIds }).then(unwrap);

export const createQuestion = (payload) => api.post('/questions', payload).then(unwrap);
export const updateQuestion = (id, payload) => api.patch(`/questions/${id}`, payload).then(unwrap);
export const setQuestionPublished = (id, published) => updateQuestion(id, { published });
export const deleteQuestion = (id) => api.delete(`/questions/${id}`);
export const reorderQuestions = (moduleId, orderedIds) =>
  api.patch('/questions/reorder', { moduleId, orderedIds }).then(unwrap);

export const exportBackup = () =>
  api.get('/backup/export', { responseType: 'blob', timeout: 60000 }).then((response) => ({
    blob: response.data,
    filename: /filename="([^"]+)"/.exec(response.headers['content-disposition'] ?? '')?.[1] ?? null,
  }));
export const validateBackup = (backup) =>
  api.post('/backup/validate', { backup }, { timeout: 60000 }).then(unwrap);
export const restoreBackup = (backup, confirm) =>
  api.post('/backup/restore', { backup, confirm }, { timeout: 120000 }).then(unwrap);

export const previewImport = (payload) =>
  api.post('/import/preview', payload, { timeout: 60000 }).then(unwrap);
export const commitImport = (payload) =>
  api.post('/import/commit', payload, { timeout: 120000 }).then(unwrap);
