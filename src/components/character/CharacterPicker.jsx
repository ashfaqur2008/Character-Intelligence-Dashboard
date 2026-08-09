import { useState } from 'react';
import { useCharacters } from '../../hooks/useCharacters';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { DEBOUNCE_DELAY_MS } from '../../utils/constants';

// A lightweight search-to-select control used by the Compare page. Every
// suggestion comes straight from a live (debounced, cached) React Query
// character search - nothing is hardcoded.
export function CharacterPicker({ label, selectedCharacter, onSelect, onClear }) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, DEBOUNCE_DELAY_MS);

  const { data, isLoading, isFetching } = useCharacters(
    debouncedQuery ? { name: debouncedQuery, page: 1 } : { page: 1, name: '' }
  );

  const suggestions = debouncedQuery ? (data?.results ?? []).slice(0, 6) : [];

  if (selectedCharacter) {
    return (
      <div className="character-picker character-picker--selected">
        <img src={selectedCharacter.image} alt={selectedCharacter.name} />
        <div>
          <p className="character-picker__name">{selectedCharacter.name}</p>
          <p className="character-picker__species">{selectedCharacter.species}</p>
        </div>
        <button type="button" className="btn btn--icon" onClick={onClear} aria-label={`Clear ${label} selection`}>
          ✕
        </button>
      </div>
    );
  }

  return (
    <div className="character-picker">
      <label htmlFor={`picker-${label}`} className="character-picker__label">
        {label}
      </label>
      <input
        id={`picker-${label}`}
        type="search"
        placeholder="Search for a character…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoComplete="off"
      />
      {debouncedQuery && (
        <ul className="character-picker__suggestions">
          {isLoading || isFetching ? (
            <li className="character-picker__hint">Searching…</li>
          ) : suggestions.length === 0 ? (
            <li className="character-picker__hint">No matches found</li>
          ) : (
            suggestions.map((character) => (
              <li key={character.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(character);
                    setQuery('');
                  }}
                >
                  <img src={character.image} alt="" aria-hidden="true" />
                  <span>{character.name}</span>
                  <span className="character-picker__meta">{character.species}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
