import type { ProgressFlags } from '../game/types';
import type { SceneId } from './scenes';

/**
 * Placement of a character sprite inside a scene illustration.
 * Coordinates are percentages of the rendered background image (0–100),
 * independent of letterboxing. The visual anchor is the bottom-center of the sprite.
 * The interactive hitbox is the rendered sprite element itself.
 */
export type SceneCharacterPlacement = {
  /** Unique placement id; also used as the interaction target id. */
  id: string;
  characterId: string;
  sceneId: SceneId;
  /** Horizontal visual foot anchor as % of illustration width. */
  x: number;
  /** Vertical visual foot anchor as % of illustration height. */
  y: number;
  /** Visual sprite height as % of illustration height. */
  heightPercent: number;
  label: string;
  inspectionText: string;
  /** Optional visibility gate based on existing progression flags. */
  isVisible?: (flags: ProgressFlags) => boolean;
};

export const SCENE_CHARACTER_PLACEMENTS: SceneCharacterPlacement[] = [
  {
    id: 'mama',
    characterId: 'mama',
    sceneId: 'bakery',
    // Visual placement (unchanged): lower-right, feet-anchored.
    x: 85,
    y: 97,
    heightPercent: 58,
    label: 'Mama',
    inspectionText: 'Das gibt\'s doch nicht. Das ist tatsächlich deine Mama!',
  },
];

export function getVisibleCharacterPlacements(
  sceneId: string,
  flags: ProgressFlags,
): SceneCharacterPlacement[] {
  return SCENE_CHARACTER_PLACEMENTS.filter((placement) => {
    if (placement.sceneId !== sceneId) {
      return false;
    }

    return placement.isVisible?.(flags) ?? true;
  });
}

export function getCharacterPlacementById(
  sceneId: string,
  placementId: string,
): SceneCharacterPlacement | undefined {
  return SCENE_CHARACTER_PLACEMENTS.find(
    (placement) =>
      placement.sceneId === sceneId && placement.id === placementId,
  );
}
