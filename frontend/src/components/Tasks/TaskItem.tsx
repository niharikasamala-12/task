import React from 'react';
import { Task } from '../../types';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

const priorityClass: Record<Task['priority'], string> = {
  LOW: 'badge-low',
  MEDIUM: 'badge-medium',
  HIGH: 'badge-high',
};

const statusLabel: Record<Task['status'], string> = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};

/** Renders a single task row/card with its badges and action buttons. */
export const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
  return (
    <div className="task-item" data-testid={`task-item-${task.id}`}>
      <div className="task-item-main">
        <h4>{task.title}</h4>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`badge ${priorityClass[task.priority]}`}>{task.priority}</span>
          <span className="badge badge-status">{statusLabel[task.status]}</span>
          {task.due_date && <span className="task-due-date">Due: {task.due_date}</span>}
        </div>
      </div>
      <div className="task-item-actions">
        <button onClick={() => onEdit(task)} data-testid={`task-edit-${task.id}`}>
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="btn-danger"
          data-testid={`task-delete-${task.id}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
};
