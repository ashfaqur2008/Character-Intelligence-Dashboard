import { useEffect, useState } from 'react';
import { DEBOUNCE_DELAY_MS } from '../utils/constants';

// Assignment Requirement:
// Custom Hook - returns `value` only after it has stopped changing for
// `delay` milliseconds. Used to debounce the character/episode search inputs.
export function useDebouncedValue(value, delay = DEBOUNCE_DELAY_MS) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
