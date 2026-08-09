import { useState } from 'react';
import { CharacterPicker } from '../components/character/CharacterPicker';
import { StatusBadge } from '../components/common/StatusBadge';
import { EmptyState } from '../components/common/EmptyState';
import { useExpensiveCache } from '../hooks/useExpensiveCache';

const ROWS = [
  { key: 'status', label: 'Status', render: (c) => <StatusBadge status={c.status} /> },
  { key: 'species', label: 'Species', render: (c) => c.species || 'Unknown' },
  { key: 'gender', label: 'Gender', render: (c) => c.gender || 'Unknown' },
  { key: 'origin', label: 'Origin', render: (c) => c.origin?.name || 'Unknown' },
  { key: 'location', label: 'Location', render: (c) => c.location?.name || 'Unknown' },
  { key: 'episodes', label: 'Episodes', render: (c) => c.episode?.length ?? 0 },
];

function rawValue(character, key) {
  if (key === 'origin') return character.origin?.name;
  if (key === 'location') return character.location?.name;
  if (key === 'episodes') return character.episode?.length;
  return character[key];
}

export function Compare() {
  const [characterA, setCharacterA] = useState(null);
  const [characterB, setCharacterB] = useState(null);

  const bothSelected = Boolean(characterA && characterB);

  // Assignment Requirement: useMemo (via useExpensiveCache) - only recompute
  // which attributes differ when the actual selected characters change.
  const differenceMap = useExpensiveCache(() => {
    if (!bothSelected) return {};
    return ROWS.reduce((acc, row) => {
      acc[row.key] = rawValue(characterA, row.key) !== rawValue(characterB, row.key);
      return acc;
    }, {});
  }, [characterA, characterB, bothSelected]);

  return (
    <div className="page compare-page">
      <div className="page__header">
        <div>
          <h2 className="page__heading">Compare Characters</h2>
          <p className="page__subheading">Select two characters to compare them side by side.</p>
        </div>
      </div>

      <div className="compare-pickers">
        <CharacterPicker
          label="Character A"
          selectedCharacter={characterA}
          onSelect={setCharacterA}
          onClear={() => setCharacterA(null)}
        />
        <div className="compare-pickers__divider" aria-hidden="true">
          VS
        </div>
        <CharacterPicker
          label="Character B"
          selectedCharacter={characterB}
          onSelect={setCharacterB}
          onClear={() => setCharacterB(null)}
        />
      </div>

      {!bothSelected ? (
        <EmptyState
          icon="🔀"
          title="Pick two characters"
          message="Search and select a character on each side to see a full comparison."
        />
      ) : (
        <div className="compare-table-wrapper">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Attribute</th>
                <th scope="col">
                  <div className="compare-table__character">
                    <img src={characterA.image} alt={characterA.name} />
                    <span>{characterA.name}</span>
                  </div>
                </th>
                <th scope="col">
                  <div className="compare-table__character">
                    <img src={characterB.image} alt={characterB.name} />
                    <span>{characterB.name}</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.key} className={differenceMap[row.key] ? 'is-different' : ''}>
                  <th scope="row">{row.label}</th>
                  <td>{row.render(characterA)}</td>
                  <td>{row.render(characterB)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
