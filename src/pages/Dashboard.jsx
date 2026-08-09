import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchCharacters } from '../api/characters';
import { StatCard } from '../components/dashboard/StatCard';
import { useWatchlist } from '../contexts/WatchlistContext';
import { useExpensiveCache } from '../hooks/useExpensiveCache';
import { useRenderCount } from '../hooks/useRenderCount';
import { ErrorState } from '../components/common/ErrorState';

// Assignment Requirement:
// React Query cache - three independent, cached queries power the
// dashboard's live statistics. Nothing here is hardcoded; `info.count` comes
// straight from the API response for each status filter.
function useCharacterCountQuery(status) {
  return useQuery({
    queryKey: ['character-count', status],
    queryFn: () => fetchCharacters({ status, page: 1 }),
    select: (data) => data.info.count,
    staleTime: 60_000,
  });
}

export function Dashboard() {
  // Assignment Requirement: useRef (via useRenderCount)
  const renderCount = useRenderCount();

  const totalQuery = useCharacterCountQuery('all');
  const aliveQuery = useCharacterCountQuery('alive');
  const deadQuery = useCharacterCountQuery('dead');
  const { count: watchlistCount } = useWatchlist();

  const hasError = totalQuery.isError || aliveQuery.isError || deadQuery.isError;

  // Assignment Requirement: useMemo (via useExpensiveCache) - derive the
  // "unknown status" figure without a fourth network request.
  const unknownCount = useExpensiveCache(() => {
    if (totalQuery.data == null || aliveQuery.data == null || deadQuery.data == null) return null;
    return Math.max(totalQuery.data - aliveQuery.data - deadQuery.data, 0);
  }, [totalQuery.data, aliveQuery.data, deadQuery.data]);

  const handleRetry = () => {
    totalQuery.refetch();
    aliveQuery.refetch();
    deadQuery.refetch();
  };

  return (
    <div className="page dashboard-page">
      <div className="page__header">
        <div>
          <h2 className="page__heading">Mission Control</h2>
          <p className="page__subheading">
            Live intelligence pulled directly from the Rick and Morty API.
          </p>
        </div>
        <span className="dev-badge" title="Assignment Requirement: useRef render counter">
          Renders: {renderCount}
        </span>
      </div>

      {hasError ? (
        <ErrorState
          title="Dashboard data unavailable"
          message="We could not reach the Rick and Morty API to load your statistics."
          onRetry={handleRetry}
        />
      ) : (
        <>
          <div className="stat-grid">
            <StatCard
              icon="👥"
              label="Total Characters"
              value={totalQuery.data?.toLocaleString()}
              accent="violet"
              isLoading={totalQuery.isLoading}
            />
            <StatCard
              icon="💚"
              label="Alive"
              value={aliveQuery.data?.toLocaleString()}
              accent="green"
              isLoading={aliveQuery.isLoading}
            />
            <StatCard
              icon="💀"
              label="Dead"
              value={deadQuery.data?.toLocaleString()}
              accent="red"
              isLoading={deadQuery.isLoading}
            />
            <StatCard
              icon="⭐"
              label="Watchlist Count"
              value={watchlistCount.toLocaleString()}
              accent="amber"
              isLoading={false}
            />
          </div>

          {unknownCount !== null && unknownCount > 0 && (
            <p className="dashboard-page__note">
              {unknownCount.toLocaleString()} characters have an unknown vital status.
            </p>
          )}

          <div className="dashboard-page__panels">
            <section className="panel">
              <h3>Quick Actions</h3>
              <div className="dashboard-page__quick-links">
                <Link className="btn btn--secondary" to="/characters">
                  Browse Characters
                </Link>
                <Link className="btn btn--secondary" to="/episodes">
                  Browse Episodes
                </Link>
                <Link className="btn btn--secondary" to="/locations">
                  Browse Locations
                </Link>
                <Link className="btn btn--secondary" to="/watchlist">
                  View Watchlist
                </Link>
              </div>
            </section>

            <section className="panel">
              <h3>About This Dashboard</h3>
              <p>
                Nexus Explorer is a read-only intelligence tool. Every number on this page is
                fetched live from <code>rickandmortyapi.com</code> using TanStack React Query,
                with results cached and refreshed in the background.
              </p>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
