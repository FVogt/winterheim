/**
 * E4.2 — Fifth socket free-running lever (Freilauf / Rücklauf).
 */

import type { ProgressFlags } from '../game/types';
import {
  areAllMemoriesInstalled,
  type InstalledMemories,
} from './christmasClock';

export type FifthSocketLeverPosition = 'ruecklauf' | 'freilauf';

export const FIFTH_SOCKET_INSPECTION =
  'Die fünfte Fassung ist leer. Ein Hebel verbindet sie mit dem Freilauf des Uhrwerks.';

export const FIFTH_SOCKET_RUECKLAUF_FEEDBACK =
  'Das Uhrwerk kehrt wieder an seinen Ausgangspunkt zurück.';

export const FIFTH_SOCKET_START_READY_FEEDBACK =
  'Die Weihnachtsuhr ist bereit. Die Zeit kann weiterlaufen.';

export const FIFTH_SOCKET_LABEL_UNKNOWN = 'V · Unbekannte Fassung';
export const FIFTH_SOCKET_LABEL_FUTURE = 'V · Zukunft';

export function createInitialFifthSocketLever(): FifthSocketLeverPosition {
  return 'ruecklauf';
}

export function isFifthSocketLeverPosition(
  value: unknown,
): value is FifthSocketLeverPosition {
  return value === 'ruecklauf' || value === 'freilauf';
}

export function normalizeFifthSocketLever(
  value: unknown,
): FifthSocketLeverPosition {
  return isFifthSocketLeverPosition(value) ? value : 'ruecklauf';
}

/** Interactive fifth-socket puzzle after rhythm dialogue completion. */
export function isFifthSocketPuzzleAvailable(
  chapter: number,
  flags: ProgressFlags,
  installedMemories: InstalledMemories,
): boolean {
  return (
    chapter >= 5 &&
    flags.rhythmDialogueCompleted &&
    flags.rhythmPuzzleSolved &&
    areAllMemoriesInstalled(installedMemories)
  );
}

/** Revelation dialogue pending after Freilauf confirmation. */
export function isFifthSocketRevelationPending(
  chapter: number,
  flags: ProgressFlags,
): boolean {
  return (
    chapter >= 5 &&
    flags.fifthSocketFreilaufConfirmed &&
    !flags.fifthSocketRevelationCompleted
  );
}

export function getFifthSocketLabel(flags: ProgressFlags): string {
  return flags.fifthSocketRevelationCompleted
    ? FIFTH_SOCKET_LABEL_FUTURE
    : FIFTH_SOCKET_LABEL_UNKNOWN;
}

export function getFifthSocketCaption(flags: ProgressFlags): string {
  return flags.fifthSocketRevelationCompleted
    ? 'Zukunft'
    : 'Unbekannte Fassung';
}

/**
 * Full confirmation check. Documents are never required.
 * Socket V has no installable item state; emptiness is inherent.
 */
export function isFifthSocketConfigurationValid(
  chapter: number,
  flags: ProgressFlags,
  installedMemories: InstalledMemories,
  lever: FifthSocketLeverPosition,
): boolean {
  return (
    isFifthSocketPuzzleAvailable(chapter, flags, installedMemories) &&
    lever === 'freilauf'
  );
}
