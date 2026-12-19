import type { SceneId } from './scenes';

/**
 * One rising steam wisp in scene-illustration % (same space as hotspots).
 * `x`/`y` are the origin (steam outlet). CSS animates an S-curve rise.
 *
 * At ~305px scene width (portrait mobile): 1% x ≈ 3.05px, 1% y ≈ 4.58px.
 * Size/rise values target visible wisps (~5–9px wide, ~35–50px travel).
 */
export type AmbientSteamWisp = {
  id: string;
  x: number;
  y: number;
  /** Ellipse half-width in scene %. */
  rx: number;
  /** Ellipse half-height in scene %. */
  ry: number;
  /** Peak opacity during the rise (effective, after gradient). */
  opacity: number;
  /** Full cycle length in seconds. */
  duration: number;
  /** Prefer negative delays so steam is already mid-cycle on first paint. */
  delay: number;
  /**
   * Mid-rise horizontal offset in scene % (opposite sign to `drift` for an
   * S-curve). Applied around 40% of the animation.
   */
  midDrift: number;
  /** Final horizontal drift in scene % at the top of the rise. */
  drift: number;
  /** Vertical rise distance in scene %. */
  rise: number;
};

export type AmbientSteamConfig = {
  sceneId: SceneId;
  wisps: readonly AmbientSteamWisp[];
};

/**
 * Scene-specific steam placements. Renderer: AmbientSteam.tsx.
 */
export const AMBIENT_STEAM_CONFIGS: readonly AmbientSteamConfig[] = [
  // -------------------------------------------------------------------------
  // Café — espresso machine steam (group heads / cup warmer).
  // Image 1024×1536. Portafilters ≈ 17% & 23% at y≈39%; cups on top ≈ y 35%.
  // GP3.4b.1: sized for mobile visibility against dark wood behind the machine.
  // -------------------------------------------------------------------------
  {
    sceneId: 'cafe',
    wisps: [
      {
        // Left group head — ~8px wide, ~41px rise at 305px scene width.
        id: 'cafe-steam-1',
        x: 17.4,
        y: 38.0,
        rx: 1.35,
        ry: 3.6,
        opacity: 0.7,
        duration: 3.2,
        delay: -2.4,
        midDrift: 1.6,
        drift: -1.2,
        rise: 9.0,
      },
      {
        // Right group head.
        id: 'cafe-steam-2',
        x: 22.4,
        y: 37.6,
        rx: 1.5,
        ry: 4.0,
        opacity: 0.75,
        duration: 3.6,
        delay: -0.8,
        midDrift: -1.8,
        drift: 1.4,
        rise: 10.0,
      },
      {
        // Cup-warmer / top tray.
        id: 'cafe-steam-3',
        x: 19.6,
        y: 35.4,
        rx: 1.25,
        ry: 3.4,
        opacity: 0.62,
        duration: 2.9,
        delay: -1.9,
        midDrift: 1.2,
        drift: -0.9,
        rise: 8.2,
      },
      {
        // Extra mid spout — keeps continuous steam coverage across the cycle.
        id: 'cafe-steam-4',
        x: 20.0,
        y: 37.2,
        rx: 1.15,
        ry: 3.2,
        opacity: 0.58,
        duration: 3.4,
        delay: -3.1,
        midDrift: -1.4,
        drift: 1.1,
        rise: 9.4,
      },
    ],
  },
];

export function getAmbientSteamConfig(
  sceneId: string,
): AmbientSteamConfig | null {
  return (
    AMBIENT_STEAM_CONFIGS.find((entry) => entry.sceneId === sceneId) ?? null
  );
}
