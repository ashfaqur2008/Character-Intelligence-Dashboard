import { useQuery } from '@tanstack/react-query';
import { fetchEpisodesByIds } from '../api/episodes';

// Assignment Requirement:
// React Query cache - resolves the episode URLs on a character record into
// full episode objects (name, air date, code) for the Character Detail page.
export function useEpisodesByIds(ids = []) {
  return useQuery({
    queryKey: ['episodes-by-ids', ids],
    queryFn: () => fetchEpisodesByIds(ids),
    enabled: ids.length > 0,
    staleTime: 5 * 60_000,
  });
}
