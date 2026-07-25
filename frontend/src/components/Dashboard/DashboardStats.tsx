import React, { useEffect, useState } from 'react';
import { taskApi } from '../../api/taskApi';
import { TaskStats } from '../../types';
import { StatsCard } from './StatsCard';

export const DashboardStats: React.FC = () => {
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskApi
      .stats()
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (!stats) return <p>Could not load statistics.</p>;

  return (
    <div>
      <h2>Overview</h2>
      <div className="stats-grid" data-testid="dashboard-stats">
        <StatsCard label="Total Tasks" value={stats.total} accentColor="#4f46e5" />
        <StatsCard label="To Do" value={stats.todo} accentColor="#f59e0b" />
        <StatsCard label="In Progress" value={stats.in_progress} accentColor="#3b82f6" />
        <StatsCard label="Done" value={stats.done} accentColor="#10b981" />
      </div>
      <h3>By Priority</h3>
      <div className="stats-grid">
        <StatsCard label="Low Priority" value={stats.low_priority} accentColor="#94a3b8" />
        <StatsCard label="Medium Priority" value={stats.medium_priority} accentColor="#f59e0b" />
        <StatsCard label="High Priority" value={stats.high_priority} accentColor="#ef4444" />
      </div>
    </div>
  );
};
