import type { CharacterDefinition } from '../data/characters';

type CharacterLayerProps = {
  character: CharacterDefinition;
};

export function CharacterLayer({ character }: CharacterLayerProps) {
  return (
    <div
      className={`character-layer character-layer--${character.position}`}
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
