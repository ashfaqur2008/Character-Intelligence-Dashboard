import { Link, useLocation } from 'react-router-dom';

export function NotFound() {
  const location = useLocation();

  return (
    <div className="page not-found-page">
      <div className="state-panel state-panel--empty">
        <div className="state-panel__icon" aria-hidden="true">
          🌀
        </div>
        <h2 className="state-panel__title">404 — Lost in the Multiverse</h2>
        <p className="state-panel__message">
          There is no page at <code>{location.pathname}</code> in this dimension.
        </p>
        <Link className="btn btn--primary" to="/">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
