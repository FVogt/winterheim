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
  /** Percentage position on the map illustration (0–100). */
  x: number;
  y: number;
  /** Linked playable scene, if any. */
  sceneId: SceneId | null;
  lockedMessage: string;
  /** Whether the location is currently travelable. */
  isAccessible: (flags: ProgressFlags) => boolean;
  /** Whether the marker should appear on the map at all. */
  isVisible: (flags: ProgressFlags) => boolean;
};

/**
 * Extensible map location catalog.
 * Add new entries here when more places become available.
 */
export const MAP_LOCATIONS: MapLocationDefinition[] = [
  {
    id: 'start-cabin',
    label: 'Starthütte',
    x: 22,
    y: 72,
    sceneId: 'start-cabin',
    lockedMessage: 'Die Starthütte ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.cabinCompleted,
    isVisible: () => true,
  },
  {
    id: 'village-square',
    label: 'Dorfplatz',
    x: 50,
    y: 48,
    sceneId: 'village-square',
    lockedMessage: 'Der Dorfplatz ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.cabinCompleted,
    isVisible: () => true,
  },
  {
    id: 'bakery',
    label: 'Weihnachtsbäckerei',
    x: 28,
    y: 28,
    sceneId: 'bakery',
    lockedMessage: 'Die Weihnachtsbäckerei ist noch verschlossen.',
    isAccessible: (flags) => flags.bakeryUnlocked,
    isVisible: () => true,
  },
  {
    id: 'clockmaker-workshop',
    label: 'Uhrmacherwerkstatt',
    x: 68,
    y: 42,
    sceneId: 'clockmaker-workshop',
    lockedMessage: 'Die Uhrmacherwerkstatt ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.workshopUnlocked,
    isVisible: (flags) => flags.workshopUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'post-office',
    label: 'Postamt',
    x: 52,
    y: 30,
    sceneId: 'post-office',
    lockedMessage: 'Das Postamt ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.postOfficeUnlocked,
    isVisible: (flags) => flags.postOfficeUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'detective-office',
    label: 'Meisterdetektei',
    x: 78,
    y: 58,
    sceneId: 'detective-office',
    lockedMessage: 'Die Meisterdetektei ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.detectiveOfficeUnlocked,
    isVisible: (flags) =>
      flags.detectiveOfficeUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'gym',
    label: 'Fitnessstudio',
    x: 36,
    y: 58,
    sceneId: 'gym',
    lockedMessage: 'Das Fitnessstudio ist noch nicht freigeschaltet.',
    isAccessible: (flags) => flags.gymUnlocked,
    isVisible: (flags) => flags.gymUnlocked || flags.chapter1TransitionSeen,
  },
  {
    id: 'wood-storage',
    label: 'Holzlager',
    x: 18,
    y: 48,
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
    x: 58,
    y: 68,
    sceneId: 'tavern',
    lockedMessage: 'Das Gasthaus ist noch nicht freigeschaltet.',
    isAccessible: (flags) => isTavernUnlocked(flags),
    isVisible: (flags) => isTavernUnlocked(flags),
  },
  {
    id: 'cafe',
    label: 'Weihnachtscafé',
    x: 42,
    y: 75,
    sceneId: 'cafe',
    lockedMessage: 'Das Weihnachtscafé ist noch nicht freigeschaltet.',
    isAccessible: (flags) => isTavernUnlocked(flags),
    isVisible: (flags) => isTavernUnlocked(flags),
  },
  {
    id: 'clock-tower',
    label: 'Glockenturm',
    x: 74,
    y: 24,
    sceneId: null,
    lockedMessage: 'Der Glockenturm lässt sich noch nicht betreten.',
    isAccessible: () => false,
    isVisible: () => true,
  },
];

export function getVisibleMapLocations(
  flags: ProgressFlags,
): MapLocationDefinition[] {
  return MAP_LOCATIONS.filter((location) => location.isVisible(flags));
}
