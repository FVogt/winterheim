import { publicUrl } from '../assets/publicUrl';

/**
 * GP3.10a — reversible local presentation experiment for winterheim-revelation.
 * Set to false to restore DialoguePanel immediately without other code changes.
 */
export const WINTERHEIM_REVELATION_PRESENTATION_EXPERIMENT = true;

export const WINTERHEIM_REVELATION_IMAGE_SRC = publicUrl(
  'scenes/winterheim-revelation.webp',
);

export const WINTERHEIM_REVELATION_ART = {
  width: 941,
  height: 1672,
} as const;

/**
 * 0-based line indices for STORY_SEQUENCES['winterheim-revelation'] (12 lines).
 * Never compare translated strings for cues.
 */
export const WINTERHEIM_REVELATION_CUES = {
  /** Line 1 — natural cover framing, snow + warm lights. */
  reveal: 0,
  /** Lines 2–10 — warm drift / scale (sustain; do not restart per line). */
  warmStart: 1,
  warmEnd: 9,
  /** Line 11 — clock focus; holds through line 12. */
  clockFocus: 10,
} as const;

export type WinterheimRevelationPhase = 'reveal' | 'warm' | 'clock';

export function getWinterheimRevelationPhase(
  lineIndex: number,
): WinterheimRevelationPhase {
  if (lineIndex <= WINTERHEIM_REVELATION_CUES.reveal) {
    return 'reveal';
  }
  if (lineIndex <= WINTERHEIM_REVELATION_CUES.warmEnd) {
    return 'warm';
  }
  return 'clock';
}

/** Source-pixel anchors on the uncropped painting (x, y) → % for CSS. */
function pct(x: number, y: number): { x: number; y: number } {
  return {
    x: (x / WINTERHEIM_REVELATION_ART.width) * 100,
    y: (y / WINTERHEIM_REVELATION_ART.height) * 100,
  };
}

export type RevelationGlow = {
  id: string;
  x: number;
  y: number;
  /** Diameter as % of art width. */
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  kind: 'window' | 'lantern' | 'tree' | 'star' | 'bakery';
};

const clock = pct(654, 542);

export const WINTERHEIM_REVELATION_CLOCK = {
  x: clock.x,
  y: clock.y,
  /** ~80px diameter on 941-wide art. */
  size: (80 / WINTERHEIM_REVELATION_ART.width) * 100,
} as const;

export const WINTERHEIM_REVELATION_GLOWS: readonly RevelationGlow[] = [
  { id: 'star', ...pct(477, 692), size: 3.2, opacity: 0.72, duration: 3.4, delay: 0.2, kind: 'star' },
  { id: 'tree-a', ...pct(461, 776), size: 2.4, opacity: 0.55, duration: 2.6, delay: 0.4, kind: 'tree' },
  { id: 'tree-b', ...pct(493, 797), size: 2.2, opacity: 0.5, duration: 3.1, delay: 1.1, kind: 'tree' },
  { id: 'tree-c', ...pct(443, 843), size: 2.6, opacity: 0.58, duration: 2.9, delay: 0.7, kind: 'tree' },
  { id: 'tree-d', ...pct(517, 874), size: 2.3, opacity: 0.52, duration: 3.5, delay: 1.6, kind: 'tree' },
  { id: 'tree-e', ...pct(469, 914), size: 2.5, opacity: 0.56, duration: 2.7, delay: 0.9, kind: 'tree' },
  { id: 'bakery-a', ...pct(231, 900), size: 2.8, opacity: 0.62, duration: 3.2, delay: 0.3, kind: 'bakery' },
  { id: 'bakery-b', ...pct(257, 905), size: 2.6, opacity: 0.58, duration: 2.8, delay: 1.4, kind: 'bakery' },
  { id: 'lantern-a', ...pct(139, 975), size: 2.2, opacity: 0.6, duration: 2.5, delay: 0.5, kind: 'lantern' },
  { id: 'lantern-b', ...pct(309, 1036), size: 2.3, opacity: 0.55, duration: 3.0, delay: 1.8, kind: 'lantern' },
  { id: 'lantern-c', ...pct(328, 823), size: 2.1, opacity: 0.5, duration: 2.4, delay: 0.8, kind: 'lantern' },
  { id: 'lantern-d', ...pct(648, 1013), size: 2.4, opacity: 0.57, duration: 3.3, delay: 1.2, kind: 'lantern' },
  { id: 'window-a', ...pct(654, 699), size: 3.0, opacity: 0.65, duration: 2.9, delay: 0.15, kind: 'window' },
  { id: 'window-b', ...pct(791, 845), size: 2.7, opacity: 0.6, duration: 3.6, delay: 1.0, kind: 'window' },
  { id: 'window-c', ...pct(834, 1115), size: 2.9, opacity: 0.58, duration: 2.6, delay: 1.7, kind: 'window' },
];

let preloadPromise: Promise<boolean> | null = null;

/** Warm-cache the panorama while the personal letter is open. */
export function preloadWinterheimRevelationImage(): Promise<boolean> {
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  if (!preloadPromise) {
    preloadPromise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = WINTERHEIM_REVELATION_IMAGE_SRC;
    });
  }

  return preloadPromise;
}
