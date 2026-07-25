import React, { useState } from 'react';
import { Status, Priority } from '../../types';

interface TaskFiltersProps {
  onSearchChange: (term: string) => void;
  onStatusChange: (status: Status | '') => void;
  onPriorityChange: (priority: Priority | '') => void;
}

/**
 * Search + filter bar. The search input pushes every keystroke into the
 * RxJS search stream (via onSearchChange -> pushSearchTerm), which debounces
 * before triggering an API call - see hooks/useTasks.ts.
 */
export const TaskFilters: React.FC<TaskFiltersProps> = ({
  onSearchChange,
  onStatusChange,
  onPriorityChange,
}) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSearchInput = (value: string) => {
    setSearchValue(value);
    onSearchChange(value);
  };

  return (
    <div className="task-filters">
      <input
        placeholder="Search tasks..."
        value={searchValue}
        onChange={(e) => handleSearchInput(e.target.value)}
        data-testid="task-search-input"
      />

      <select
        onChange={(e) => onStatusChange(e.target.value as Status | '')}
        data-testid="status-filter"
        defaultValue=""
      >
        <option value="">All Statuses</option>
        <option value="TODO">To Do</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="DONE">Done</option>
      </select>

      <select
        onChange={(e) => onPriorityChange(e.target.value as Priority | '')}
        data-testid="priority-filter"
        defaultValue=""
      >
        <option value="">All Priorities</option>
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>
    </div>
  );
};
