import axios from 'axios';

/**
 * Axios API client configured for the Backend service.
 * - Reads base URL from REACT_APP_API_BASE_URL
 * - Attaches Authorization Bearer tokens when present
 * - Handles 401 Unauthorized by clearing session and redirecting to login
 */

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000';

// Simple event listeners for auth state changes without external libs
const listeners = new Set();
export function subscribeAuth(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function notifyAuth(event, payload) {
  listeners.forEach((fn) => fn(event, payload));
}

// Token management helpers
export function getToken() {
  try {
    return localStorage.getItem('auth_token') || null;
  } catch {
    return null;
  }
}
export function setToken(token) {
  try {
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
    notifyAuth('token_changed', token);
  } catch {
    // ignore storage errors (private mode)
  }
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  },
  withCredentials: false
});

// Request interceptor to attach auth token
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to catch 401s
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      // Clear token and redirect to login
      setToken(null);
      notifyAuth('unauthorized', null);
      // Redirect only if in browser context
      if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.location.replace('/login');
      }
    }
    return Promise.reject(error);
  }
);
