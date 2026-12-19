/**
 * Shared atmospheric snowfall configuration.
 * Counts and layer ranges are easy to retune without touching animation CSS.
 */

import type { WindowFlakePreset } from '../data/windowSnowfall';

export type { WindowFlakePreset };

export type SnowDepth = 'back' | 'mid' | 'front';

export type SnowFlakeConfig = {
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  drift: number;
  depth: SnowDepth;
};

type LayerSpec = {
  depth: SnowDepth;
  count: number;
  size: [number, number];
  duration: [number, number];
  opacity: [number, number];
  drift: [number, number];
};

/**
 * Density targets (~2.3× prior title count of 20, ~2.4× prior scene count of 14).
 * Adjust LAYER counts here for future intensity tweaks.
 */
const TITLE_LAYERS: readonly LayerSpec[] = [
  {
    depth: 'back',
    count: 26,
    size: [1.5, 2.5],
    duration: [18, 26],
    opacity: [0.42, 0.62],
    drift: [-8, 10],
  },
  {
    depth: 'mid',
    count: 16,
    size: [2.5, 4],
    duration: [13, 19],
    opacity: [0.58, 0.82],
    drift: [-18, 20],
  },
  {
    depth: 'front',
    count: 8,
    size: [4.5, 7],
    duration: [9, 13],
    opacity: [0.55, 0.78],
    drift: [-26, 28],
  },
];

const SCENE_LAYERS: readonly LayerSpec[] = [
  {
    depth: 'back',
    count: 18,
    size: [1.5, 2.5],
    duration: [17, 24],
    opacity: [0.4, 0.6],
    drift: [-10, 12],
  },
  {
    depth: 'mid',
    count: 12,
    size: [2.5, 4],
    duration: [12, 18],
    opacity: [0.55, 0.8],
    drift: [-16, 18],
  },
  {
    depth: 'front',
    count: 6,
    size: [4.5, 6.5],
    duration: [8.5, 12.5],
    opacity: [0.52, 0.75],
    drift: [-24, 26],
  },
];

/**
 * Indoor window snowfall — smaller/slower than outdoor layers.
 * Density is for a compact clipped window stack, not the full scene.
 * Retune LAYER counts/sizes here without touching animation CSS.
 */
const WINDOW_LAYERS_CABIN: readonly LayerSpec[] = [
  {
    depth: 'back',
    count: 16,
    size: [1.1, 1.8],
    duration: [14, 22],
    opacity: [0.45, 0.68],
    drift: [-6, 8],
  },
  {
    depth: 'mid',
    count: 12,
    size: [1.6, 2.6],
    duration: [10, 16],
    opacity: [0.55, 0.82],
    drift: [-10, 12],
  },
  {
    depth: 'front',
    count: 6,
    size: [2.2, 3.2],
    duration: [7.5, 11.5],
    opacity: [0.5, 0.78],
    drift: [-14, 16],
  },
];

/** Mid-size indoor windows (bakery / workshop / detective visible glass). */
const WINDOW_LAYERS_MEDIUM: readonly LayerSpec[] = [
  {
    depth: 'back',
    count: 22,
    size: [1.15, 1.9],
    duration: [14, 22],
    opacity: [0.45, 0.7],
    drift: [-7, 9],
  },
  {
    depth: 'mid',
    count: 16,
    size: [1.7, 2.7],
    duration: [10, 16],
    opacity: [0.55, 0.84],
    drift: [-11, 13],
  },
  {
    depth: 'front',
    count: 8,
    size: [2.3, 3.3],
    duration: [7.5, 11.5],
    opacity: [0.5, 0.8],
    drift: [-15, 17],
  },
];

/** Larger multi-pane indoor windows (post office / gym). */
const WINDOW_LAYERS_LARGE: readonly LayerSpec[] = [
  {
    depth: 'back',
    count: 28,
    size: [1.2, 2.0],
    duration: [14, 22],
    opacity: [0.45, 0.72],
    drift: [-8, 10],
  },
  {
    depth: 'mid',
    count: 20,
    size: [1.8, 2.8],
    duration: [10, 16],
    opacity: [0.55, 0.85],
    drift: [-12, 14],
  },
  {
    depth: 'front',
    count: 10,
    size: [2.4, 3.4],
    duration: [7.5, 11.5],
    opacity: [0.52, 0.82],
    drift: [-16, 18],
  },
];

/** Deterministic 0–1 from integer seed (no Math.random at render time). */
function hash01(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function buildFlakes(
  layers: readonly LayerSpec[],
  seedOffset: number,
): SnowFlakeConfig[] {
  const flakes: SnowFlakeConfig[] = [];
  let seed = seedOffset;

  for (const layer of layers) {
    for (let i = 0; i < layer.count; i += 1) {
      seed += 1;
      const tSize = hash01(seed);
      const tDur = hash01(seed + 17);
      const tOp = hash01(seed + 31);
      const tDrift = hash01(seed + 47);
      const tLeft = hash01(seed + 61);
      // Phase offset 0–1 of this flake's own cycle (desync without empty intro).
      const tPhase = hash01(seed + 79);
      const duration = lerp(layer.duration[0], layer.duration[1], tDur);

      flakes.push({
        depth: layer.depth,
        left: lerp(1, 99, tLeft),
        // Negative delay = already mid-fall on first paint; preserves async motion.
        delay: -duration * tPhase,
        duration,
        size: lerp(layer.size[0], layer.size[1], tSize),
        opacity: lerp(layer.opacity[0], layer.opacity[1], tOp),
        drift: lerp(layer.drift[0], layer.drift[1], tDrift),
      });
    }
  }

  return flakes;
}

export const TITLE_SNOWFLAKES: readonly SnowFlakeConfig[] = buildFlakes(
  TITLE_LAYERS,
  1000,
);

export const SCENE_SNOWFLAKES: readonly SnowFlakeConfig[] = buildFlakes(
  SCENE_LAYERS,
  2000,
);

export const WINDOW_SNOWFLAKES: readonly SnowFlakeConfig[] = buildFlakes(
  WINDOW_LAYERS_CABIN,
  3000,
);

export const WINDOW_SNOWFLAKES_MEDIUM: readonly SnowFlakeConfig[] = buildFlakes(
  WINDOW_LAYERS_MEDIUM,
  4000,
);

export const WINDOW_SNOWFLAKES_LARGE: readonly SnowFlakeConfig[] = buildFlakes(
  WINDOW_LAYERS_LARGE,
  5000,
);

export const WINDOW_FLAKE_PRESETS: Record<
  WindowFlakePreset,
  readonly SnowFlakeConfig[]
> = {
  cabin: WINDOW_SNOWFLAKES,
  medium: WINDOW_SNOWFLAKES_MEDIUM,
  large: WINDOW_SNOWFLAKES_LARGE,
};

export function getWindowSnowflakes(
  preset: WindowFlakePreset = 'cabin',
): readonly SnowFlakeConfig[] {
  return WINDOW_FLAKE_PRESETS[preset];
}

export const TITLE_SNOWFLAKE_COUNT = TITLE_SNOWFLAKES.length;
export const SCENE_SNOWFLAKE_COUNT = SCENE_SNOWFLAKES.length;
export const WINDOW_SNOWFLAKE_COUNT = WINDOW_SNOWFLAKES.length;
