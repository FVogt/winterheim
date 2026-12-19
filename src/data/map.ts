import type { ProgressFlags } from '../game/types';
import type { SceneId } from './scenes';

export type MapLocationId =
  | 'start-cabin'
  | 'village-square'
  | 'bakery'
  | 'clockmaker-workshop'
  | 'post-office'
  | 'detective-office'
  | 'gym'
  | 'wood-storage'
  | 'tavern'
  | 'cafe'
  | 'clock-tower';

/**
 * Chapter 3 tavern and café access — either gate unlocks both independently.
 * Visiting one location is not required for the other.
 */
export function isTavernUnlocked(flags: ProgressFlags): boolean {
  return flags.photoShownToSchwester || flags.assembledLetterInspected;
}

export type MapLocationDefinition = {
  id: MapLocationId;
  label: string;
  /**
   * Optional compact lines for the map plaque. When omitted, `label` is shown
   * as a single wrapping string.
   */
  labelLines?: [string, string] | [string, string, string];
  /** Percentage position on the map illustration (0–100). */
  x: number;
  y: number;
  /**
   * Where the name plaque sits relative to the marker icon.
   * Bottom-edge markers use `above` so labels stay inside the canvas.
   */
  plaquePosition?: 'above' | 'below';
  /** Linked playable scene, if any. */
  sceneId: SceneId | null;
  lockedMessage: string;
  /** Whether the location is currently travelable. */
  isAccessible: (flags: ProgressFlags) => boolean;
  /** Whether the marker should appear on the map at all. */
  isVisible: (flags: ProgressFlags) => boolean;
};

/**
 * Public navigation map catalog.
 * Positions are tuned for the full late-game set without overlapping plaques.
 * Route art in MapOverlay follows cabin → square → bakery and square → tower.
 */
export const MAP_LOCATIONS: MapLocationDefinition[] = [
  {
    id: 'start-cabin',
    label: 'Starthütte',
    x: 16,
    y: 78,
    plaquePosition: 'above',
    sceneId: 'start-cabin',
    lockedMessage: 'Die Starthütte ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.cabinCompleted,
    isVisible: () => true,
  },
  {
    id: 'village-square',
    label: 'Dorfplatz',
    x: 48,
    y: 40,
    sceneId: 'village-square',
    lockedMessage: 'Der Dorfplatz ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.cabinCompleted,
    isVisible: () => true,
  },
  {
    id: 'bakery',
    label: 'Weihnachtsbäckerei',
    labelLines: ['Weihnachts-', 'bäckerei'],
    x: 16,
    y: 20,
    sceneId: 'bakery',
    lockedMessage: 'Die Weihnachtsbäckerei ist noch verschlossen.',
    isAccessible: (flags) => flags.bakeryUnlocked,
    isVisible: () => true,
  },
  {
    id: 'clockmaker-workshop',
    label: 'Uhrmacherwerkstatt',
    labelLines: ['Uhrmacher-', 'werkstatt'],
    x: 82,
    y: 36,
    sceneId: 'clockmaker-workshop',
    lockedMessage: 'Die Uhrmacherwerkstatt ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.workshopUnlocked,
    isVisible: (flags) => flags.workshopUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'post-office',
    label: 'Postamt',
    x: 48,
    y: 18,
    sceneId: 'post-office',
    lockedMessage: 'Das Postamt ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.postOfficeUnlocked,
    isVisible: (flags) => flags.postOfficeUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'detective-office',
    label: 'Meisterdetektei',
    labelLines: ['Meister-', 'detektei'],
    x: 84,
    y: 56,
    sceneId: 'detective-office',
    lockedMessage: 'Die Meisterdetektei ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.detectiveOfficeUnlocked,
    isVisible: (flags) =>
      flags.detectiveOfficeUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'gym',
    label: 'Fitnessstudio',
    labelLines: ['Fitness-', 'studio'],
    x: 18,
    y: 56,
    sceneId: 'gym',
    lockedMessage: 'Das Fitnessstudio ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.gymUnlocked,
    isVisible: (flags) => flags.gymUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'wood-storage',
    label: 'Holzlager',
    x: 12,
    y: 38,
    sceneId: 'wood-storage',
    lockedMessage: 'Das Holzlager ist noch nicht freigeschaltet.',
    isAccessible: (flags) =>
      flags.routeReconstructionSolved || flags.discoveredHolzlagerDestination,
    isVisible: (flags) =>
      flags.routeReconstructionSolved || flags.discoveredHolzlagerDestination,
  },
  {
    id: 'tavern',
    label: 'Gasthaus zum letzten Schluck',
    labelLines: ['Gasthaus zum', 'letzten Schluck'],
    x: 46,
    y: 70,
    plaquePosition: 'above',
    sceneId: 'tavern',
    lockedMessage: 'Das Gasthaus ist noch nicht freigeschaltet.',
    isAccessible: (flags) => isTavernUnlocked(flags),
    isVisible: (flags) => isTavernUnlocked(flags),
  },
  {
    id: 'cafe',
    label: 'Weihnachtscafé',
    labelLines: ['Weihnachts-', 'café'],
    x: 80,
    y: 80,
    plaquePosition: 'above',
    sceneId: 'cafe',
    lockedMessage: 'Das Weihnachtscafé ist noch nicht freigeschaltet.',
    isAccessible: (flags) => isTavernUnlocked(flags),
    isVisible: (flags) => isTavernUnlocked(flags),
  },
  {
    id: 'clock-tower',
    label: 'Glockenturm',
    x: 80,
    y: 16,
    sceneId: 'clock-tower',
    lockedMessage: 'Der Glockenturm lässt sich noch nicht betreten.',
    isAccessible: (flags) => flags.clockTowerEntered,
    isVisible: () => true,
  },
];

export function getVisibleMapLocations(
  flags: ProgressFlags,
): MapLocationDefinition[] {
  return MAP_LOCATIONS.filter((location) => location.isVisible(flags));
}
