/**
 * E5 — Midnight clock restoration.
 * Authoritative live clock display is derived from ProgressFlags.midnightReached.
 */

import type { ProgressFlags } from '../game/types';
import {
  areAllMemoriesInstalled,
  type InstalledMemories,
} from './christmasClock';

export type CentralClockDisplay = '23:59' | '00:00';

export const CENTRAL_CLOCK_PRE_MIDNIGHT: CentralClockDisplay = '23:59';
export const CENTRAL_CLOCK_MIDNIGHT: CentralClockDisplay = '00:00';

export const CLOCK_TOWER_AFTER_MIDNIGHT = {
  pendulum: 'Das Pendel schwingt wieder. Die Zeit steht nicht mehr still.',
  window: 'Die Weihnachtslichter erstrahlen im ganzen Dorf.',
  bell: 'Die Glocke hat Mitternacht verkündet.',
  exitBlocked:
    'Die Tür steht offen, doch jetzt ist noch nicht die Zeit zu gehen. Bleib im Glockenturm.',
} as const;

/** Live UI clock; never rewrite historical document timestamps. */
export function getCentralClockDisplay(
  flags: ProgressFlags,
): CentralClockDisplay {
  return flags.midnightReached
    ? CENTRAL_CLOCK_MIDNIGHT
    : CENTRAL_CLOCK_PRE_MIDNIGHT;
}

export function canRestoreChristmasClock(
  chapter: number,
  flags: ProgressFlags,
  installedMemories: InstalledMemories,
): boolean {
  return (
    chapter >= 5 &&
    areAllMemoriesInstalled(installedMemories) &&
    flags.rhythmPuzzleSolved &&
    flags.fifthSocketFreilaufConfirmed &&
    flags.fifthSocketRevelationCompleted &&
    !flags.midnightReached
  );
}

/** Pending midnight story after the clock has been restored. */
export function isMidnightSequencePending(
  chapter: number,
  flags: ProgressFlags,
): boolean {
  return (
    chapter >= 5 &&
    flags.midnightReached &&
    !flags.midnightSequenceCompleted
  );
}

/** Keep the player in the tower during the finale. */
export function isPostMidnightTravelLocked(flags: ProgressFlags): boolean {
  return flags.midnightReached && !flags.gameCompleted;
}
