import { formatDateTime } from '../../utils/formatDate';

// Displays the live React Query cache state for a given query result -
// required by the Character Detail page spec ("Query Inspector"). Useful for
// demonstrating caching, background refetching and staleness to reviewers.
export function QueryInspector({ query, label = 'Query Inspector' }) {
  if (!query) return null;

  const { status, fetchStatus, isStale, dataUpdatedAt, failureCount } = query;

  return (
    <section className="query-inspector" aria-label={label}>
      <h3 className="query-inspector__title">{label}</h3>
      <dl className="query-inspector__grid">
        <div className="query-inspector__row">
          <dt>Status</dt>
          <dd className={`query-inspector__pill query-inspector__pill--${status}`}>{status}</dd>
        </div>
        <div className="query-inspector__row">
          <dt>Fetch Status</dt>
          <dd className={`query-inspector__pill query-inspector__pill--${fetchStatus}`}>
            {fetchStatus}
          </dd>
        </div>
        <div className="query-inspector__row">
          <dt>Stale</dt>
          <dd>{isStale ? 'Yes' : 'No'}</dd>
        </div>
        <div className="query-inspector__row">
          <dt>Failed Attempts</dt>
          <dd>{failureCount}</dd>
        </div>
        <div className="query-inspector__row">
          <dt>Last Updated</dt>
          <dd>{dataUpdatedAt ? formatDateTime(new Date(dataUpdatedAt).toISOString()) : '—'}</dd>
        </div>
      </dl>
    </section>
  );
}
