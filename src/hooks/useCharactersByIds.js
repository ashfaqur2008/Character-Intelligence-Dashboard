import { useQuery } from '@tanstack/react-query';
import { fetchCharactersByIds } from '../api/characters';

// Assignment Requirement:
// React Query cache - resolves a set of character IDs (from the Watchlist
// Context, or Compare page selections) to live character data in a single
// batched request.
export function useCharactersByIds(ids = []) {
  const sortedKey = [...ids].sort((a, b) => a - b);
  return useQuery({
    queryKey: ['characters-by-ids', sortedKey],
    queryFn: () => fetchCharactersByIds(ids),
    enabled: ids.length > 0,
    staleTime: 60_000,
  });
}
