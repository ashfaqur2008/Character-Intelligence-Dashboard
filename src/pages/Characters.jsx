import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCharacters } from '../hooks/useCharacters';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { usePrevious } from '../hooks/usePrevious';
import { useRenderCount } from '../hooks/useRenderCount';
import { CharacterFilters } from '../components/character/CharacterFilters';
import { CharacterGrid } from '../components/character/CharacterGrid';
import { Pagination } from '../components/common/Pagination';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';
import { FetchingBadge } from '../components/common/LoadingSpinner';
import { DEBOUNCE_DELAY_MS } from '../utils/constants';

export function Characters() {
  // Assignment Requirement: React Router - URL is the single source of truth
  // for search/filter/page state, making every view shareable/bookmarkable.
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page') || 1);
  const name = searchParams.get('name') || '';
  const status = searchParams.get('status') || 'all';
  const species = searchParams.get('species') || 'all';
  const gender = searchParams.get('gender') || 'all';

  // Assignment Requirement: useState - local, uncommitted search text
  const [searchInput, setSearchInput] = useState(name);

  // Assignment Requirement: Custom Hook - debounce search input 400ms
  const debouncedSearch = useDebouncedValue(searchInput, DEBOUNCE_DELAY_MS);

  // Assignment Requirement: useRef (via useRenderCount)
  const renderCount = useRenderCount();

  const filters = useMemo(
    () => ({ page, name, status, species, gender }),
    [page, name, status, species, gender]
  );

  // Assignment Requirement: useRef (via usePrevious) - detect when a filter
  // OTHER than the page number changed, so we can snap back to page 1
  // instead of showing an out-of-range page for the new result set.
  const previousFilterSignature = usePrevious(`${name}|${status}|${species}|${gender}`);

  // Push the debounced search text into the URL (resets page to 1).
  useEffect(() => {
    if (debouncedSearch === name) return;
    const next = new URLSearchParams(searchParams);
    if (debouncedSearch) next.set('name', debouncedSearch);
    else next.delete('name');
    next.delete('page');
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  useEffect(() => {
    const currentSignature = `${name}|${status}|${species}|${gender}`;
    if (previousFilterSignature !== undefined && previousFilterSignature !== currentSignature && page !== 1) {
      const next = new URLSearchParams(searchParams);
      next.delete('page');
      setSearchParams(next, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, status, species, gender]);

  const handleFilterChange = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'all') next.set(key, value);
    else next.delete(key);
    next.delete('page');
    setSearchParams(next, { replace: true });
  };

  const handlePageChange = (nextPage) => {
    const next = new URLSearchParams(searchParams);
    if (nextPage > 1) next.set('page', String(nextPage));
    else next.delete('page');
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Assignment Requirement: React Query - list query with caching,
  // keepPreviousData and next-page prefetching (see hooks/useCharacters.js)
  const { data, isLoading, isError, error, isFetching, refetch } = useCharacters(filters);

  const results = data?.results ?? [];
  const totalPages = data?.info?.pages ?? 0;
  const totalCount = data?.info?.count ?? 0;

  return (
    <div className="page characters-page">
      <div className="page__header">
        <div>
          <h2 className="page__heading">Characters</h2>
          <p className="page__subheading">
            {isLoading ? 'Searching the multiverse…' : `${totalCount.toLocaleString()} characters found`}
          </p>
        </div>
        <div className="page__header-badges">
          <FetchingBadge visible={isFetching && !isLoading} />
          <span className="dev-badge" title="Assignment Requirement: useRef render counter">
            Renders: {renderCount}
          </span>
        </div>
      </div>

      <CharacterFilters
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        filters={{ status, species, gender }}
        onFilterChange={handleFilterChange}
      />

      {isError ? (
        <ErrorState
          title="Could not load characters"
          message={error?.message || 'The Rick and Morty API did not respond.'}
          onRetry={refetch}
        />
      ) : !isLoading && results.length === 0 ? (
        <EmptyState
          icon="🔭"
          title="No characters found"
          message="Try a different name, or loosen your status/species/gender filters."
        />
      ) : (
        <>
          <CharacterGrid characters={results} isLoading={isLoading} />
          <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}
