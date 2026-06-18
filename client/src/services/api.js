import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle auth errors globally — skip redirect on auth routes to prevent loops
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const isAuthRoute = ['/auth/login', '/auth/register'].some((r) =>
      err.config?.url?.includes(r)
    );
    if (err.response?.status === 401 && !isAuthRoute) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/password', data),
};

// ─── Posts ───────────────────────────────────────────────────
export const postsAPI = {
  getAll: (params) => api.get('/posts', { params }),
  getOne: (id) => api.get(`/posts/${id}`),
  create: (data) => api.post('/posts', data),
  update: (id, data) => api.put(`/posts/${id}`, data),
  delete: (id) => api.delete(`/posts/${id}`),
  like: (id) => api.put(`/posts/${id}/like`),
  getTags: () => api.get('/posts/tags'),
  getMyPosts: () => api.get('/posts/my-posts'),
};

// ─── Comments ────────────────────────────────────────────────
export const commentsAPI = {
  getAll: (postId) => api.get(`/comments/${postId}`),
  add: (postId, data) => api.post(`/comments/${postId}`, data),
  delete: (commentId) => api.delete(`/comments/${commentId}`),
};

export default api;
