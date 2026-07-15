import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Attach JWT automatically
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('jp_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// Redirect to login on 401
api.interceptors.response.use(
  res => res,
  err => {
    if (err?.response?.status === 401) {
      localStorage.removeItem('jp_token');
      localStorage.removeItem('jp_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Session helpers ──
export const saveSession = (token, user) => {
  localStorage.setItem('jp_token', token);
  localStorage.setItem('jp_user', JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem('jp_token');
  localStorage.removeItem('jp_user');
};

export const getUser = () => {
  try { return JSON.parse(localStorage.getItem('jp_user')); } catch { return null; }
};

export const isLoggedIn = () => !!localStorage.getItem('jp_token');

// ── API methods ──
export const authAPI = {
  register: d  => api.post('/auth/register', d).then(r => r.data),
  login:    d  => api.post('/auth/login',    d).then(r => r.data),
  me:       () => api.get('/auth/me').then(r => r.data),
};

export const jobsAPI = {
  getAll:  (params) => api.get('/jobs', { params }).then(r => r.data),
  getOne:  (id)     => api.get(`/jobs/${id}`).then(r => r.data),
  create:  (d)      => api.post('/jobs', d).then(r => r.data),
  update:  (id, d)  => api.put(`/jobs/${id}`, d).then(r => r.data),
  remove:  (id)     => api.delete(`/jobs/${id}`).then(r => r.data),
};

export const appsAPI = {
  apply:       (jobId)     => api.post('/applications', { jobId }).then(r => r.data),
  my:          ()          => api.get('/applications/my').then(r => r.data),
  forJob:      (jobId)     => api.get(`/applications/job/${jobId}`).then(r => r.data),
  updateStatus:(id, status)=> api.patch(`/applications/${id}/status`, { status }).then(r => r.data),
  stats:       ()          => api.get('/applications/stats').then(r => r.data),
};

export const usersAPI = {
  profile:       ()  => api.get('/users/profile').then(r => r.data),
  updateProfile: (d) => api.put('/users/profile', d, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data),
  all: () => api.get('/users').then(r => r.data),
};

export default api;
