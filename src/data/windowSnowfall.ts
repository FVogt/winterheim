import type { SceneId } from './scenes';

/** Particle density preset keyed in snowfallConfig. */
export type WindowFlakePreset = 'cabin' | 'medium' | 'large';

/** Normalized point as % of the rendered scene illustration (0–100). */
export type WindowPoint = {
  x: number;
  y: number;
};

/**
 * One glass pane mask in scene-relative coordinates.
 * Rects cover regular panes; polygons support irregular / arched shapes.
 */
export type WindowPane =
  | {
      type: 'rect';
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | {
      type: 'polygon';
      points: readonly WindowPoint[];
    };

export type WindowSnowfallConfig = {
  sceneId: SceneId;
  panes: readonly WindowPane[];
  /** Particle density/size preset; defaults to the approved cabin reference. */
  flakePreset?: WindowFlakePreset;
};

/**
 * Scene-specific window glass masks — separate from flake animation logic.
 * Coordinates are % of the illustration (same space as hotspots).
 * Boundaries are slightly conservative to avoid frames, curtains, and sill props.
 */
export const WINDOW_SNOWFALL_CONFIGS: readonly WindowSnowfallConfig[] = [
  {
    sceneId: 'start-cabin',
    flakePreset: 'cabin',
    // Four panes inside the wooden muntins. Left panes use polygons so the
    // mask follows the curtain edge (conservative inset, max glass kept).
    panes: [
      {
        type: 'polygon',
        points: [
          { x: 32.0, y: 17.8 },
          { x: 37.3, y: 17.8 },
          { x: 37.3, y: 23.2 },
          { x: 31.3, y: 23.2 },
        ],
      },
      { type: 'rect', x: 39.5, y: 17.8, width: 8.0, height: 5.4 },
      {
        type: 'polygon',
        points: [
          { x: 30.8, y: 24.9 },
          { x: 37.3, y: 24.9 },
          { x: 37.3, y: 30.7 },
          { x: 30.2, y: 30.7 },
        ],
      },
      { type: 'rect', x: 39.5, y: 24.9, width: 8.5, height: 5.8 },
    ],
  },
  {
    sceneId: 'bakery',
    flakePreset: 'medium',
    // GP2.0a.3: lower boundary raised — glass ends ~y 32.7 (was spilling to ~40).
    panes: [
      {
        type: 'polygon',
        points: [
          { x: 5.2, y: 13.2 },
          { x: 13.8, y: 11.8 },
          { x: 13.8, y: 18.4 },
          { x: 4.8, y: 18.4 },
        ],
      },
      {
        type: 'polygon',
        points: [
          { x: 15.4, y: 11.8 },
          { x: 24.2, y: 13.4 },
          { x: 24.5, y: 18.4 },
          { x: 15.4, y: 18.4 },
        ],
      },
      { type: 'rect', x: 4.8, y: 19.8, width: 8.8, height: 6.2 },
      { type: 'rect', x: 15.4, y: 19.8, width: 9.0, height: 6.2 },
      { type: 'rect', x: 4.6, y: 27.2, width: 9.0, height: 5.2 },
      { type: 'rect', x: 15.4, y: 27.2, width: 9.0, height: 5.2 },
      { type: 'rect', x: 5.2, y: 33.0, width: 8.0, height: 2.8 },
      { type: 'rect', x: 16.0, y: 33.0, width: 8.0, height: 2.8 },
    ],
  },
  {
    sceneId: 'clockmaker-workshop',
    flakePreset: 'medium',
    // GP2.0a.5: true glass right edge ~17.0–17.5 (y≈20%); x≥18 is frame/wall.
    // a.4's third column (18.2–21.8) was a false positive — removed.
    // Right clip ~16.2 with margin inside glass; bottom unchanged (~34.2).
    panes: [
      {
        type: 'polygon',
        points: [
          { x: 3.8, y: 11.0 },
          { x: 10.6, y: 10.0 },
          { x: 10.6, y: 15.0 },
          { x: 3.6, y: 15.0 },
        ],
      },
      {
        type: 'polygon',
        points: [
          { x: 11.8, y: 10.0 },
          { x: 15.8, y: 10.2 },
          { x: 16.0, y: 15.0 },
          { x: 11.8, y: 15.0 },
        ],
      },
      { type: 'rect', x: 3.6, y: 16.2, width: 6.8, height: 5.4 },
      { type: 'rect', x: 11.8, y: 16.2, width: 4.4, height: 5.4 },
      { type: 'rect', x: 3.4, y: 22.8, width: 7.0, height: 5.4 },
      { type: 'rect', x: 11.8, y: 22.8, width: 4.4, height: 5.4 },
      { type: 'rect', x: 3.4, y: 29.4, width: 7.0, height: 4.8 },
      { type: 'rect', x: 11.8, y: 29.4, width: 4.4, height: 4.8 },
    ],
  },
  {
    sceneId: 'post-office',
    flakePreset: 'large',
    // GP2.0a.3: right edge ~21.2 (was ~29.8); bottom ends ~39.7 (was ~44.6).
    panes: [
      {
        type: 'polygon',
        points: [
          { x: 4.0, y: 9.0 },
          { x: 10.5, y: 7.8 },
          { x: 10.5, y: 13.6 },
          { x: 3.8, y: 13.6 },
        ],
      },
      {
        type: 'polygon',
        points: [
          { x: 11.6, y: 7.6 },
          { x: 16.5, y: 7.4 },
          { x: 16.5, y: 13.6 },
          { x: 11.6, y: 13.6 },
        ],
      },
      {
        type: 'polygon',
        points: [
          { x: 17.5, y: 7.6 },
          { x: 21.0, y: 8.5 },
          { x: 21.2, y: 13.6 },
          { x: 17.5, y: 13.6 },
        ],
      },
      { type: 'rect', x: 3.8, y: 15.0, width: 6.4, height: 6.0 },
      { type: 'rect', x: 11.6, y: 14.8, width: 4.6, height: 6.2 },
      { type: 'rect', x: 17.5, y: 15.0, width: 3.5, height: 6.0 },
      { type: 'rect', x: 3.6, y: 22.5, width: 6.6, height: 6.0 },
      { type: 'rect', x: 11.6, y: 22.5, width: 4.6, height: 6.0 },
      { type: 'rect', x: 17.5, y: 22.5, width: 3.5, height: 6.0 },
      { type: 'rect', x: 3.4, y: 30.0, width: 6.8, height: 5.5 },
      { type: 'rect', x: 11.6, y: 30.0, width: 4.6, height: 5.5 },
      { type: 'rect', x: 17.5, y: 30.0, width: 3.5, height: 5.5 },
      { type: 'rect', x: 4.2, y: 36.5, width: 5.5, height: 3.2 },
      { type: 'rect', x: 12.0, y: 36.5, width: 4.0, height: 3.2 },
      { type: 'rect', x: 18.0, y: 36.5, width: 3.0, height: 3.2 },
    ],
  },
  {
    sceneId: 'detective-office',
    flakePreset: 'medium',
    // GP2.0a.4: bottom raised further — glass ends ~35.5 (was spilling to ~39.6).
    // Right column only (cabinet still occludes left).
    panes: [
      {
        type: 'polygon',
        points: [
          { x: 86.5, y: 11.5 },
          { x: 95.5, y: 12.5 },
          { x: 96.0, y: 16.8 },
          { x: 86.5, y: 16.8 },
        ],
      },
      { type: 'rect', x: 86.2, y: 18.0, width: 9.8, height: 6.4 },
      { type: 'rect', x: 86.2, y: 25.8, width: 10.0, height: 6.5 },
      { type: 'rect', x: 86.2, y: 33.2, width: 10.0, height: 2.2 },
    ],
  },
  {
    sceneId: 'gym',
    flakePreset: 'large',
    // GP2.0a.3: left edge ~74 (was 70.8) — clear of locker / wall.
    panes: [
      { type: 'rect', x: 74.0, y: 5.8, width: 6.8, height: 5.4 },
      { type: 'rect', x: 82.5, y: 5.8, width: 6.8, height: 5.4 },
      { type: 'rect', x: 91.0, y: 5.8, width: 6.8, height: 5.4 },
      { type: 'rect', x: 74.0, y: 12.8, width: 6.8, height: 5.8 },
      { type: 'rect', x: 82.5, y: 12.8, width: 6.8, height: 5.8 },
      { type: 'rect', x: 91.0, y: 12.8, width: 6.8, height: 5.8 },
      { type: 'rect', x: 74.0, y: 20.2, width: 6.8, height: 5.8 },
      { type: 'rect', x: 82.5, y: 20.2, width: 6.8, height: 5.8 },
      { type: 'rect', x: 91.0, y: 20.2, width: 6.8, height: 5.8 },
      { type: 'rect', x: 74.0, y: 28.0, width: 6.8, height: 5.8 },
      { type: 'rect', x: 83.0, y: 28.0, width: 6.0, height: 3.4 },
      { type: 'rect', x: 91.5, y: 28.0, width: 6.0, height: 4.0 },
    ],
  },
  {
    sceneId: 'tavern',
    // Approved bakery intensity.
    flakePreset: 'medium',
    // Image 1024×1536. Glass measured from outdoor sky/snow pixels.
    // Mullion ≈ x 42–43.5%; curtains/frame outside ≈ x 36–50; sill props below ≈ y 34.
    panes: [
      {
        type: 'polygon',
        points: [
          { x: 36.5, y: 22.8 },
          { x: 38.5, y: 21.6 },
          { x: 41.5, y: 21.8 },
          { x: 41.5, y: 25.2 },
          { x: 36.2, y: 25.2 },
        ],
      },
      {
        type: 'polygon',
        points: [
          { x: 43.8, y: 21.8 },
          { x: 46.5, y: 21.4 },
          { x: 49.5, y: 22.2 },
          { x: 50.0, y: 25.2 },
          { x: 43.8, y: 25.2 },
        ],
      },
      { type: 'rect', x: 35.8, y: 26.0, width: 5.7, height: 3.4 },
      { type: 'rect', x: 43.8, y: 26.0, width: 6.2, height: 3.4 },
      // Bottom row stops above sill lantern / plant.
      { type: 'rect', x: 36.5, y: 30.8, width: 4.8, height: 2.6 },
      { type: 'rect', x: 43.8, y: 30.8, width: 5.8, height: 2.8 },
    ],
  },
  {
    sceneId: 'cafe',
    // Slightly stronger than bakery (medium).
    flakePreset: 'large',
    // Image 1024×1536. Arched multi-pane window; glass ≈ x 60–96 × y 20–39.
    // Curtains/frames/sill plants inset; arch peak ≈ 76–78%, 19%.
    panes: [
      {
        type: 'polygon',
        points: [
          { x: 61.5, y: 25.8 },
          { x: 64.0, y: 22.2 },
          { x: 70.0, y: 20.0 },
          { x: 76.5, y: 19.2 },
          { x: 76.5, y: 24.2 },
          { x: 68.0, y: 24.5 },
          { x: 62.0, y: 26.2 },
        ],
      },
      {
        type: 'polygon',
        points: [
          { x: 78.0, y: 19.2 },
          { x: 84.0, y: 20.0 },
          { x: 90.0, y: 22.0 },
          { x: 94.5, y: 25.2 },
          { x: 95.2, y: 28.2 },
          { x: 88.0, y: 28.0 },
          { x: 78.0, y: 24.2 },
        ],
      },
      { type: 'rect', x: 60.5, y: 26.8, width: 8.0, height: 5.4 },
      { type: 'rect', x: 69.5, y: 26.8, width: 7.5, height: 5.4 },
      { type: 'rect', x: 78.0, y: 28.8, width: 8.0, height: 4.6 },
      { type: 'rect', x: 87.0, y: 28.8, width: 8.0, height: 4.6 },
      { type: 'rect', x: 60.0, y: 33.2, width: 9.0, height: 5.4 },
      { type: 'rect', x: 70.0, y: 34.0, width: 10.0, height: 5.0 },
      { type: 'rect', x: 81.0, y: 34.0, width: 13.5, height: 5.0 },
    ],
  },
];

export function getWindowSnowfallConfig(
  sceneId: string,
): WindowSnowfallConfig | null {
  return (
    WINDOW_SNOWFALL_CONFIGS.find((entry) => entry.sceneId === sceneId) ?? null
  );
}

/** Axis-aligned bounds covering all panes (scene %). */
export function getWindowSnowfallBounds(panes: readonly WindowPane[]): {
  x: number;
  y: number;
  width: number;
  height: number;
} {
  let minX = 100;
  let minY = 100;
  let maxX = 0;
  let maxY = 0;

  for (const pane of panes) {
    if (pane.type === 'rect') {
      minX = Math.min(minX, pane.x);
      minY = Math.min(minY, pane.y);
      maxX = Math.max(maxX, pane.x + pane.width);
      maxY = Math.max(maxY, pane.y + pane.height);
      continue;
    }

    for (const point of pane.points) {
      minX = Math.min(minX, point.x);
      minY = Math.min(minY, point.y);
      maxX = Math.max(maxX, point.x);
      maxY = Math.max(maxY, point.y);
    }
  }

  return {
    x: minX,
    y: minY,
    width: Math.max(0, maxX - minX),
    height: Math.max(0, maxY - minY),
  };
}
