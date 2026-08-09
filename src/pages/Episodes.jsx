import { useEffect, useState } from 'react';
import { episodesUrl } from '../api/episodes';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';
import { Pagination } from '../components/common/Pagination';
import { DEBOUNCE_DELAY_MS } from '../utils/constants';

export function Episodes() {
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebouncedValue(searchInput, DEBOUNCE_DELAY_MS);
  const [page, setPage] = useState(1);
  const [retryKey, setRetryKey] = useState(0);

  const [episodes, setEpisodes] = useState([]);
  const [info, setInfo] = useState({ pages: 0, count: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Reset back to page 1 whenever the search term changes.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  // Assignment Requirement:
  // Episode Page implemented with fetch().then().catch().finally() - NO
  // React Query, as specified. This is a deliberate contrast with the
  // Characters page (React Query) and Locations page (async/await) so all
  // three data-fetching styles required by the assignment are demonstrated.
  useEffect(() => {
    let isCancelled = false;
    setIsLoading(true);
    setError(null);

    fetch(episodesUrl({ page, name: debouncedSearch }))
      .then((response) => {
        if (response.status === 404) {
          return { info: { pages: 0, count: 0 }, results: [] };
        }
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`);
        }
        return response.json();
      })
      .then((data) => {
        if (isCancelled) return;
        setEpisodes(data.results ?? []);
        setInfo(data.info ?? { pages: 0, count: 0 });
      })
      .catch((fetchError) => {
        if (isCancelled) return;
        setError(fetchError.message || 'Failed to load episodes.');
        setEpisodes([]);
        setInfo({ pages: 0, count: 0 });
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [page, debouncedSearch, retryKey]);

  return (
    <div className="page episodes-page">
      <div className="page__header">
        <div>
          <h2 className="page__heading">Episodes</h2>
          <p className="page__subheading">
            {isLoading ? 'Loading episode archive…' : `${info.count.toLocaleString()} episodes found`}
          </p>
        </div>
      </div>

      <div className="character-filters">
        <div className="character-filters__search">
          <label htmlFor="episode-search" className="sr-only">
            Search episodes by name
          </label>
          <span className="character-filters__search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            id="episode-search"
            type="search"
            placeholder="Search episodes by name…"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            autoComplete="off"
          />
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner label="Loading episodes…" size="lg" />
      ) : error ? (
        <ErrorState
          title="Could not load episodes"
          message={error}
          onRetry={() => setRetryKey((key) => key + 1)}
        />
      ) : episodes.length === 0 ? (
        <EmptyState icon="🎬" title="No episodes found" message="Try a different search term." />
      ) : (
        <>
          <div className="episode-grid">
            {episodes.map((episode) => (
              <article key={episode.id} className="episode-card">
                <span className="episode-card__code">{episode.episode}</span>
                <h3 className="episode-card__name">{episode.name}</h3>
                <p className="episode-card__meta">{episode.air_date}</p>
                <p className="episode-card__characters">
                  {episode.characters.length} character{episode.characters.length === 1 ? '' : 's'}{' '}
                  appeared
                </p>
              </article>
            ))}
          </div>
          <Pagination page={page} totalPages={info.pages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
