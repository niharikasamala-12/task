// API calls related to tasks: list/search/filter, create, update, delete, stats.
import axiosClient from './axiosClient';
import { Task, TaskInput, TaskStats, TaskFilters } from '../types';

export const taskApi = {
  list: (filters: TaskFilters = {}): Promise<{ data: Task[] }> => {
    const params: Record<string, string> = {};
    if (filters.search) params.search = filters.search;
    if (filters.status) params.status = filters.status;
    if (filters.priority) params.priority = filters.priority;
    return axiosClient.get('/tasks/', { params });
  },

  get: (id: number): Promise<{ data: Task }> => axiosClient.get(`/tasks/${id}/`),

  create: (payload: TaskInput): Promise<{ data: Task }> =>
    axiosClient.post('/tasks/', payload),

  update: (id: number, payload: Partial<TaskInput>): Promise<{ data: Task }> =>
    axiosClient.patch(`/tasks/${id}/`, payload),

  remove: (id: number): Promise<void> => axiosClient.delete(`/tasks/${id}/`),

  stats: (): Promise<{ data: TaskStats }> => axiosClient.get('/tasks/stats/'),
};
