/**
 * E7 — Leaving Winterheim via the clock-tower snow globe.
 */

import type { ProgressFlags } from '../game/types';

export const SNOW_GLOBE_INSPECTION =
  'In der kleinen Schneekugel erkennst du Winterheim wieder. Sie sieht genauso aus wie der Ort, an dem du gerade stehst.';

/** Snow globe leave action is available after farewell, before game completion. */
export function canLeaveWinterheim(
  chapter: number,
  flags: ProgressFlags,
): boolean {
  return (
    chapter >= 5 &&
    flags.midnightReached &&
    flags.midnightSequenceCompleted &&
    flags.farewellCompleted &&
    !flags.gameCompleted
  );
}

/** Interrupted departure dialogue should resume in the clock tower. */
export function isDepartureSequencePending(
  chapter: number,
  flags: ProgressFlags,
): boolean {
  return (
    canLeaveWinterheim(chapter, flags) && flags.departureStarted
  );
}
