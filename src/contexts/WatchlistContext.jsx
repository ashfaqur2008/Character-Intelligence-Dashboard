import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { WATCHLIST_STORAGE_KEY } from '../utils/constants';

// Assignment Requirement:
// Context API - global watchlist (character IDs) shared across the app and
// persisted to localStorage. Pages resolve the actual character data for
// these IDs live from the API (via React Query) so the watchlist never
// stores stale/fake data, only the user's real selection of real API IDs.
const WatchlistContext = createContext(undefined);

function getInitialWatchlist() {
  if (typeof window === 'undefined') return [];
  try {
    const stored = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }) {
  // Assignment Requirement: useState
  const [watchlist, setWatchlist] = useState(getInitialWatchlist);

  // Assignment Requirement: useEffect - persist to localStorage on every change
  useEffect(() => {
    window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = useCallback((id) => {
    const numericId = Number(id);
    setWatchlist((current) => (current.includes(numericId) ? current : [...current, numericId]));
  }, []);

  const removeFromWatchlist = useCallback((id) => {
    const numericId = Number(id);
    setWatchlist((current) => current.filter((existingId) => existingId !== numericId));
  }, []);

  const toggleWatchlist = useCallback((id) => {
    const numericId = Number(id);
    setWatchlist((current) =>
      current.includes(numericId)
        ? current.filter((existingId) => existingId !== numericId)
        : [...current, numericId]
    );
  }, []);

  const isInWatchlist = useCallback((id) => watchlist.includes(Number(id)), [watchlist]);

  const clearWatchlist = useCallback(() => setWatchlist([]), []);

  const value = useMemo(
    () => ({
      watchlist,
      count: watchlist.length,
      addToWatchlist,
      removeFromWatchlist,
      toggleWatchlist,
      isInWatchlist,
      clearWatchlist,
    }),
    [watchlist, addToWatchlist, removeFromWatchlist, toggleWatchlist, isInWatchlist, clearWatchlist]
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

// Assignment Requirement: Custom Hook wrapping Context API consumption
export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (context === undefined) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
}
