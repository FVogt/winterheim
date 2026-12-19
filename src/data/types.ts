import type { ProgressFlags } from '../game/types';

/** Percentage box relative to the rendered scene illustration (0–100). */
export type HotspotRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Hotspot = {
  id: string;
  /** Accessible name for the touch target. */
  label: string;
  inspectionText: string;
  rect: HotspotRect;
  /**
   * Optional decorative marker drawn inside the hotspot rect
   * (e.g. snow-globe placeholder). Positioned relative to the scene image.
   */
  decorationSrc?: string;
  /** When set, hotspot is omitted from the scene until the predicate passes. */
  isVisible?: (flags: ProgressFlags) => boolean;
};

export type Scene = {
  id: string;
  name: string;
  /** Optional ambient description shown after traveling to this scene. */
  description?: string;
  /** Intrinsic illustration aspect ratio width / height. */
  aspectRatio: number;
  illustrationSrc: string;
  hotspots: Hotspot[];
  /**
   * Presentation-only: gentle CSS snowfall over the letterboxed illustration.
   * `true` = village outdoor density; `'title'` = title-screen intensity/style.
   */
  snowfall?: boolean | 'title';
};
