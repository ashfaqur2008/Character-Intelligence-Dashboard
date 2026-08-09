import { useRef } from 'react';

// Assignment Requirement:
// useRef example - counts how many times the calling component has rendered
// WITHOUT itself triggering a re-render (a state variable would cause an
// infinite loop; a ref mutates silently across renders).
export function useRenderCount() {
  const renderCount = useRef(0);
  renderCount.current += 1;
  return renderCount.current;
}
