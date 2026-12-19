import type { ProgressFlags } from '../game/types';
import type { SceneId } from './scenes';

/** Soft glow / reflection blob in scene-illustration % (same space as hotspots). */
export type AmbientOpticalViewerLayer = {
  id: string;
  x: number;
  y: number;
  rx: number;
  ry: number;
  opacity: number;
  duration: number;
  delay: number;
  scaleAmp?: number;
  /** Visual role — drives CSS gradient / animation. */
  kind: 'core' | 'glow' | 'reflection';
};

export type AmbientOpticalViewerSpark = {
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

/** Ellipse clip for interior sparks (display glass). */
export type AmbientOpticalViewerDisplay = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
};

export type AmbientOpticalViewerStateLayers = {
  layers: readonly AmbientOpticalViewerLayer[];
  /** Only used for the solved state. */
  sparks?: readonly AmbientOpticalViewerSpark[];
};

export type AmbientOpticalViewerConfig = {
  sceneId: SceneId;
  display: AmbientOpticalViewerDisplay;
  installed: AmbientOpticalViewerStateLayers;
  solved: AmbientOpticalViewerStateLayers;
};

export type OpticalViewerVisualState = 'off' | 'installed' | 'solved';

/**
 * Derive scene lighting from persistent flags only.
 * Solved takes precedence; never derive from inventory ownership.
 */
export function resolveOpticalViewerVisualState(
  flags: ProgressFlags,
): OpticalViewerVisualState {
  if (flags.contactPlatePuzzleSolved) {
    return 'solved';
  }
  if (flags.opticalViewerSlideInserted) {
    return 'installed';
  }
  return 'off';
}

/**
 * Preparation-room optical viewer — display glass on the right face of the
 * brass-and-wood device. Measured from preparation-room.png (1024×1536).
 * Hotspot covers the whole device (x65–89, y29–45); light originates from
 * the framed side window ≈ cx 84.6 / cy 38.9.
 */
export const AMBIENT_OPTICAL_VIEWER_CONFIGS: readonly AmbientOpticalViewerConfig[] =
  [
    {
      sceneId: 'preparation-room',
      display: {
        cx: 84.6,
        cy: 38.9,
        rx: 2.25,
        ry: 1.55,
      },
      installed: {
        layers: [
          {
            id: 'pr-ov-installed-core',
            kind: 'core',
            x: 84.6,
            y: 38.9,
            rx: 2.35,
            ry: 1.65,
            opacity: 0.62,
            duration: 4.8,
            delay: -2.1,
            scaleAmp: 0.04,
          },
          {
            id: 'pr-ov-installed-glow',
            kind: 'glow',
            x: 84.8,
            y: 39.4,
            rx: 4.2,
            ry: 3.0,
            opacity: 0.32,
            duration: 5.6,
            delay: -3.4,
            scaleAmp: 0.035,
          },
          {
            // Soft spill onto workbench / slide-box area to the right.
            id: 'pr-ov-installed-bench',
            kind: 'reflection',
            x: 89.0,
            y: 44.0,
            rx: 3.8,
            ry: 1.5,
            opacity: 0.22,
            duration: 5.2,
            delay: -1.5,
            scaleAmp: 0.03,
          },
          {
            // Faint brass-frame catch light beside the pane.
            id: 'pr-ov-installed-frame',
            kind: 'reflection',
            x: 86.6,
            y: 38.4,
            rx: 1.15,
            ry: 0.85,
            opacity: 0.28,
            duration: 4.4,
            delay: -0.8,
            scaleAmp: 0.045,
          },
        ],
      },
      solved: {
        layers: [
          {
            id: 'pr-ov-solved-core',
            kind: 'core',
            x: 84.6,
            y: 38.9,
            rx: 2.55,
            ry: 1.8,
            opacity: 0.82,
            duration: 4.2,
            delay: -2.6,
            scaleAmp: 0.05,
          },
          {
            id: 'pr-ov-solved-glow',
            kind: 'glow',
            x: 84.9,
            y: 39.5,
            rx: 5.0,
            ry: 3.6,
            opacity: 0.44,
            duration: 5.0,
            delay: -3.8,
            scaleAmp: 0.04,
          },
          {
            id: 'pr-ov-solved-halo',
            kind: 'glow',
            x: 84.4,
            y: 38.6,
            rx: 3.2,
            ry: 2.3,
            opacity: 0.36,
            duration: 3.8,
            delay: -1.2,
            scaleAmp: 0.055,
          },
          {
            id: 'pr-ov-solved-bench',
            kind: 'reflection',
            x: 89.2,
            y: 44.1,
            rx: 4.4,
            ry: 1.7,
            opacity: 0.3,
            duration: 4.8,
            delay: -2.0,
            scaleAmp: 0.035,
          },
          {
            id: 'pr-ov-solved-frame',
            kind: 'reflection',
            x: 86.7,
            y: 38.3,
            rx: 1.3,
            ry: 0.95,
            opacity: 0.38,
            duration: 4.0,
            delay: -0.6,
            scaleAmp: 0.05,
          },
        ],
        sparks: [
          {
            id: 'pr-ov-s1',
            x: 84.0,
            y: 38.4,
            size: 0.52,
            opacity: 0.78,
            duration: 4.6,
            delay: -2.4,
            driftX: 0.45,
            driftY: -0.55,
          },
          {
            id: 'pr-ov-s2',
            x: 85.2,
            y: 39.3,
            size: 0.45,
            opacity: 0.72,
            duration: 5.4,
            delay: -1.0,
            driftX: -0.4,
            driftY: -0.45,
          },
          {
            id: 'pr-ov-s3',
            x: 84.7,
            y: 38.2,
            size: 0.48,
            opacity: 0.75,
            duration: 4.0,
            delay: -3.5,
            driftX: 0.3,
            driftY: -0.7,
          },
          {
            id: 'pr-ov-s4',
            x: 83.9,
            y: 39.5,
            size: 0.42,
            opacity: 0.68,
            duration: 5.8,
            delay: -0.5,
            driftX: 0.5,
            driftY: -0.35,
          },
          {
            id: 'pr-ov-s5',
            x: 85.4,
            y: 38.7,
            size: 0.5,
            opacity: 0.74,
            duration: 5.0,
            delay: -4.1,
            driftX: -0.35,
            driftY: -0.6,
          },
        ],
      },
    },
  ];

export function getAmbientOpticalViewerConfig(
  sceneId: string,
): AmbientOpticalViewerConfig | null {
  return (
    AMBIENT_OPTICAL_VIEWER_CONFIGS.find((entry) => entry.sceneId === sceneId) ??
    null
  );
}
