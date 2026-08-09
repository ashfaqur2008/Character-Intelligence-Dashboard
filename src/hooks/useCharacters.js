import { useEffect } from 'react';
import { useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { fetchCharacters } from '../api/characters';

// Assignment Requirement:
// React Query cache - list query for the Characters page. Demonstrates
// caching, keepPreviousData (so the grid doesn't flash to a blank loading
// state while switching pages/filters) and prefetching the next page for an
// instant "Next" click.
export function useCharacters(filters) {
  const queryClient = useQueryClient();
  const queryKey = ['characters', filters];

  const query = useQuery({
    queryKey,
    queryFn: () => fetchCharacters(filters),
    // Assignment Requirement: React Query keepPreviousData
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });

  // Assignment Requirement: React Query - prefetch next page
  useEffect(() => {
    const hasNextPage = Boolean(query.data?.info?.next);
    if (!hasNextPage) return;

    const nextFilters = { ...filters, page: (filters.page || 1) + 1 };
    queryClient.prefetchQuery({
      queryKey: ['characters', nextFilters],
      queryFn: () => fetchCharacters(nextFilters),
      staleTime: 60_000,
    });
  }, [query.data, filters, queryClient]);

  return query;
}
