import type { SceneId } from './scenes';

/** Ellipse clip in scene-illustration % (same space as hotspots). */
export type AmbientSnowGlobeClip = {
  /** Ellipse center x %. */
  cx: number;
  /** Ellipse center y %. */
  cy: number;
  /** Horizontal radius %. */
  rx: number;
  /** Vertical radius %. */
  ry: number;
};

export type AmbientSnowGlobeSpark = {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
};

/** Soft glass-surface glint (outside the interior clip, on the dome). */
export type AmbientSnowGlobeGlint = {
  id: string;
  x: number;
  y: number;
  rx: number;
  ry: number;
  opacity: number;
  duration: number;
  delay: number;
};

export type AmbientSnowGlobeConfig = {
  sceneId: SceneId;
  /** Glass dome ellipse — interior sparks are clipped to this. */
  clip: AmbientSnowGlobeClip;
  sparks: readonly AmbientSnowGlobeSpark[];
  glints: readonly AmbientSnowGlobeGlint[];
};

/**
 * Decorative snow-globe sparkles / glass glints.
 * Renderer: AmbientSnowGlobe.tsx. Not a collectible indicator.
 */
export const AMBIENT_SNOW_GLOBE_CONFIGS: readonly AmbientSnowGlobeConfig[] = [
  // -------------------------------------------------------------------------
  // Preparation room — glass dome on drawer cabinet.
  // Image 1024×1536. Dome ≈ x 41–48 × y 23–29 (tree inside; base below).
  // -------------------------------------------------------------------------
  {
    sceneId: 'preparation-room',
    clip: {
      cx: 44.5,
      cy: 25.8,
      rx: 3.3,
      ry: 3.0,
    },
    sparks: [
      {
        id: 'pr-sg-s1',
        x: 43.5,
        y: 25.0,
        size: 0.55,
        opacity: 0.78,
        duration: 5.4,
        delay: -2.8,
        driftX: 0.6,
        driftY: -0.9,
      },
      {
        id: 'pr-sg-s2',
        x: 45.5,
        y: 26.5,
        size: 0.48,
        opacity: 0.7,
        duration: 6.2,
        delay: -1.1,
        driftX: -0.5,
        driftY: -0.7,
      },
      {
        id: 'pr-sg-s3',
        x: 44.0,
        y: 24.2,
        size: 0.52,
        opacity: 0.74,
        duration: 4.8,
        delay: -3.6,
        driftX: 0.4,
        driftY: -1.0,
      },
      {
        id: 'pr-sg-s4',
        x: 46.0,
        y: 25.5,
        size: 0.45,
        opacity: 0.66,
        duration: 5.8,
        delay: -0.6,
        driftX: -0.35,
        driftY: -0.8,
      },
      {
        id: 'pr-sg-s5',
        x: 43.2,
        y: 26.8,
        size: 0.5,
        opacity: 0.72,
        duration: 6.6,
        delay: -4.2,
        driftX: 0.55,
        driftY: -0.65,
      },
    ],
    glints: [
      {
        // Left glass highlight
        id: 'pr-sg-g1',
        x: 42.2,
        y: 24.5,
        rx: 0.7,
        ry: 1.4,
        opacity: 0.55,
        duration: 4.6,
        delay: -2.0,
      },
      {
        // Upper dome highlight
        id: 'pr-sg-g2',
        x: 44.8,
        y: 23.4,
        rx: 1.1,
        ry: 0.55,
        opacity: 0.48,
        duration: 5.2,
        delay: -3.4,
      },
      {
        // Soft right glint
        id: 'pr-sg-g3',
        x: 46.8,
        y: 25.2,
        rx: 0.55,
        ry: 0.9,
        opacity: 0.42,
        duration: 4.9,
        delay: -1.2,
      },
    ],
  },
];

export function getAmbientSnowGlobeConfig(
  sceneId: string,
): AmbientSnowGlobeConfig | null {
  return (
    AMBIENT_SNOW_GLOBE_CONFIGS.find((entry) => entry.sceneId === sceneId) ??
    null
  );
}
