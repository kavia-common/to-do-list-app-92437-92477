import { api, setToken } from './client';

/**
 * Auth API methods calling the backend endpoints per OpenAPI spec.
 * Includes register, login, me, password reset request, and reset.
 */

// PUBLIC_INTERFACE
export async function register({ email, password, name }) {
  /** Register a new user, returns created user and token if provided. */
  const { data } = await api.post('/api/auth/register', { email, password, name });
  if (data?.token) setToken(data.token);
  return data;
}

// PUBLIC_INTERFACE
export async function login({ email, password }) {
  /** Login user with email and password, stores JWT token and returns user info if provided. */
  const { data } = await api.post('/api/auth/login', { email, password });
  if (data?.token) setToken(data.token);
  return data;
}

// PUBLIC_INTERFACE
export async function getMe() {
  /** Get the authenticated user profile based on current token. */
  const { data } = await api.get('/api/auth/me');
  return data;
}

// PUBLIC_INTERFACE
export async function requestPasswordReset(email) {
  /** Request a password reset email to be sent. */
  const { data } = await api.post('/api/auth/request-password-reset', { email });
  return data;
}

// PUBLIC_INTERFACE
export async function resetPassword({ token, password }) {
  /** Reset password using a provided reset token and new password. */
  const { data } = await api.post('/api/auth/reset-password', { token, password });
  return data;
}
