// Encapsulates all task state + data-fetching logic for the Tasks page.
// The search box is wired to the RxJS `search$` stream (see services/searchService)
// so rapid typing is debounced before it triggers an API call.
import { useState, useEffect, useCallback } from 'react';
import { taskApi } from '../api/taskApi';
import { Task, TaskInput, TaskFilters, Status, Priority } from '../types';
import { search$, pushSearchTerm } from '../services/searchService';
import { notify } from '../services/notificationService';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TaskFilters>({ search: '', status: '', priority: '' });

  const fetchTasks = useCallback(async (currentFilters: TaskFilters) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await taskApi.list(currentFilters);
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Re-fetch whenever status/priority filters change.
  useEffect(() => {
    fetchTasks(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.status, filters.priority]);

  // Subscribe once to the debounced search stream.
  useEffect(() => {
    const subscription = search$.subscribe((term) => {
      setFilters((prev) => {
        const next = { ...prev, search: term };
        fetchTasks(next);
        return next;
      });
    });
    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setSearchTerm = (term: string) => pushSearchTerm(term);
  const setStatusFilter = (status: Status | '') => setFilters((prev) => ({ ...prev, status }));
  const setPriorityFilter = (priority: Priority | '') => setFilters((prev) => ({ ...prev, priority }));

  const createTask = async (input: TaskInput) => {
    const { data } = await taskApi.create(input);
    setTasks((prev) => [data, ...prev]);
    notify('Task created.', 'success');
    return data;
  };

  const updateTask = async (id: number, input: Partial<TaskInput>) => {
    const { data } = await taskApi.update(id, input);
    setTasks((prev) => prev.map((t) => (t.id === id ? data : t)));
    notify('Task updated.', 'success');
    return data;
  };

  const deleteTask = async (id: number) => {
    await taskApi.remove(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    notify('Task deleted.', 'info');
  };

  return {
    tasks,
    loading,
    error,
    filters,
    setSearchTerm,
    setStatusFilter,
    setPriorityFilter,
    createTask,
    updateTask,
    deleteTask,
    refetch: () => fetchTasks(filters),
  };
}
