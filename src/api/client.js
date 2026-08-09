// Base API client for the Rick and Morty REST API.
// The entire application is READ-ONLY: only GET requests are ever issued.
export const BASE_URL = 'https://rickandmortyapi.com/api';

// Custom error type so UI layers can distinguish "not found" (404) from
// generic network / server failures and render the correct empty/error state.
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Shared GET helper used by React Query powered data (characters).
// Episodes and Locations pages intentionally bypass this helper and call
// fetch() directly so they can demonstrate the raw promise chain / async-await
// patterns required by the assignment.
export async function apiGet(path) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`);
  } catch (networkError) {
    throw new ApiError(
      'Unable to reach the Rick and Morty API. Check your connection and try again.',
      0
    );
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError('The requested resource was not found.', 404);
    }
    throw new ApiError(`Request failed with status ${response.status}.`, response.status);
  }

  return response.json();
}
