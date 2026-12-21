import type { GameProgress } from './types';

const TEST_QUERY_KEY = 'dev-test';
const TEST_QUERY_VALUE = 'chapter4-transition';

export function isChapter4TestTab(): boolean {
  return (
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get(TEST_QUERY_KEY) === TEST_QUERY_VALUE
  );
}

export function openChapter4TestTab(): void {
  if (!import.meta.env.DEV) {
    return;
  }

  const url = new URL(window.location.href);
  url.searchParams.set(TEST_QUERY_KEY, TEST_QUERY_VALUE);
  window.open(url.href, '_blank', 'noopener');
}

export function createChapter4TestProgress(started: GameProgress): GameProgress {
  return {
    ...started,
    sceneId: 'village-square',
    chapter: 4,
    inventory: [
      'magnifying-glass',
      'family-photo',
      'friendship-memory',
      'experience-memory',
      'wooden-heart',
      'emergency-release-crank',
    ],
    investigationEvidence: [{ id: 'u1', sources: ['Technische Rekonstruktion'] }],
    flags: {
      ...started.flags,
      introCompleted: true,
      cabinCompleted: true,
      villageIntroCompleted: true,
      chapter1TransitionSeen: true,
      chapter2TransitionSeen: true,
      chapter3TransitionSeen: true,
      workshopUnlocked: true,
      winterheimRevelationCompleted: true,
      investigationStarted: true,
      clockOffsetPuzzleSolved: true,
      maintenanceBoxOpened: true,
      timelinePuzzleSolved: true,
      technicalReconstructionSolved: true,
      confessionCompleted: true,
      familyMemoryRecognized: true,
      discoveredFriendshipEngraving: true,
      discoveredExperienceEngraving: true,
      leftHeartHalfTaken: true,
      rightHeartHalfTaken: true,
      woodenHeartAssembled: true,
      discoveredLoveEngraving: true,
      emergencyReleaseCrankTaken: true,
    },
  };
}
