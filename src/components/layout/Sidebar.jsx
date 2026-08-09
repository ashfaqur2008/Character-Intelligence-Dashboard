import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../utils/constants';

const ICONS = {
  grid: '▦',
  users: '👥',
  film: '🎬',
  map: '🗺️',
  star: '⭐',
  shuffle: '🔀',
  settings: '⚙️',
};

export function Sidebar({ isOpen, onNavigate }) {
  return (
    <aside className={`sidebar ${isOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
      <div className="sidebar__brand">
        <span className="sidebar__brand-mark" aria-hidden="true">
          🛰️
        </span>
        <span className="sidebar__brand-text">Nexus Explorer</span>
      </div>

      <nav className="sidebar__nav">
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                onClick={onNavigate}
                className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}
              >
                <span className="sidebar__icon" aria-hidden="true">
                  {ICONS[link.icon]}
                </span>
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <p>Data from the Rick and Morty API</p>
      </div>
    </aside>
  );
}
