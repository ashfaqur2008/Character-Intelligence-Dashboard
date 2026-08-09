import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacter';
import { useEpisodesByIds } from '../hooks/useEpisodesByIds';
import { useCharacters } from '../hooks/useCharacters';
import { useWatchlist } from '../contexts/WatchlistContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';
import { QueryInspector } from '../components/common/QueryInspector';
import { CharacterCard } from '../components/character/CharacterCard';
import { extractIdsFromUrls } from '../utils/extractId';
import { formatDate } from '../utils/formatDate';

export function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  const isValidId = /^\d+$/.test(id || '');

  // Assignment Requirement: React Query cache - character detail lookup
  const characterQuery = useCharacter(isValidId ? id : null);
  const character = characterQuery.data;

  const episodeIds = useMemo(
    () => extractIdsFromUrls(character?.episode ?? []),
    [character?.episode]
  );
  const episodesQuery = useEpisodesByIds(episodeIds);

  const relatedFilters = useMemo(
    () => ({ species: character?.species || 'all', page: 1 }),
    [character?.species]
  );
  const relatedQuery = useCharacters(character ? relatedFilters : { page: 1, species: 'all' });
  const relatedCharacters = useMemo(
    () => (relatedQuery.data?.results ?? []).filter((c) => c.id !== character?.id).slice(0, 4),
    [relatedQuery.data, character?.id]
  );

  if (!isValidId) {
    return (
      <div className="page">
        <ErrorState
          title="Invalid character ID"
          message={`"${id}" is not a valid character identifier. IDs must be numeric.`}
        />
        <button type="button" className="btn btn--secondary" onClick={() => navigate('/characters')}>
          ← Back to Characters
        </button>
      </div>
    );
  }

  if (characterQuery.isLoading) {
    return (
      <div className="page">
        <LoadingSpinner label="Loading character…" size="lg" />
      </div>
    );
  }

  if (characterQuery.isError) {
    const is404 = characterQuery.error?.status === 404;
    return (
      <div className="page">
        <ErrorState
          title={is404 ? 'Character not found' : 'Failed to load character'}
          message={
            is404
              ? `No character exists with ID ${id}.`
              : characterQuery.error?.message || 'Please try again.'
          }
          onRetry={is404 ? undefined : () => characterQuery.refetch()}
        />
        <Link className="btn btn--secondary" to="/characters">
          ← Back to Characters
        </Link>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(character.id);

  return (
    <div className="page character-detail-page">
      <Link className="back-link" to="/characters">
        ← Back to Characters
      </Link>

      <div className="character-detail">
        <div className="character-detail__media">
          <img src={character.image} alt={character.name} />
        </div>

        <div className="character-detail__info">
          <div className="character-detail__title-row">
            <h2>{character.name}</h2>
            <StatusBadge status={character.status} />
          </div>

          <dl className="character-detail__facts">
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
            <div>
              <dt>Last Known Location</dt>
              <dd>{character.location?.name || 'Unknown'}</dd>
            </div>
            <div>
              <dt>Episode Count</dt>
              <dd>{character.episode?.length ?? 0}</dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{formatDate(character.created)}</dd>
            </div>
          </dl>

          <button
            type="button"
            className={`btn ${inWatchlist ? 'btn--danger' : 'btn--primary'}`}
            onClick={() => toggleWatchlist(character.id)}
            aria-pressed={inWatchlist}
          >
            {inWatchlist ? '★ Remove from Watchlist' : '☆ Add to Watchlist'}
          </button>
        </div>
      </div>

      <section className="panel">
        <h3>Episodes ({character.episode?.length ?? 0})</h3>
        {episodesQuery.isLoading && <LoadingSpinner label="Loading episodes…" />}
        {episodesQuery.isError && (
          <ErrorState title="Could not load episodes" onRetry={() => episodesQuery.refetch()} />
        )}
        {episodesQuery.data && episodesQuery.data.length > 0 && (
          <ul className="episode-list">
            {episodesQuery.data.map((episode) => (
              <li key={episode.id} className="episode-list__item">
                <span className="episode-list__code">{episode.episode}</span>
                <span className="episode-list__name">{episode.name}</span>
                <span className="episode-list__date">{episode.air_date}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h3>Related Characters</h3>
        <p className="panel__hint">Other characters who share the “{character.species}” species.</p>
        {relatedQuery.isLoading && <LoadingSpinner label="Finding related characters…" />}
        {relatedCharacters.length > 0 ? (
          <div className="character-grid character-grid--compact">
            {relatedCharacters.map((related) => (
              <CharacterCard key={related.id} character={related} />
            ))}
          </div>
        ) : (
          !relatedQuery.isLoading && <EmptyState icon="🧬" title="No related characters found" />
        )}
      </section>

      <QueryInspector query={characterQuery} label="Query Inspector — Character" />
    </div>
  );
}
