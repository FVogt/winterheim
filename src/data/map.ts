import type { ProgressFlags } from '../game/types';
import type { SceneId } from './scenes';

export type MapLocationId =
  | 'start-cabin'
  | 'village-square'
  | 'bakery'
  | 'clock-tower';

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
