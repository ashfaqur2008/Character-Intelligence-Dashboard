import { useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useWatchlist } from '../../contexts/WatchlistContext';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { NAV_LINKS } from '../../utils/constants';

function useCurrentPageTitle() {
  const location = useLocation();
  if (location.pathname.startsWith('/characters/')) return 'Character Detail';
  const match = NAV_LINKS.find((link) =>
    link.end ? location.pathname === link.to : location.pathname.startsWith(link.to)
  );
  return match?.label || 'Nexus Explorer';
}

export function Topbar({ onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { count } = useWatchlist();
  const isOnline = useOnlineStatus();
  const title = useCurrentPageTitle();

  return (
    <header className="topbar">
      <button
        type="button"
        className="topbar__menu-btn"
        onClick={onToggleSidebar}
        aria-label="Toggle navigation menu"
      >
        <span aria-hidden="true">☰</span>
      </button>

      <h1 className="topbar__title">{title}</h1>

      <div className="topbar__actions">
        <span
          className={`topbar__status ${isOnline ? 'is-online' : 'is-offline'}`}
          title={isOnline ? 'Online' : 'Offline'}
        >
          <span className="topbar__status-dot" aria-hidden="true" />
          {isOnline ? 'Online' : 'Offline'}
        </span>

        <span className="topbar__watchlist-count" aria-label={`${count} characters in watchlist`}>
          <span aria-hidden="true">⭐</span> {count}
        </span>

        <button
          type="button"
          className="topbar__theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
}
