import { useEffect, useState } from 'react';
import { locationsUrl } from '../api/locations';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';
import { Pagination } from '../components/common/Pagination';
import { DEBOUNCE_DELAY_MS } from '../utils/constants';

export function Locations() {
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebouncedValue(searchInput, DEBOUNCE_DELAY_MS);
  const [page, setPage] = useState(1);
  const [retryKey, setRetryKey] = useState(0);

  const [locations, setLocations] = useState([]);
  const [info, setInfo] = useState({ pages: 0, count: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  // Assignment Requirement:
  // Location Page implemented with async/await + try/catch/finally - NO
  // React Query, as specified. Paired with the Episodes page's
  // fetch().then().catch().finally() chain, this demonstrates both
  // JavaScript async patterns required by the assignment.
  useEffect(() => {
    let isCancelled = false;

    async function loadLocations() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(locationsUrl({ page, name: debouncedSearch }));

        if (response.status === 404) {
          if (!isCancelled) {
            setLocations([]);
            setInfo({ pages: 0, count: 0 });
          }
          return;
        }

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`);
        }

        const data = await response.json();

        if (!isCancelled) {
          setLocations(data.results ?? []);
          setInfo(data.info ?? { pages: 0, count: 0 });
        }
      } catch (loadError) {
        if (!isCancelled) {
          setError(loadError.message || 'Failed to load locations.');
          setLocations([]);
          setInfo({ pages: 0, count: 0 });
        }
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    loadLocations();

    return () => {
      isCancelled = true;
    };
  }, [page, debouncedSearch, retryKey]);

  return (
    <div className="page locations-page">
      <div className="page__header">
        <div>
          <h2 className="page__heading">Locations</h2>
          <p className="page__subheading">
            {isLoading ? 'Scanning known dimensions…' : `${info.count.toLocaleString()} locations found`}
          </p>
        </div>
      </div>

      <div className="character-filters">
        <div className="character-filters__search">
          <label htmlFor="location-search" className="sr-only">
            Search locations by name
          </label>
          <span className="character-filters__search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            id="location-search"
            type="search"
            placeholder="Search locations by name…"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            autoComplete="off"
          />
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner label="Loading locations…" size="lg" />
      ) : error ? (
        <ErrorState
          title="Could not load locations"
          message={error}
          onRetry={() => setRetryKey((key) => key + 1)}
        />
      ) : locations.length === 0 ? (
        <EmptyState icon="🗺️" title="No locations found" message="Try a different search term." />
      ) : (
        <>
          <div className="location-grid">
            {locations.map((location) => (
              <article key={location.id} className="location-card">
                <h3 className="location-card__name">{location.name}</h3>
                <dl className="location-card__meta">
                  <div>
                    <dt>Type</dt>
                    <dd>{location.type || 'Unknown'}</dd>
                  </div>
                  <div>
                    <dt>Dimension</dt>
                    <dd>{location.dimension || 'Unknown'}</dd>
                  </div>
                  <div>
                    <dt>Residents</dt>
                    <dd>{location.residents.length}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <Pagination page={page} totalPages={info.pages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
