import { useCallback } from 'react';
import { STATUS_OPTIONS, GENDER_OPTIONS, SPECIES_OPTIONS } from '../../utils/constants';

export function CharacterFilters({ searchInput, onSearchChange, filters, onFilterChange }) {
  // Assignment Requirement: useCallback - stable change handler passed to
  // multiple <select> elements so they don't each need their own closure.
  const handleSelectChange = useCallback(
    (key) => (event) => onFilterChange(key, event.target.value),
    [onFilterChange]
  );

  return (
    <div className="character-filters">
      <div className="character-filters__search">
        <label htmlFor="character-search" className="sr-only">
          Search characters by name
        </label>
        <span className="character-filters__search-icon" aria-hidden="true">
          🔍
        </span>
        <input
          id="character-search"
          type="search"
          placeholder="Search characters by name…"
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="character-filters__selects">
        <label className="character-filters__field">
          <span>Status</span>
          <select value={filters.status} onChange={handleSelectChange('status')}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="character-filters__field">
          <span>Species</span>
          <select value={filters.species} onChange={handleSelectChange('species')}>
            {SPECIES_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="character-filters__field">
          <span>Gender</span>
          <select value={filters.gender} onChange={handleSelectChange('gender')}>
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
