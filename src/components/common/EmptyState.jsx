import { Link } from 'react-router-dom';

export function EmptyState({ icon = '🛸', title = 'Nothing here yet', message, actionLabel, onAction, to }) {
  return (
    <div className="state-panel state-panel--empty">
      <div className="state-panel__icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="state-panel__title">{title}</h3>
      {message && <p className="state-panel__message">{message}</p>}
      {actionLabel && to && (
        <Link className="btn btn--primary" to={to}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !to && (
        <button type="button" className="btn btn--primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
