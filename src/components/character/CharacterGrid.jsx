import { CharacterCard } from './CharacterCard';
import { CardSkeleton } from '../common/LoadingSpinner';

export function CharacterGrid({ characters, isLoading, skeletonCount = 8 }) {
  if (isLoading) {
    return (
      <div className="character-grid">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <CardSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="character-grid">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}
