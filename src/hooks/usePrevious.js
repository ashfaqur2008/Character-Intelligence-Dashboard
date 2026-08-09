import { useEffect, useRef } from 'react';

// Assignment Requirement:
// useRef example - remembers the value a piece of state held on the PREVIOUS
// render, useful for diffing filters/props without re-rendering.
export function usePrevious(value) {
  const ref = useRef(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
