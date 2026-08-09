import { useMemo } from 'react';

// Assignment Requirement:
// useMemo - generic wrapper that caches the result of an expensive
// computation and only recalculates it when one of `deps` changes. Used for
// things like the Compare page's "differences" calculation and Dashboard's
// stat aggregation, so re-renders triggered by unrelated state (e.g. theme
// toggles) don't redo the work.
// eslint-disable-next-line react-hooks/exhaustive-deps
export function useExpensiveCache(computeFn, deps) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(computeFn, deps);
}
