import React from 'react';

interface StatsCardProps {
  label: string;
  value: number;
  accentColor?: string;
}

/** A single stat tile, e.g. "Total Tasks: 12". Reused across the dashboard. */
export const StatsCard: React.FC<StatsCardProps> = ({ label, value, accentColor = '#4f46e5' }) => (
  <div className="stats-card" style={{ borderTopColor: accentColor }}>
    <div className="stats-card-value">{value}</div>
    <div className="stats-card-label">{label}</div>
  </div>
);
