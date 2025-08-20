import React, { useEffect, useMemo, useState } from 'react';
import { createTask, deleteTask, listTasks, patchTask, updateTask } from '../api/tasks';
import TaskItem from '../components/TaskItem';
import toast from 'react-hot-toast';

// PUBLIC_INTERFACE
export default function Tasks() {
  /** Tasks page: list, create, edit, delete, toggle completion. */
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ id: null, title: '', description: '', dueDate: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const isEditing = useMemo(() => !!form.id, [form.id]);

  async function load() {
    setLoading(true);
    try {
      const data = await listTasks();
      setTasks(Array.isArray(data) ? data : data?.tasks || []);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to load tasks.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function validate() {
    const e = {};
    if (!String(form.title || '').trim()) e.title = 'Title is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function resetForm() {
    setForm({ id: null, title: '', description: '', dueDate: '' });
    setErrors({});
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (isEditing) {
        const saved = await updateTask(form.id, {
          title: form.title,
          description: form.description || undefined,
          dueDate: form.dueDate || undefined,
          completed: undefined
        });
        toast.success('Task updated');
        setTasks((prev) => prev.map((t) => (t.id === form.id ? saved : t)));
      } else {
        const created = await createTask({
          title: form.title,
          description: form.description || undefined,
          dueDate: form.dueDate || undefined
        });
        toast.success('Task created');
        setTasks((prev) => [created, ...prev]);
      }
      resetForm();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Save failed.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  function onEdit(task) {
    setForm({
      id: task.id,
      title: task.title || '',
      description: task.description || '',
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 16) : ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function onDelete(task) {
    if (!window.confirm(`Delete task "${task.title}"?`)) return;
    try {
      await deleteTask(task.id);
      toast.success('Task deleted');
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      const msg = err?.response?.data?.message || 'Delete failed.';
      toast.error(msg);
    }
  }

  async function onToggle(task) {
    try {
      const updated = await patchTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      const msg = err?.response?.data?.message || 'Update failed.';
      toast.error(msg);
    }
  }

  return (
    <main className="container">
      <section className="card">
        <h1 className="title">Your tasks</h1>
        <form className="task-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-control">
              <label htmlFor="title">Title</label>
              <input id="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} aria-invalid={!!errors.title} aria-describedby={errors.title ? 'title-error' : undefined} />
              {errors.title && <div id="title-error" className="error" role="alert">{errors.title}</div>}
            </div>
            <div className="form-control">
              <label htmlFor="dueDate">Due date</label>
              <input id="dueDate" type="datetime-local" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            </div>
            <div className="form-control full">
              <label htmlFor="description">Description</label>
              <textarea id="description" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="form-actions">
              {isEditing && (
                <button type="button" className="btn btn-outline" onClick={resetForm}>Cancel</button>
              )}
              <button className="btn btn-primary" disabled={submitting} type="submit">
                {submitting ? 'Saving…' : (isEditing ? 'Update Task' : 'Add Task')}
              </button>
            </div>
          </div>
        </form>
      </section>

      <section className="card">
        <h2 className="subtitle">Task list</h2>
        {loading ? (
          <div role="status" aria-live="polite">Loading tasks…</div>
        ) : tasks.length === 0 ? (
          <p>No tasks yet. Add your first task above.</p>
        ) : (
          <div role="list" className="task-list">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
