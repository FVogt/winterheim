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
};

export type Scene = {
  id: string;
  name: string;
  /** Intrinsic illustration aspect ratio width / height. */
  aspectRatio: number;
  illustrationSrc: string;
  hotspots: Hotspot[];
};
