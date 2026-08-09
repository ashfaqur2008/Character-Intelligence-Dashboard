import { memo, useCallback, useMemo } from 'react';

function buildPageWindow(current, total) {
  const window = 1;
  const pages = [];
  const start = Math.max(1, current - window);
  const end = Math.min(total, current + window);

  if (start > 1) pages.push(1);
  if (start > 2) pages.push('ellipsis-start');
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (end < total - 1) pages.push('ellipsis-end');
  if (end < total) pages.push(total);

  return pages;
}

function PaginationComponent({ page, totalPages, onPageChange }) {
  // Assignment Requirement: useMemo - avoid recomputing the page window on
  // every unrelated re-render of the parent list.
  const pageWindow = useMemo(() => buildPageWindow(page, totalPages), [page, totalPages]);

  // Assignment Requirement: useCallback - stable handlers passed to buttons
  const goTo = useCallback(
    (target) => {
      if (target < 1 || target > totalPages || target === page) return;
      onPageChange(target);
    },
    [onPageChange, page, totalPages]
  );

  if (!totalPages || totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination__nav"
        onClick={() => goTo(page - 1)}
        disabled={page <= 1}
        aria-label="Go to previous page"
      >
        ‹ Prev
      </button>

      <ul className="pagination__list">
        {pageWindow.map((entry) =>
          typeof entry === 'number' ? (
            <li key={entry}>
              <button
                type="button"
                className={`pagination__page ${entry === page ? 'is-active' : ''}`}
                onClick={() => goTo(entry)}
                aria-current={entry === page ? 'page' : undefined}
                aria-label={`Go to page ${entry}`}
              >
                {entry}
              </button>
            </li>
          ) : (
            <li key={entry} className="pagination__ellipsis" aria-hidden="true">
              …
            </li>
          )
        )}
      </ul>

      <button
        type="button"
        className="pagination__nav"
        onClick={() => goTo(page + 1)}
        disabled={page >= totalPages}
        aria-label="Go to next page"
      >
        Next ›
      </button>
    </nav>
  );
}

export const Pagination = memo(PaginationComponent);
