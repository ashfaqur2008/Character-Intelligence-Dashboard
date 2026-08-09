import { memo } from 'react';
import { Link } from 'react-router-dom';
import { StatusBadge } from '../common/StatusBadge';
import { useWatchlist } from '../../contexts/WatchlistContext';

function CharacterCardComponent({ character }) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(character.id);

  return (
    <article className="character-card">
      <div className="character-card__media">
        <img src={character.image} alt={character.name} loading="lazy" />
        <StatusBadge status={character.status} />
      </div>

      <div className="character-card__body">
        <h3 className="character-card__name">{character.name}</h3>
        <dl className="character-card__meta">
          <div>
            <dt>Species</dt>
            <dd>{character.species || 'Unknown'}</dd>
          </div>
          <div>
            <dt>Gender</dt>
            <dd>{character.gender || 'Unknown'}</dd>
          </div>
          <div>
            <dt>Origin</dt>
            <dd>{character.origin?.name || 'Unknown'}</dd>
          </div>
        </dl>
      </div>

      <div className="character-card__actions">
        <Link className="btn btn--secondary" to={`/characters/${character.id}`}>
          Details
        </Link>
        <button
          type="button"
          className={`btn btn--icon ${inWatchlist ? 'is-active' : ''}`}
          onClick={() => toggleWatchlist(character.id)}
          aria-pressed={inWatchlist}
          aria-label={inWatchlist ? `Remove ${character.name} from watchlist` : `Add ${character.name} to watchlist`}
        >
          <span aria-hidden="true">{inWatchlist ? '★' : '☆'}</span>
        </button>
      </div>
    </article>
  );
}

// Assignment Requirement:
// React.memo - character cards render inside large grids; memoizing prevents
// every card from re-rendering when e.g. only the pagination state changes.
export const CharacterCard = memo(CharacterCardComponent);
