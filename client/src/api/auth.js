import { api } from './client.js';

const unwrap = (response) => response.data.data;

export const loginRequest = (credentials) => api.post('/auth/login', credentials).then(unwrap);

export const getMe = (signal) => api.get('/auth/me', { signal }).then(unwrap);

export const logoutRequest = () => api.post('/auth/logout');
