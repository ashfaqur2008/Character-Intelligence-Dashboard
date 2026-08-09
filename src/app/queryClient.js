import { QueryClient } from '@tanstack/react-query';

// Assignment Requirement:
// React Query cache - single, app-wide QueryClient. Configured for sensible
// production defaults: cached data is treated as fresh for a minute (fewer
// redundant requests), failed requests retry twice with backoff, and the
// client automatically refetches stale queries when the tab regains focus or
// the network comes back online (Offline Support / Background Refetch).
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: 2,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
  },
});
