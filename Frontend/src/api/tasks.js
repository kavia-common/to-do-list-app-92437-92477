import { api } from './client';

/**
 * Tasks API client mapping to backend CRUD endpoints.
 */

// PUBLIC_INTERFACE
export async function listTasks() {
  /** List tasks of the authenticated user. */
  const { data } = await api.get('/api/tasks');
  return data;
}

// PUBLIC_INTERFACE
export async function createTask(payload) {
  /** Create a new task with title, description, dueDate (ISO string). */
  const { data } = await api.post('/api/tasks', payload);
  return data;
}

// PUBLIC_INTERFACE
export async function getTask(id) {
  /** Get a specific task by id. */
  const { data } = await api.get(`/api/tasks/${id}`);
  return data;
}

// PUBLIC_INTERFACE
export async function updateTask(id, payload) {
  /** Update a task by id (replace fields). */
  const { data } = await api.put(`/api/tasks/${id}`, payload);
  return data;
}

// PUBLIC_INTERFACE
export async function patchTask(id, payload) {
  /** Partially update a task by id. */
  const { data } = await api.patch(`/api/tasks/${id}`, payload);
  return data;
}

// PUBLIC_INTERFACE
export async function deleteTask(id) {
  /** Delete a task by id. */
  const { data } = await api.delete(`/api/tasks/${id}`);
  return data;
}
