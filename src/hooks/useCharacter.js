import { useQuery } from '@tanstack/react-query';
import { fetchCharacterById } from '../api/characters';

// Assignment Requirement:
// React Query cache - single character query used by the Character Detail
// page. 404s are not retried (the character will never appear), but
// transient network errors are retried a couple of times.
export function useCharacter(id) {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacterById(id),
    enabled: Boolean(id),
    retry: (failureCount, error) => error?.status !== 404 && failureCount < 2,
    staleTime: 60_000,
  });
}
