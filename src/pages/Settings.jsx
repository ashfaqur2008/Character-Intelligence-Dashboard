import { useTheme } from '../contexts/ThemeContext';
import { useWatchlist } from '../contexts/WatchlistContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function Settings() {
  // Assignment Requirement: Context API
  const { theme, setTheme } = useTheme();
  const { count, clearWatchlist } = useWatchlist();
  const isOnline = useOnlineStatus();

  return (
    <div className="page settings-page">
      <div className="page__header">
        <div>
          <h2 className="page__heading">Settings</h2>
          <p className="page__subheading">Personalize Nexus Explorer.</p>
        </div>
      </div>

      <section className="panel">
        <h3>Appearance</h3>
        <p className="panel__hint">Choose how Nexus Explorer looks on this device. Saved automatically.</p>
        <div className="theme-picker" role="radiogroup" aria-label="Theme">
          <label className={`theme-picker__option ${theme === 'light' ? 'is-selected' : ''}`}>
            <input
              type="radio"
              name="theme"
              value="light"
              checked={theme === 'light'}
              onChange={() => setTheme('light')}
            />
            <span aria-hidden="true">☀️</span> Light
          </label>
          <label className={`theme-picker__option ${theme === 'dark' ? 'is-selected' : ''}`}>
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={theme === 'dark'}
              onChange={() => setTheme('dark')}
            />
            <span aria-hidden="true">🌙</span> Dark
          </label>
        </div>
      </section>

      <section className="panel">
        <h3>Watchlist</h3>
        <p className="panel__hint">
          You currently have <strong>{count}</strong> character{count === 1 ? '' : 's'} saved. This
          list is stored locally in your browser.
        </p>
        <button type="button" className="btn btn--danger" onClick={clearWatchlist} disabled={count === 0}>
          Clear Watchlist
        </button>
      </section>

      <section className="panel">
        <h3>Connection</h3>
        <p className="panel__hint">
          Network status:{' '}
          <span className={isOnline ? 'text-success' : 'text-danger'}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </p>
      </section>

      <section className="panel">
        <h3>About</h3>
        <p className="panel__hint">
          Nexus Explorer v1.0.0 — a read-only intelligence dashboard built with React 19, Vite,
          React Router and TanStack React Query, sourcing all data live from{' '}
          <code>rickandmortyapi.com</code>.
        </p>
      </section>
    </div>
  );
}
