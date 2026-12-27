import { api } from './client.js';
import { validatePreferences } from '../../../shared/preferences.js';
const data = response => response.data.data;
function preferenceData(response) {
  const value = data(response);
  if (!value || !Number.isSafeInteger(value.revision) || value.revision < 0) throw new Error('The server returned invalid account preferences.');
  return { ...value, preferences: validatePreferences(value.preferences) };
}
export const getProfile = signal => api.get('/account/profile', { signal }).then(data);
export const saveProfile = value => api.patch('/account/profile', value).then(data);
export const getPreferences = signal => api.get('/account/preferences', { signal }).then(preferenceData);
export const savePreferences = (preferences, revision, signal) => api.patch('/account/preferences', { preferences, revision }, { signal }).then(preferenceData);
export const getAccountStats = signal => api.get('/account/stats', { signal }).then(data);
export const changePassword = value => api.patch('/account/password', value).then(data);
export const revokeSessions = currentPassword => api.post('/account/sessions/revoke', { currentPassword }).then(data);
export const uploadAvatar = file => api.put('/account/avatar', file, { headers: { 'Content-Type': file.type } }).then(data);
export const removeAvatar = () => api.delete('/account/avatar');
export const getAvatar = signal => api.get('/account/avatar', { responseType: 'blob', signal }).then(response => response.data);
export const exportAccount = signal => api.get('/account/export', { signal }).then(data);
