import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tripdiary_token') || sessionStorage.getItem('tripdiary_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;
      if (!['/login', '/register', '/forgot-password'].some((p) => currentPath.startsWith(p))) {
        localStorage.removeItem('tripdiary_token');
        sessionStorage.removeItem('tripdiary_token');
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (token, data) => api.put(`/auth/reset-password/${token}`, data),
  toggleWishlist: (destinationId) => api.post(`/auth/wishlist/${destinationId}`),
};

export const destinationAPI = {
  getAll: (params) => api.get('/destinations', { params }),
  getById: (id) => api.get(`/destinations/${id}`),
};

export const tripAPI = {
  getAll: (params) => api.get('/trips', { params }),
  getById: (id) => api.get(`/trips/${id}`),
  create: (data) => api.post('/trips', data),
  update: (id, data) => api.put(`/trips/${id}`, data),
  delete: (id) => api.delete(`/trips/${id}`),
  duplicate: (id) => api.post(`/trips/${id}/duplicate`),
  addExpense: (id, data) => api.post(`/trips/${id}/expenses`, data),
  deleteExpense: (id, expenseId) => api.delete(`/trips/${id}/expenses/${expenseId}`),
  // Itinerary endpoints
  addDay: (tripId, data) => api.post(`/trips/${tripId}/itinerary/days`, data),
  updateDay: (tripId, dayId, data) => api.put(`/trips/${tripId}/itinerary/days/${dayId}`, data),
  deleteDay: (tripId, dayId) => api.delete(`/trips/${tripId}/itinerary/days/${dayId}`),
  addActivity: (tripId, dayId, data) =>
    api.post(`/trips/${tripId}/itinerary/days/${dayId}/activities`, data),
  updateActivity: (tripId, dayId, activityId, data) =>
    api.put(`/trips/${tripId}/itinerary/days/${dayId}/activities/${activityId}`, data),
  deleteActivity: (tripId, dayId, activityId) =>
    api.delete(`/trips/${tripId}/itinerary/days/${dayId}/activities/${activityId}`),
  reorderActivity: (tripId, dayId, activityId, direction) =>
    api.patch(`/trips/${tripId}/itinerary/days/${dayId}/activities/${activityId}/reorder`, {
      direction,
    }),
};

export const diaryAPI = {
  getAll: () => api.get('/diary'),
  create: (data) => api.post('/diary', data),
  update: (id, data) => api.put(`/diary/${id}`, data),
  delete: (id) => api.delete(`/diary/${id}`),
};

export const miscAPI = {
  subscribeNewsletter: (email) => api.post('/newsletter', { email }),
  submitContact: (data) => api.post('/contact', data),
};

export const adminAPI = {
  getOverview: () => api.get('/admin/overview'),
  createDestination: (data) => api.post('/admin/destinations', data),
  deleteDestination: (id) => api.delete(`/admin/destinations/${id}`),
};

export default api;
