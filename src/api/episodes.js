import { BASE_URL } from './client';

// Builds the /episode query string. The Episodes PAGE itself is required to
// use a raw fetch().then().catch().finally() chain (no React Query) - this
// module only centralises URL construction so that logic isn't duplicated.
export function buildEpisodeQueryString(filters = {}) {
  const params = new URLSearchParams();
  if (filters.page && filters.page > 1) params.set('page', String(filters.page));
  if (filters.name) params.set('name', filters.name);
  return params.toString();
}

export function episodesUrl(filters = {}) {
  const qs = buildEpisodeQueryString(filters);
  return `${BASE_URL}/episode${qs ? `?${qs}` : ''}`;
}

// Used by the Character Detail page to resolve the episodes a character
// appeared in. This is a plain async helper consumed through React Query on
// that page (Character Detail has no restriction on fetching style).
export async function fetchEpisodesByIds(ids = []) {
  const cleanIds = [...new Set(ids)].filter(Boolean);
  if (cleanIds.length === 0) return [];

  const response = await fetch(`${BASE_URL}/episode/${cleanIds.join(',')}`);
  if (!response.ok) {
    throw new Error('Failed to load episode details.');
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [data];
}
