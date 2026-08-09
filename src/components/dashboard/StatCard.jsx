import { memo } from 'react';
import { StatCardSkeleton } from '../common/LoadingSpinner';

function StatCardComponent({ icon, label, value, accent = 'violet', isLoading, isError }) {
  if (isLoading) return <StatCardSkeleton />;

  return (
    <div className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__icon" aria-hidden="true">
        {icon}
      </div>
      <div className="stat-card__value">{isError ? '—' : value}</div>
      <div className="stat-card__label">{label}</div>
    </div>
  );
}

// Assignment Requirement: React.memo - four of these render side by side on
// the Dashboard; memoizing avoids redundant re-renders when unrelated
// queries (e.g. the watchlist count) resolve.
export const StatCard = memo(StatCardComponent);
