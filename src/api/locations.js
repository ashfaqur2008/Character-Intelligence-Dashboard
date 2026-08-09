import { BASE_URL } from './client';

// Builds the /location query string. The Locations PAGE itself is required
// to use async/await + try/catch/finally (no React Query) - this module only
// centralises URL construction so it isn't duplicated across the app.
export function buildLocationQueryString(filters = {}) {
  const params = new URLSearchParams();
  if (filters.page && filters.page > 1) params.set('page', String(filters.page));
  if (filters.name) params.set('name', filters.name);
  if (filters.type) params.set('type', filters.type);
  return params.toString();
}

export function locationsUrl(filters = {}) {
  const qs = buildLocationQueryString(filters);
  return `${BASE_URL}/location${qs ? `?${qs}` : ''}`;
}
