import React, { useState, FormEvent } from 'react';
import { Task, TaskInput, Priority, Status } from '../../types';

interface TaskFormProps {
  initialTask?: Task; // when present, we're editing rather than creating
  onSubmit: (input: TaskInput) => Promise<void>;
  onCancel?: () => void;
}

const emptyForm: TaskInput = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  status: 'TODO',
  due_date: null,
};

/** Reusable form for both creating a new task and editing an existing one. */
export const TaskForm: React.FC<TaskFormProps> = ({ initialTask, onSubmit, onCancel }) => {
  const [form, setForm] = useState<TaskInput>(
    initialTask
      ? {
          title: initialTask.title,
          description: initialTask.description,
          priority: initialTask.priority,
          status: initialTask.status,
          due_date: initialTask.due_date,
        }
      : emptyForm
  );
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: keyof TaskInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(form);
      if (!initialTask) setForm(emptyForm); // reset after creating
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" data-testid="task-form">
      <label htmlFor="task-title">Title</label>
      <input
        id="task-title"
        data-testid="task-title-input"
        value={form.title}
        onChange={(e) => handleChange('title', e.target.value)}
        required
      />

      <label htmlFor="task-description">Description</label>
      <textarea
        id="task-description"
        data-testid="task-description-input"
        value={form.description}
        onChange={(e) => handleChange('description', e.target.value)}
      />

      <label htmlFor="task-priority">Priority</label>
      <select
        id="task-priority"
        data-testid="task-priority-input"
        value={form.priority}
        onChange={(e) => handleChange('priority', e.target.value as Priority)}
      >
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>

      <label htmlFor="task-status">Status</label>
      <select
        id="task-status"
        data-testid="task-status-input"
        value={form.status}
        onChange={(e) => handleChange('status', e.target.value as Status)}
      >
        <option value="TODO">To Do</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="DONE">Done</option>
      </select>

      <label htmlFor="task-due-date">Due Date</label>
      <input
        id="task-due-date"
        type="date"
        data-testid="task-due-date-input"
        value={form.due_date ?? ''}
        onChange={(e) => handleChange('due_date', e.target.value)}
      />

      <div className="task-form-actions">
        <button type="submit" disabled={submitting} data-testid="task-submit">
          {submitting ? 'Saving...' : initialTask ? 'Update Task' : 'Create Task'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
