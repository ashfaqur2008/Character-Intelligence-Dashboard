import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="offline-banner" role="status" aria-live="assertive">
      <span aria-hidden="true">📡</span>
      You are offline. Showing cached data where available — new requests will resume
      automatically once you reconnect.
    </div>
  );
}
