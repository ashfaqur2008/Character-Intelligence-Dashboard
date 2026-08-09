import { memo } from 'react';

const STATUS_META = {
  alive: { label: 'Alive', className: 'status-badge--alive' },
  dead: { label: 'Dead', className: 'status-badge--dead' },
  unknown: { label: 'Unknown', className: 'status-badge--unknown' },
};

function StatusBadgeComponent({ status }) {
  const key = (status || 'unknown').toLowerCase();
  const meta = STATUS_META[key] || STATUS_META.unknown;

  return (
    <span className={`status-badge ${meta.className}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {meta.label}
    </span>
  );
}

// Assignment Requirement:
// React.memo - status is derived from static-ish character data, so we skip
// re-rendering this leaf component when parent lists re-render for unrelated
// reasons (e.g. a sibling card's hover state).
export const StatusBadge = memo(StatusBadgeComponent);
