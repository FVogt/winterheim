import type { GameProgress, ProgressFlags } from './types';

/** Chapter 4 → 5 eligibility (D7.2 / CHAPTER_04 §8.3). */
export function hasCompletedChapter4Requirements(
  flags: ProgressFlags,
  chapter: number,
): boolean {
  return (
    chapter === 4 &&
    flags.clockOffsetPuzzleSolved &&
    flags.timelinePuzzleSolved &&
    flags.technicalReconstructionSolved &&
    flags.confessionCompleted &&
    flags.familyMemoryRecognized &&
    flags.discoveredFriendshipEngraving &&
    flags.discoveredExperienceEngraving &&
    flags.discoveredLoveEngraving &&
    flags.emergencyReleaseSolved
  );
}

/**
 * Mark closing sequence pending once all Chapter 4 conditions are met.
 * `unlockingNow` true → first line „Ich glaube, das war's!“;
 * otherwise the tower was already open → „Jetzt müsste alles bereit sein.“
 */
export function applyChapter4ClosingEligibility(
  progress: GameProgress,
  options?: { unlockingNow?: boolean },
): GameProgress {
  if (progress.flags.chapter4TransitionSeen || progress.chapter !== 4) {
    return progress;
  }

  if (
    progress.flags.chapter4ClosingPending ||
    progress.flags.chapter4TransitionPending
  ) {
    return progress;
  }

  if (!hasCompletedChapter4Requirements(progress.flags, progress.chapter)) {
    return progress;
  }

  return {
    ...progress,
    flags: {
      ...progress.flags,
      chapter4ClosingPending: true,
      chapter4ClosingReturnVariant: options?.unlockingNow !== true,
    },
  };
}

/**
 * Existing saves that already satisfy all Chapter 4 conditions recover a
 * pending closing sequence without repeating puzzles or granting duplicates.
 */
export function recoverChapter4ClosingState(
  progress: GameProgress,
): GameProgress {
  if (progress.flags.chapter4TransitionSeen) {
    return progress;
  }

  if (progress.chapter !== 4) {
    return progress;
  }

  if (
    progress.flags.chapter4ClosingPending ||
    progress.flags.chapter4TransitionPending
  ) {
    return progress;
  }

  if (!hasCompletedChapter4Requirements(progress.flags, progress.chapter)) {
    return progress;
  }

  return {
    ...progress,
    flags: {
      ...progress.flags,
      chapter4ClosingPending: true,
      // Door is already unlocked in recovered saves.
      chapter4ClosingReturnVariant: true,
    },
  };
}
