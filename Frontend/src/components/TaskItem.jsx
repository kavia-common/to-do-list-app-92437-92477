import React from 'react';

// PUBLIC_INTERFACE
export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  /** Accessible task item with checkbox and actions. */
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`} role="listitem">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={!!task.completed}
          onChange={() => onToggle(task)}
          aria-label={`Mark "${task.title}" ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <span />
      </label>
      <div className="task-content">
        <div className="task-title">{task.title}</div>
        {task.description ? <div className="task-desc">{task.description}</div> : null}
        {task.dueDate ? <div className="task-due">Due: {new Date(task.dueDate).toLocaleString()}</div> : null}
      </div>
      <div className="task-actions">
        <button className="btn btn-small" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}>Edit</button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`}>Delete</button>
      </div>
    </div>
  );
}
