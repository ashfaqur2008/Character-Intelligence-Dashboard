import { BASE_URL, ApiError } from './client';

// Builds a clean query string, omitting any filter that is empty/"all".
export function buildCharacterQueryString(filters = {}) {
  const params = new URLSearchParams();
  if (filters.page && filters.page > 1) params.set('page', String(filters.page));
  if (filters.name) params.set('name', filters.name);
  if (filters.status && filters.status !== 'all') params.set('status', filters.status);
  if (filters.species && filters.species !== 'all') params.set('species', filters.species);
  if (filters.gender && filters.gender !== 'all') params.set('gender', filters.gender);
  return params.toString();
}

// Assignment Requirement:
// React Query cache - this fetcher is the queryFn consumed by useCharacters().
// The Rick and Morty API returns a 404 (not an empty array) when a filter
// combination matches nothing, so we normalise that into an empty result set
// rather than treating it as a hard failure.
export async function fetchCharacters(filters = {}) {
  const qs = buildCharacterQueryString(filters);
  const response = await fetch(`${BASE_URL}/character${qs ? `?${qs}` : ''}`);

  if (response.status === 404) {
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
  }
  if (!response.ok) {
    throw new ApiError('Failed to load characters from the API.', response.status);
  }
  return response.json();
}

export async function fetchCharacterById(id) {
  const response = await fetch(`${BASE_URL}/character/${id}`);
  if (response.status === 404) {
    throw new ApiError('No character exists with that ID.', 404);
  }
  if (!response.ok) {
    throw new ApiError('Failed to load this character.', response.status);
  }
  return response.json();
}

// Batch endpoint - used by Watchlist and Compare so we only ever issue one
// network round-trip regardless of how many characters are requested.
export async function fetchCharactersByIds(ids = []) {
  const cleanIds = [...new Set(ids)].filter(Boolean);
  if (cleanIds.length === 0) return [];

  const response = await fetch(`${BASE_URL}/character/${cleanIds.join(',')}`);
  if (response.status === 404) return [];
  if (!response.ok) {
    throw new ApiError('Failed to load characters from the watchlist.', response.status);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [data];
}
