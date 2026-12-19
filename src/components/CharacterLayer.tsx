import type { CharacterDefinition } from '../data/characters';

type CharacterLayerProps = {
  character: CharacterDefinition;
};

export function CharacterLayer({ character }: CharacterLayerProps) {
  const idClass =
    character.id === 'hund' ? 'character-layer--hund' : '';

  return (
    <div
      className={[
        'character-layer',
        `character-layer--${character.position}`,
        idClass,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      <img
        className="character-layer__figure"
        src={character.imageSrc}
        alt=""
        draggable={false}
      />
    </div>
  );
}
