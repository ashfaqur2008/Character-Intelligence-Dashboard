import { useWatchlist } from '../contexts/WatchlistContext';
import { useCharactersByIds } from '../hooks/useCharactersByIds';
import { CharacterGrid } from '../components/character/CharacterGrid';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';

export function Watchlist() {
  // Assignment Requirement: Context API - watchlist state lives globally
  const { watchlist, count, clearWatchlist } = useWatchlist();

  // Assignment Requirement: React Query cache - resolves saved IDs to live data
  const { data, isLoading, isError, error, refetch } = useCharactersByIds(watchlist);

  return (
    <div className="page watchlist-page">
      <div className="page__header">
        <div>
          <h2 className="page__heading">Watchlist</h2>
          <p className="page__subheading">{count} character{count === 1 ? '' : 's'} saved</p>
        </div>
        {count > 0 && (
          <button type="button" className="btn btn--secondary" onClick={clearWatchlist}>
            Clear Watchlist
          </button>
        )}
      </div>

      {count === 0 ? (
        <EmptyState
          icon="⭐"
          title="Your watchlist is empty"
          message="Add characters from the Characters page to track them here."
          actionLabel="Browse Characters"
          to="/characters"
        />
      ) : isError ? (
        <ErrorState
          title="Could not load your watchlist"
          message={error?.message}
          onRetry={refetch}
        />
      ) : (
        <CharacterGrid characters={data ?? []} isLoading={isLoading} skeletonCount={count} />
      )}
    </div>
  );
}
