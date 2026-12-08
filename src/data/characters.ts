import { publicUrl } from '../assets/publicUrl';

export type CharacterPosition = 'left' | 'center' | 'right';

export type CharacterDefinition = {
  id: string;
  displayName: string;
  imageSrc: string;
  position: CharacterPosition;
};

export const MAMA_CHARACTER: CharacterDefinition = {
  id: 'mama',
  displayName: 'Mama',
  imageSrc: publicUrl('characters/mama.png'),
  position: 'center',
};

export const CHARACTERS: Record<string, CharacterDefinition> = {
  mama: MAMA_CHARACTER,
};
