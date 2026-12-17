import { api } from './client.js';
export const listContent = signal => api.get('/content', { signal }).then(r => r.data.data);
export const readContent = (id, signal) => api.get(`/content/${encodeURIComponent(id)}`, { signal }).then(r => r.data.data);
export const contentReport = signal => api.get('/content/report', { signal }).then(r => r.data.data);
export const listOwnerContent = signal => api.get('/content/owner', { signal }).then(r => r.data.data);
export const readOwnerContent = (id, signal) => api.get(`/content/owner/${encodeURIComponent(id)}`, { signal }).then(r => r.data.data);
