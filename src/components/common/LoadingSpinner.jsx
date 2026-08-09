export function LoadingSpinner({ label = 'Loading…', size = 'md' }) {
  return (
    <div className={`loading-spinner loading-spinner--${size}`} role="status" aria-live="polite">
      <span className="loading-spinner__ring" aria-hidden="true" />
      <span className="loading-spinner__label">{label}</span>
    </div>
  );
}

export function FetchingBadge({ visible }) {
  if (!visible) return null;
  return (
    <span className="fetching-badge" role="status" aria-live="polite">
      <span className="fetching-badge__dot" aria-hidden="true" />
      Updating…
    </span>
  );
}

export function CardSkeleton() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-card__image" />
      <div className="skeleton-card__line skeleton-card__line--wide" />
      <div className="skeleton-card__line skeleton-card__line--narrow" />
      <div className="skeleton-card__line skeleton-card__line--narrow" />
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="skeleton-stat" aria-hidden="true">
      <div className="skeleton-stat__icon" />
      <div className="skeleton-stat__line skeleton-stat__line--wide" />
      <div className="skeleton-stat__line skeleton-stat__line--narrow" />
    </div>
  );
}
