import React, { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import { Task, TaskInput } from '../../types';
import { TaskForm } from './TaskForm';
import { TaskItem } from './TaskItem';
import { TaskFilters } from './TaskFilters';

/** Top-level Tasks page content: create form, filters, and the task list. */
export const TaskList: React.FC = () => {
  const {
    tasks,
    loading,
    error,
    setSearchTerm,
    setStatusFilter,
    setPriorityFilter,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleCreate = async (input: TaskInput) => {
    await createTask(input);
  };

  const handleUpdate = async (input: TaskInput) => {
    if (!editingTask) return;
    await updateTask(editingTask.id, input);
    setEditingTask(null);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this task?')) {
      await deleteTask(id);
    }
  };

  return (
    <div>
      <h2>{editingTask ? 'Edit Task' : 'New Task'}</h2>
      <TaskForm
        key={editingTask?.id ?? 'new'}
        initialTask={editingTask ?? undefined}
        onSubmit={editingTask ? handleUpdate : handleCreate}
        onCancel={editingTask ? () => setEditingTask(null) : undefined}
      />

      <h2>My Tasks</h2>
      <TaskFilters
        onSearchChange={setSearchTerm}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
      />

      {loading && <p>Loading tasks...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && tasks.length === 0 && <p>No tasks found.</p>}

      <div className="task-list" data-testid="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onEdit={setEditingTask} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};
