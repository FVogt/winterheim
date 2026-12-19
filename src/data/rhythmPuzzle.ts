/**
 * E3 — Christmas clock rhythm mechanism (Taktwerk).
 * Static logic puzzle: four dual-impulse generators across nine beats.
 */

import type { ProgressFlags } from '../game/types';
import {
  areAllMemoriesInstalled,
  type InstalledMemories,
} from './christmasClock';

export type RhythmGeneratorId = 'I' | 'II' | 'III' | 'IV';

export type RhythmStarts = Record<RhythmGeneratorId, number>;

export const RHYTHM_GENERATOR_ORDER: readonly RhythmGeneratorId[] = [
  'I',
  'II',
  'III',
  'IV',
] as const;

export const RHYTHM_BEAT_COUNT = 9;

/** Fixed distance from first to second impulse (second = start + distance). */
export const RHYTHM_DISTANCES: Record<RhythmGeneratorId, number> = {
  I: 2,
  II: 4,
  III: 3,
  IV: 1,
};

export const RHYTHM_MIN_START: Record<RhythmGeneratorId, number> = {
  I: 1,
  II: 1,
  III: 1,
  IV: 1,
};

export const RHYTHM_MAX_START: Record<RhythmGeneratorId, number> = {
  I: 1,
  II: 5,
  III: 6,
  IV: 8,
};

export const RHYTHM_GENERATOR_LABELS: Record<
  RhythmGeneratorId,
  { roman: string; name: string }
> = {
  I: { roman: 'I', name: 'Familie' },
  II: { roman: 'II', name: 'Freundschaft' },
  III: { roman: 'III', name: 'Erlebnisse' },
  IV: { roman: 'IV', name: 'Liebe' },
};

export const RHYTHM_INSTRUCTIONS =
  'Die ersten acht Takte benötigen jeweils genau einen Impuls. Der neunte Takt muss frei bleiben. Familie gibt den ersten Impuls vor. Verschiebe die übrigen Impulsgeber, bis das Taktwerk gleichmäßig läuft.';

export const RHYTHM_INCORRECT_FEEDBACK =
  'Der Mechanismus stockt. Die Impulse sind noch nicht richtig aufeinander abgestimmt.';

export const RHYTHM_CORRECT_FEEDBACK = 'Das Taktwerk ist synchronisiert.';

export function createInitialRhythmStarts(): RhythmStarts {
  return { I: 1, II: 1, III: 1, IV: 1 };
}

export function isRhythmGeneratorId(
  value: string,
): value is RhythmGeneratorId {
  return (RHYTHM_GENERATOR_ORDER as readonly string[]).includes(value);
}

export function isStartAllowed(
  generatorId: RhythmGeneratorId,
  start: number,
): boolean {
  return (
    Number.isInteger(start) &&
    start >= RHYTHM_MIN_START[generatorId] &&
    start <= RHYTHM_MAX_START[generatorId]
  );
}

export function getImpulsePair(
  generatorId: RhythmGeneratorId,
  start: number,
): readonly [number, number] {
  return [start, start + RHYTHM_DISTANCES[generatorId]];
}

/** Counts of impulses on beats 1–9 (index 0 unused). */
export function getImpulseCountsPerBeat(starts: RhythmStarts): number[] {
  const counts = Array.from({ length: RHYTHM_BEAT_COUNT + 1 }, () => 0);
  for (const generatorId of RHYTHM_GENERATOR_ORDER) {
    const [first, second] = getImpulsePair(generatorId, starts[generatorId]);
    if (first >= 1 && first <= RHYTHM_BEAT_COUNT) {
      counts[first] += 1;
    }
    if (second >= 1 && second <= RHYTHM_BEAT_COUNT) {
      counts[second] += 1;
    }
  }
  return counts;
}

/**
 * Full configuration validity: allowed ranges + exactly one impulse on
 * beats 1–8 and zero on beat 9. Not a hardcoded solution-tuple compare.
 */
export function isRhythmConfigurationValid(starts: RhythmStarts): boolean {
  for (const generatorId of RHYTHM_GENERATOR_ORDER) {
    if (!isStartAllowed(generatorId, starts[generatorId])) {
      return false;
    }
  }

  const counts = getImpulseCountsPerBeat(starts);
  for (let beat = 1; beat <= 8; beat += 1) {
    if (counts[beat] !== 1) {
      return false;
    }
  }
  return counts[9] === 0;
}

export function canMoveRhythmGenerator(
  starts: RhythmStarts,
  generatorId: RhythmGeneratorId,
  direction: -1 | 1,
  solved: boolean,
): boolean {
  if (solved || generatorId === 'I') {
    return false;
  }
  const next = starts[generatorId] + direction;
  return isStartAllowed(generatorId, next);
}

export function applyRhythmMove(
  starts: RhythmStarts,
  generatorId: RhythmGeneratorId,
  direction: -1 | 1,
): RhythmStarts {
  if (generatorId === 'I') {
    return starts;
  }
  const next = starts[generatorId] + direction;
  if (!isStartAllowed(generatorId, next)) {
    return starts;
  }
  return {
    ...starts,
    [generatorId]: next,
  };
}

export function resetRhythmStarts(): RhythmStarts {
  return createInitialRhythmStarts();
}

/**
 * Hydrate starts. Invalid or out-of-range values fall back per generator to
 * the initial start (1). When solved, caller may force the solved snapshot.
 */
export function normalizeRhythmStarts(value: unknown): RhythmStarts {
  const initial = createInitialRhythmStarts();
  if (!value || typeof value !== 'object') {
    return initial;
  }

  const record = value as Record<string, unknown>;
  const next: RhythmStarts = { ...initial };
  for (const generatorId of RHYTHM_GENERATOR_ORDER) {
    const entry = record[generatorId];
    if (typeof entry === 'number' && isStartAllowed(generatorId, entry)) {
      next[generatorId] = entry;
    }
  }
  return next;
}

/** Unique solved starts used when restoring a solved flag with bad data. */
export const RHYTHM_SOLVED_STARTS: RhythmStarts = {
  I: 1,
  II: 4,
  III: 2,
  IV: 6,
};

/** Puzzle view may open after E2.2 dialogue and four installed memories. */
export function isRhythmPuzzleAvailable(
  chapter: number,
  flags: ProgressFlags,
  installedMemories: InstalledMemories,
): boolean {
  return (
    chapter >= 5 &&
    flags.memorySocketDialogueCompleted &&
    areAllMemoriesInstalled(installedMemories)
  );
}

/**
 * Success dialogue pending after solve, before dialogue completion.
 * Present only in the clock tower; do not interrupt other scenes.
 */
export function isRhythmDialoguePending(
  chapter: number,
  flags: ProgressFlags,
): boolean {
  return (
    chapter >= 5 &&
    flags.rhythmPuzzleSolved &&
    !flags.rhythmDialogueCompleted
  );
}
