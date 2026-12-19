import type { SceneId } from './scenes';

/**
 * One floating dust mote in scene-illustration % (same space as hotspots).
 * `size` is diameter in scene width % — at 390px scene width, 0.55–0.8% ≈ 2.1–3.1px.
 */
export type AmbientDustParticle = {
  id: string;
  x: number;
  y: number;
  /** Diameter in scene width %. */
  size: number;
  /** Peak opacity during the drift cycle. */
  opacity: number;
  duration: number;
  /** Prefer negative delays so motes are mid-cycle on first paint. */
  delay: number;
  /** Horizontal drift amplitude in scene %. */
  driftX: number;
  /** Vertical drift amplitude in scene % (negative = upward bias). */
  driftY: number;
};

export type AmbientDustConfig = {
  sceneId: SceneId;
  particles: readonly AmbientDustParticle[];
};

/**
 * Scene-specific dust motes concentrated in illuminated volumes.
 * Renderer: AmbientDust.tsx.
 */
export const AMBIENT_DUST_CONFIGS: readonly AmbientDustConfig[] = [
  // -------------------------------------------------------------------------
  // Preparation room — warm motes near candles / lantern / workbench light.
  // Image 1024×1536. Sized for ~2–3px at 390px scene width (clear on mobile).
  // -------------------------------------------------------------------------
  {
    sceneId: 'preparation-room',
    particles: [
      // Ceiling lantern volume
      {
        id: 'pr-d1',
        x: 42.0,
        y: 14.5,
        size: 0.72,
        opacity: 0.72,
        duration: 7.2,
        delay: -3.1,
        driftX: 1.4,
        driftY: -2.2,
      },
      {
        id: 'pr-d2',
        x: 47.5,
        y: 16.0,
        size: 0.58,
        opacity: 0.62,
        duration: 8.4,
        delay: -1.2,
        driftX: -1.1,
        driftY: -1.6,
      },
      {
        id: 'pr-d3',
        x: 39.0,
        y: 18.5,
        size: 0.65,
        opacity: 0.68,
        duration: 6.6,
        delay: -4.5,
        driftX: 0.9,
        driftY: -2.0,
      },
      // Cabinet / snow-globe light pool
      {
        id: 'pr-d4',
        x: 36.5,
        y: 24.0,
        size: 0.7,
        opacity: 0.7,
        duration: 7.8,
        delay: -2.0,
        driftX: -1.3,
        driftY: -1.8,
      },
      {
        id: 'pr-d5',
        x: 46.0,
        y: 27.5,
        size: 0.55,
        opacity: 0.6,
        duration: 9.1,
        delay: -5.2,
        driftX: 1.0,
        driftY: -1.4,
      },
      {
        id: 'pr-d6',
        x: 41.5,
        y: 22.0,
        size: 0.78,
        opacity: 0.74,
        duration: 6.9,
        delay: -0.8,
        driftX: 1.6,
        driftY: -2.4,
      },
      // Desk candle / workbench
      {
        id: 'pr-d7',
        x: 48.0,
        y: 36.0,
        size: 0.68,
        opacity: 0.7,
        duration: 7.5,
        delay: -3.6,
        driftX: -0.8,
        driftY: -1.9,
      },
      {
        id: 'pr-d8',
        x: 54.0,
        y: 40.5,
        size: 0.6,
        opacity: 0.64,
        duration: 8.8,
        delay: -1.6,
        driftX: 1.2,
        driftY: -1.5,
      },
      {
        id: 'pr-d9',
        x: 52.5,
        y: 34.5,
        size: 0.74,
        opacity: 0.72,
        duration: 6.4,
        delay: -4.9,
        driftX: -1.5,
        driftY: -2.1,
      },
      // Viewer / workbench right light
      {
        id: 'pr-d10',
        x: 78.0,
        y: 36.5,
        size: 0.66,
        opacity: 0.68,
        duration: 7.9,
        delay: -2.7,
        driftX: 1.1,
        driftY: -1.7,
      },
      {
        id: 'pr-d11',
        x: 84.5,
        y: 41.0,
        size: 0.58,
        opacity: 0.62,
        duration: 8.2,
        delay: -0.5,
        driftX: -1.0,
        driftY: -2.0,
      },
      {
        id: 'pr-d12',
        x: 72.0,
        y: 33.0,
        size: 0.7,
        opacity: 0.7,
        duration: 6.8,
        delay: -3.9,
        driftX: 0.7,
        driftY: -1.6,
      },
      // Foreground candle volume
      {
        id: 'pr-d13',
        x: 8.5,
        y: 64.0,
        size: 0.76,
        opacity: 0.74,
        duration: 7.1,
        delay: -1.9,
        driftX: 1.3,
        driftY: -2.3,
      },
      {
        id: 'pr-d14',
        x: 12.0,
        y: 70.0,
        size: 0.62,
        opacity: 0.66,
        duration: 8.6,
        delay: -4.2,
        driftX: -0.9,
        driftY: -1.5,
      },
      // Doorway warm spill
      {
        id: 'pr-d15',
        x: 12.5,
        y: 30.0,
        size: 0.56,
        opacity: 0.58,
        duration: 9.0,
        delay: -2.4,
        driftX: 1.0,
        driftY: -1.8,
      },
      {
        id: 'pr-d16',
        x: 18.0,
        y: 26.5,
        size: 0.64,
        opacity: 0.64,
        duration: 7.4,
        delay: -5.5,
        driftX: -1.2,
        driftY: -2.0,
      },
    ],
  },
];

export function getAmbientDustConfig(
  sceneId: string,
): AmbientDustConfig | null {
  return (
    AMBIENT_DUST_CONFIGS.find((entry) => entry.sceneId === sceneId) ?? null
  );
}
