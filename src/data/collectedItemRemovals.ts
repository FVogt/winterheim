import { publicUrl } from '../assets/publicUrl';
import type { ProgressFlags } from '../game/types';
import type { SceneId } from './scenes';
import type { HotspotRect } from './types';

/**
 * One localized PNG patch overlaid on the scene background when visibility
 * conditions pass (collected-item removal or alternate object state).
 * Rectangle is scene-illustration % (same space as hotspots).
 *
 * Visibility: every `requireTrue` / shorthand `flag` must be true, and every
 * `requireFalse` must be false. Existing single-`flag` entries stay valid.
 */
export type CollectedItemRemovalPatch = {
  id: string;
  patchSrc: string;
  rect: HotspotRect;
  /** Shorthand: flag must be true (merged with requireTrue). */
  flag?: keyof ProgressFlags;
  /** All listed flags must be true. */
  requireTrue?: readonly (keyof ProgressFlags)[];
  /** All listed flags must be false. */
  requireFalse?: readonly (keyof ProgressFlags)[];
};

export type CollectedItemRemovalsConfig = {
  sceneId: SceneId;
  patches: readonly CollectedItemRemovalPatch[];
};

/** True when the patch should be drawn for the current progress flags. */
export function isCollectedItemRemovalVisible(
  patch: CollectedItemRemovalPatch,
  flags: ProgressFlags,
): boolean {
  const mustTrue: (keyof ProgressFlags)[] = [
    ...(patch.flag ? [patch.flag] : []),
    ...(patch.requireTrue ?? []),
  ];
  const mustFalse = patch.requireFalse ?? [];

  if (mustTrue.length === 0 && mustFalse.length === 0) {
    return false;
  }

  return (
    mustTrue.every((key) => flags[key] === true) &&
    mustFalse.every((key) => flags[key] === false)
  );
}

/**
 * Scene-specific background cover patches (removal / alternate states).
 * Array order within a scene = paint order (later patches above earlier).
 * Renderer: CollectedItemRemovals.tsx — below ambient effects, above art.
 */
export const COLLECTED_ITEM_REMOVALS_CONFIGS: readonly CollectedItemRemovalsConfig[] =
  [
    // ---------------------------------------------------------------------
    // Starting cabin — drawer, chest, crank states. Background 1024×1536.
    // ---------------------------------------------------------------------
    {
      sceneId: 'start-cabin',
      patches: [
        {
          id: 'cabin-drawer-open',
          patchSrc: publicUrl('scenes/cabin-drawer-open-patch.png'),
          // Asset 209×120 at pixel (292, 609)
          rect: {
            x: 28.515625,
            y: 39.6484375,
            width: 20.41015625,
            height: 7.8125,
          },
          flag: 'deskUnlocked',
        },
        {
          id: 'cabin-chest-open',
          patchSrc: publicUrl('scenes/cabin-chest-open-patch.png'),
          // Asset 329×310 at pixel (695, 835)
          rect: {
            x: 67.87109375,
            y: 54.3619791667,
            width: 32.12890625,
            height: 20.1822916667,
          },
          flag: 'chestSolved',
        },
        {
          id: 'cabin-crank-in-chest',
          patchSrc: publicUrl('scenes/cabin-crank-in-chest.png'),
          // Asset 144×61 at pixel (807, 953) — above open-chest patch
          rect: {
            x: 78.80859375,
            y: 62.0442708333,
            width: 14.0625,
            height: 3.9713541667,
          },
          requireTrue: ['chestSolved'],
          requireFalse: ['crankTaken'],
        },
        {
          id: 'cabin-crank-installed',
          patchSrc: publicUrl('scenes/cabin-crank-installed.png'),
          // Asset 89×72 at pixel (871, 790) — above chest; clear of window glow
          rect: {
            x: 85.05859375,
            y: 51.4322916667,
            width: 8.69140625,
            height: 4.6875,
          },
          flag: 'villageActivated',
        },
      ],
    },
    // ---------------------------------------------------------------------
    // Clockmaker workshop — magnet + screwdriver. Background 1024×1536.
    // Patch PNGs are authored at exact pixel placements (not hotspot rects).
    // ---------------------------------------------------------------------
    {
      sceneId: 'clockmaker-workshop',
      patches: [
        {
          id: 'workshop-magnet',
          patchSrc: publicUrl('scenes/workshop-magnet-removed.png'),
          // Asset 110×65 at pixel (415, 780)
          rect: {
            x: 40.52734375,
            y: 50.78125,
            width: 10.7421875,
            height: 4.2317708333,
          },
          flag: 'workshopMagnetTaken',
        },
        {
          id: 'workshop-screwdriver',
          patchSrc: publicUrl('scenes/workshop-screwdriver-removed.png'),
          // Asset 177×78 at pixel (483, 783)
          rect: {
            x: 47.16796875,
            y: 50.9765625,
            width: 17.28515625,
            height: 5.078125,
          },
          flag: 'screwdriverTaken',
        },
      ],
    },
    // ---------------------------------------------------------------------
    // Post office — package string + letter half. Background 1024×1536.
    // ---------------------------------------------------------------------
    {
      sceneId: 'post-office',
      patches: [
        {
          id: 'post-office-string',
          patchSrc: publicUrl('scenes/post-office-string-removed.png'),
          // Asset 126×126 at pixel (610, 699)
          rect: {
            x: 59.5703125,
            y: 45.5078125,
            width: 12.3046875,
            height: 8.203125,
          },
          flag: 'packageStringTaken',
        },
        {
          id: 'post-office-letter-half',
          patchSrc: publicUrl('scenes/post-office-letter-removed.png'),
          // Asset 137×87 at pixel (741, 731)
          rect: {
            x: 72.36328125,
            y: 47.5911458333,
            width: 13.37890625,
            height: 5.6640625,
          },
          flag: 'letterHalfTaken',
        },
      ],
    },
    // ---------------------------------------------------------------------
    // Detective office — magnifying glass. Background 1024×1536.
    // ---------------------------------------------------------------------
    {
      sceneId: 'detective-office',
      patches: [
        {
          id: 'detective-magnifying-glass',
          patchSrc: publicUrl(
            'scenes/detective-office-magnifying-glass-removed.png',
          ),
          // Asset 240×129 at pixel (271, 938)
          rect: {
            x: 26.46484375,
            y: 61.0677083333,
            width: 23.4375,
            height: 8.3984375,
          },
          flag: 'magnifyingGlassTaken',
        },
      ],
    },
    // ---------------------------------------------------------------------
    // Gym — pocket mirror + dog leash. Background 1024×1536.
    // ---------------------------------------------------------------------
    {
      sceneId: 'gym',
      patches: [
        {
          id: 'gym-pocket-mirror',
          patchSrc: publicUrl('scenes/gym-mirror-removed.png'),
          // Asset 179×186 at pixel (156, 1014)
          rect: {
            x: 15.234375,
            y: 66.015625,
            width: 17.48046875,
            height: 12.109375,
          },
          flag: 'pocketMirrorTaken',
        },
        {
          id: 'gym-dog-leash',
          patchSrc: publicUrl('scenes/gym-leash-removed.png'),
          // Asset 286×145 at pixel (327, 1081)
          rect: {
            x: 31.93359375,
            y: 70.3776041667,
            width: 27.9296875,
            height: 9.4401041667,
          },
          flag: 'dogLeashTaken',
        },
      ],
    },
    // ---------------------------------------------------------------------
    // Wood storage — family photo + hideout key. Background 1024×1536.
    // Removal layer (z0) stays below Sammy (scene-character z5).
    // ---------------------------------------------------------------------
    {
      sceneId: 'wood-storage',
      patches: [
        {
          id: 'wood-storage-family-photo',
          patchSrc: publicUrl('scenes/wood-storage-photo-removed.png'),
          // Asset 230×210 at pixel (190, 720)
          rect: {
            x: 18.5546875,
            y: 46.875,
            width: 22.4609375,
            height: 13.671875,
          },
          flag: 'familyPhotoTaken',
        },
        {
          id: 'wood-storage-hideout-key',
          patchSrc: publicUrl('scenes/wood-storage-key-removed.png'),
          // Asset 121×86 at pixel (363, 876)
          rect: {
            x: 35.44921875,
            y: 57.03125,
            width: 11.81640625,
            height: 5.5989583333,
          },
          flag: 'hideoutKeyTaken',
        },
      ],
    },
    // ---------------------------------------------------------------------
    // Tavern — opened bookshelf / secret passage. Full-frame overlay
    // (1024×1536, same as tavern.png). Static; no entry animation.
    // ---------------------------------------------------------------------
    {
      sceneId: 'tavern',
      patches: [
        {
          id: 'tavern-bookshelf-open',
          patchSrc: publicUrl('scenes/tavern-bookshelf-open.png'),
          rect: { x: 0, y: 0, width: 100, height: 100 },
          flag: 'tavernSymbolLockSolved',
        },
      ],
    },
  ];

export function getCollectedItemRemovalsConfig(
  sceneId: string,
): CollectedItemRemovalsConfig | null {
  return (
    COLLECTED_ITEM_REMOVALS_CONFIGS.find((entry) => entry.sceneId === sceneId) ??
    null
  );
}
