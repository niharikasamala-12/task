// Shared TypeScript types used across the app.

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type Status = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  due_date: string | null; // ISO date string, e.g. "2026-08-01"
  created_at: string;
  updated_at: string;
}

// Shape used when creating/editing a task (id + timestamps are server-generated)
export type TaskInput = Omit<Task, 'id' | 'created_at' | 'updated_at'>;

export interface User {
  id: number;
  username: string;
  email: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface TaskStats {
  total: number;
  todo: number;
  in_progress: number;
  done: number;
  low_priority: number;
  medium_priority: number;
  high_priority: number;
}

export interface TaskFilters {
  search?: string;
  status?: Status | '';
  priority?: Priority | '';
}

// A simple notification shown via a toast, pushed through RxJS.
export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}
