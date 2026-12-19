/**
 * E6 — Shared farewell in the clock tower.
 */

import type { ProgressFlags } from '../game/types';

/** Pending mandatory farewell after midnight story completion. */
export function isFarewellSequencePending(
  chapter: number,
  flags: ProgressFlags,
): boolean {
  return (
    chapter >= 5 &&
    flags.midnightReached &&
    flags.midnightSequenceCompleted &&
    !flags.farewellCompleted
  );
}
