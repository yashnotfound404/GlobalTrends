import React from 'react';

function TaskItem({ task, onUpdateTask, onDeleteTask }) {
  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    if (newStatus !== task.status) {
      onUpdateTask(task._id, { ...task, status: newStatus });
    }
  };

  const created = new Date(task.createdAt).toLocaleString();
  const updated = new Date(task.updatedAt).toLocaleString();

  return (
    <li className="task-item">
      <div className="task-main">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}

        <div className="task-meta">
          <span>Created: {created}</span>
          <span>Updated: {updated}</span>
        </div>
      </div>

      <div className="task-actions">
        <select value={task.status} onChange={handleStatusChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          type="button"
          className="btn danger"
          onClick={() => onDeleteTask(task._id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
