import type { ProgressFlags } from '../game/types';
import type { SceneId } from './scenes';

/**
 * Optional tap target inside a character sprite, as % of the rendered sprite box.
 * Used when transparent PNG padding would otherwise create an oversized hit area.
 */
export type CharacterHitbox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

/**
 * Placement of a character sprite inside a scene illustration.
 * Coordinates are percentages of the rendered background image (0–100),
 * independent of letterboxing. The visual anchor is the bottom-center of the sprite.
 * By default the interactive hitbox matches the rendered sprite; optional `hitbox`
 * shrinks the tap target without changing visual size or placement.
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
  /** Optional tighter tap target relative to the sprite box. */
  hitbox?: CharacterHitbox;
  /** Optional visibility gate based on existing progression flags. */
  isVisible?: (flags: ProgressFlags) => boolean;
  /** Soft ellipse under the paws; used for grounded floor placements. */
  contactShadow?: boolean;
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
    // Wide transparent PNG; keep taps on the body and clear of the recipe book.
    hitbox: { left: 45, top: 5, width: 46, height: 92 },
    label: 'Mama',
    inspectionText: 'Das gibt\'s doch nicht. Das ist tatsächlich deine Mama!',
  },
  {
    id: 'papa',
    characterId: 'papa',
    sceneId: 'clockmaker-workshop',
    // Feet-anchored on the free wooden floor to the right of the desk.
    x: 81,
    y: 97,
    heightPercent: 57,
    // Transparent PNG padding is large; limit taps to head/torso/upper legs.
    hitbox: { left: 30, top: 4, width: 40, height: 74 },
    label: 'Papa',
    inspectionText:
      'Papa steht zwischen seinen Bauplänen und Ordnern. Natürlich ist wieder alles fein säuberlich ausgedruckt und abgeheftet.',
  },
  {
    id: 'schwester',
    characterId: 'schwester',
    sceneId: 'post-office',
    // Free wooden floor, further right; full body visible, clear of torn letter.
    x: 87,
    y: 99,
    heightPercent: 56,
    // Body hit starts right of the torn letter so counter taps stay reachable.
    hitbox: { left: 48, top: 4, width: 38, height: 88 },
    label: 'Schwester',
    inspectionText:
      'Na schau mal einer an. Deine Schwester hat hier tatsächlich einen eigenen Arbeitsplatz.',
  },
  {
    id: 'detective',
    characterId: 'detective',
    sceneId: 'detective-office',
    // Right floor/rug; shifted left so the opaque body stays inside the image.
    // Sprite is 1024×1536 like the scene, so box width% ≈ heightPercent.
    x: 79,
    y: 97,
    heightPercent: 61,
    // Coat + boots; cut wide transparent PNG margins.
    hitbox: { left: 20, top: 2, width: 54, height: 94 },
    label: 'Meisterdetektiv',
    inspectionText:
      'Da steht er also. Der wahrscheinlich einzige selbsternannte Meisterdetektiv der Welt.',
  },
  {
    id: 'bruder',
    characterId: 'bruder',
    sceneId: 'gym',
    // Open rubber-mat floor on the right; clear of shoe/mirror/leash cluster.
    x: 85,
    y: 97,
    heightPercent: 61,
    // Tight body+boots hitbox; cut transparent PNG margins.
    hitbox: { left: 28, top: 2, width: 42, height: 93 },
    label: 'Bruder',
    inspectionText:
      'Natürlich findest du deinen Bruder zwischen Hanteln und Trainingsgeräten. Wo auch sonst?',
  },
  {
    id: 'beste-freundin',
    characterId: 'beste-freundin',
    sceneId: 'cafe',
    // Central open floor; PNG feet sit left of box center, so x is biased right of 52%.
    x: 60,
    y: 88,
    heightPercent: 52,
    contactShadow: true,
    // Opaque body; keep seating-area and cake-counter taps reachable.
    hitbox: { left: 18, top: 2, width: 50, height: 88 },
    label: 'Beste Freundin',
    inspectionText:
      'Deine beste Freundin – und offenbar die Königin dieses Cafés.',
  },
  {
    id: 'wirt',
    characterId: 'wirt',
    sceneId: 'tavern',
    // Foreground right floorboards; PNG feet sit left of box center, so x is biased right.
    x: 82,
    y: 97,
    heightPercent: 42,
    // Opaque torso/legs (body is left-of-center in the PNG); keep floor gap clear.
    hitbox: { left: 18, top: 2, width: 50, height: 76 },
    label: 'Wirt',
    inspectionText:
      'Der Wirt lehnt gemütlich am Tresen, als wäre Feierabend sein Dauerzustand.',
  },
  {
    id: 'koechin',
    characterId: 'koechin',
    sceneId: 'tavern',
    // Left mid-ground open floor in front of the seating furniture; smaller for depth.
    x: 36,
    y: 79,
    heightPercent: 35,
    // Body hitbox; keep seating, window sill, left barrel, and floor gap reachable.
    hitbox: { left: 16, top: 2, width: 50, height: 80 },
    label: 'Köchin',
    inspectionText:
      'Die Köchin des Gasthauses. Wenn sie genauso gut kocht wie daheim, werde ich hier wohl öfter vorbeischauen.',
  },
  {
    id: 'hideout-dog-guarding',
    characterId: 'hund',
    sceneId: 'wood-storage',
    // Sitting on the red blanket, visually blocking package/key/frame.
    // Sized to the seated sprite on the blanket (not the full shelf height).
    x: 49,
    y: 70,
    heightPercent: 28,
    // Hund.png opaque body ~10–95% × 6–93%; keep the tap target on that mass.
    hitbox: { left: 14, top: 6, width: 70, height: 88 },
    label: 'Hund',
    inspectionText:
      'SAMMYYYY!\n\nSammy flippt völlig aus und springt vor Freude an dir hoch.\n\nNa toll, diesmal hat er nicht nur deinen Schuh geklaut. Seine gesammelten Schätze will er dir offensichtlich nicht freiwillig überlassen.',
    isVisible: (flags) => !flags.dogDistracted,
  },
  {
    id: 'hideout-dog-distracted',
    characterId: 'hund',
    sceneId: 'wood-storage',
    // Foreground paw-trail floor; ~22% taller than guarding (28) for near-camera scale.
    // Feet stay at y; height grows upward via translate(-50%, -100%).
    x: 34,
    y: 97,
    heightPercent: 34,
    // Same relative tap target on the sprite box (scales with heightPercent).
    hitbox: { left: 14, top: 6, width: 70, height: 88 },
    contactShadow: true,
    label: 'Hund',
    inspectionText:
      'Sammy ist beschäftigt. Ein seltener Moment, in dem du tatsächlich mal etwas erledigen kannst, ohne dass er an dir hochspringt.',
    isVisible: (flags) => flags.dogDistracted,
  },
  {
    id: 'freund',
    characterId: 'freund',
    sceneId: 'clock-tower',
    // Slightly right of center on the foreground carpet; clear of exit/desk.
    x: 62,
    y: 96,
    heightPercent: 58,
    contactShadow: true,
    // Opaque body; keep mechanism, pendulum, workbench and doorway tappable.
    hitbox: { left: 28, top: 2, width: 42, height: 94 },
    label: 'Freund',
    inspectionText: 'Da steht er. Endlich.',
    isVisible: (flags) => flags.chapter4TransitionSeen,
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
