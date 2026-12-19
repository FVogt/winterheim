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

export const PAPA_CHARACTER: CharacterDefinition = {
  id: 'papa',
  displayName: 'Papa',
  imageSrc: publicUrl('characters/papa.png'),
  position: 'center',
};

export const SCHWESTER_CHARACTER: CharacterDefinition = {
  id: 'schwester',
  displayName: 'Schwester',
  imageSrc: publicUrl('characters/Schwester.png'),
  position: 'center',
};

export const DETECTIVE_CHARACTER: CharacterDefinition = {
  id: 'detective',
  displayName: 'Meisterdetektiv',
  imageSrc: publicUrl('characters/Bester_Freund.png'),
  position: 'center',
};

export const BRUDER_CHARACTER: CharacterDefinition = {
  id: 'bruder',
  displayName: 'Bruder',
  imageSrc: publicUrl('characters/Bruder.png'),
  position: 'center',
};

export const WIRT_CHARACTER: CharacterDefinition = {
  id: 'wirt',
  displayName: 'Wirt',
  imageSrc: publicUrl('characters/Wirt.png'),
  position: 'center',
};

export const KOECHIN_CHARACTER: CharacterDefinition = {
  id: 'koechin',
  displayName: 'Köchin',
  imageSrc: publicUrl('characters/Köchin.png'),
  position: 'center',
};

export const BESTE_FREUNDIN_CHARACTER: CharacterDefinition = {
  id: 'beste-freundin',
  displayName: 'Beste Freundin',
  imageSrc: publicUrl('characters/Beste_Freundin.png'),
  position: 'center',
};

/** Exploration sprite; also used at reduced scale in the E6 farewell dialogue. */
export const HUND_CHARACTER: CharacterDefinition = {
  id: 'hund',
  displayName: 'Hund',
  imageSrc: publicUrl('characters/Hund.png'),
  position: 'center',
};

export const FREUND_CHARACTER: CharacterDefinition = {
  id: 'freund',
  displayName: 'Freund',
  imageSrc: publicUrl('characters/Freund.png'),
  position: 'center',
};

export const CHARACTERS: Record<string, CharacterDefinition> = {
  mama: MAMA_CHARACTER,
  papa: PAPA_CHARACTER,
  schwester: SCHWESTER_CHARACTER,
  detective: DETECTIVE_CHARACTER,
  bruder: BRUDER_CHARACTER,
  wirt: WIRT_CHARACTER,
  koechin: KOECHIN_CHARACTER,
  'beste-freundin': BESTE_FREUNDIN_CHARACTER,
  hund: HUND_CHARACTER,
  freund: FREUND_CHARACTER,
};
