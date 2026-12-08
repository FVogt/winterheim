import type { DialogueTopicId } from '../data/dialogues';
import { isSceneId } from '../data/scenes';
import type { ItemId } from '../data/items';
import type { GameProgress, ProgressFlags } from './types';

export const SAVE_STORAGE_KEY = 'winterheim.save';
export const SAVE_VERSION = 1;

const TOPIC_IDS: DialogueTopicId[] = [
  'where-am-i',
  'clock-wrong',
  'missing-boyfriend',
  'kristallweizen',
];

export function createInitialProgress(): GameProgress {
  return {
    version: SAVE_VERSION,
    sceneId: 'start-cabin',
    chapter: 1,
    inventory: [],
    discussedDialogueTopics: [],
    flags: {
      gameStarted: false,
      introCompleted: false,
      brassKeyTaken: false,
      deskUnlocked: false,
      chestSolved: false,
      crankTaken: false,
      villageActivated: false,
      doorUnlocked: false,
      cabinCompleted: false,
      villageIntroCompleted: false,
      bakeryUnlocked: false,
      mamaIntroCompleted: false,
      learnedMysteriousFlash: false,
      learnedFatherInvestigatesClock: false,
      learnedMissingBoyfriendAtTower: false,
      chapter1TransitionSeen: false,
    },
  };
}

export function createStartedProgress(): GameProgress {
  const initial = createInitialProgress();
  return {
    ...initial,
    flags: {
      ...initial.flags,
      gameStarted: true,
      introCompleted: false,
    },
  };
}

function isItemId(value: unknown): value is ItemId {
  return value === 'brass-key' || value === 'crank';
}

function isDialogueTopicId(value: unknown): value is DialogueTopicId {
  return typeof value === 'string' && TOPIC_IDS.includes(value as DialogueTopicId);
}

function hasLegacyProgress(
  flags: Record<string, unknown>,
  inventory: unknown[],
): boolean {
  return (
    inventory.length > 0 ||
    flags.brassKeyTaken === true ||
    flags.deskUnlocked === true ||
    flags.chestSolved === true ||
    flags.crankTaken === true ||
    flags.villageActivated === true ||
    flags.doorUnlocked === true ||
    flags.cabinCompleted === true
  );
}

function normalizeFlags(
  value: unknown,
  inventory: unknown[],
  chapter: number,
): ProgressFlags | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const flags = value as Record<string, unknown>;

  if (
    typeof flags.brassKeyTaken !== 'boolean' ||
    typeof flags.deskUnlocked !== 'boolean'
  ) {
    return null;
  }

  const legacyStarted = hasLegacyProgress(flags, inventory);
  const gameStarted =
    typeof flags.gameStarted === 'boolean' ? flags.gameStarted : legacyStarted;
  const introCompleted =
    typeof flags.introCompleted === 'boolean'
      ? flags.introCompleted
      : legacyStarted;
  const cabinCompleted =
    typeof flags.cabinCompleted === 'boolean' ? flags.cabinCompleted : false;

  return {
    gameStarted,
    introCompleted,
    brassKeyTaken: flags.brassKeyTaken,
    deskUnlocked: flags.deskUnlocked,
    chestSolved: typeof flags.chestSolved === 'boolean' ? flags.chestSolved : false,
    crankTaken: typeof flags.crankTaken === 'boolean' ? flags.crankTaken : false,
    villageActivated:
      typeof flags.villageActivated === 'boolean' ? flags.villageActivated : false,
    doorUnlocked: typeof flags.doorUnlocked === 'boolean' ? flags.doorUnlocked : false,
    cabinCompleted,
    villageIntroCompleted:
      typeof flags.villageIntroCompleted === 'boolean'
        ? flags.villageIntroCompleted
        : false,
    bakeryUnlocked:
      typeof flags.bakeryUnlocked === 'boolean'
        ? flags.bakeryUnlocked
        : cabinCompleted,
    mamaIntroCompleted:
      typeof flags.mamaIntroCompleted === 'boolean'
        ? flags.mamaIntroCompleted
        : false,
    learnedMysteriousFlash:
      typeof flags.learnedMysteriousFlash === 'boolean'
        ? flags.learnedMysteriousFlash
        : false,
    learnedFatherInvestigatesClock:
      typeof flags.learnedFatherInvestigatesClock === 'boolean'
        ? flags.learnedFatherInvestigatesClock
        : false,
    learnedMissingBoyfriendAtTower:
      typeof flags.learnedMissingBoyfriendAtTower === 'boolean'
        ? flags.learnedMissingBoyfriendAtTower
        : false,
    chapter1TransitionSeen:
      typeof flags.chapter1TransitionSeen === 'boolean'
        ? flags.chapter1TransitionSeen
        : chapter >= 2,
  };
}

function normalizeSceneId(sceneId: string, cabinCompleted: boolean): string {
  if (cabinCompleted && sceneId === 'start-cabin') {
    return 'village-square';
  }

  if (isSceneId(sceneId)) {
    return sceneId;
  }

  return cabinCompleted ? 'village-square' : 'start-cabin';
}

function normalizeProgress(value: unknown): GameProgress | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const save = value as Record<string, unknown>;
  if (save.version !== SAVE_VERSION) {
    return null;
  }

  if (typeof save.sceneId !== 'string' || typeof save.chapter !== 'number') {
    return null;
  }

  if (!Array.isArray(save.inventory) || !save.inventory.every(isItemId)) {
    return null;
  }

  const flags = normalizeFlags(save.flags, save.inventory, save.chapter);
  if (!flags) {
    return null;
  }

  const discussedDialogueTopics = Array.isArray(save.discussedDialogueTopics)
    ? save.discussedDialogueTopics.filter(isDialogueTopicId)
    : [];

  return {
    version: SAVE_VERSION,
    sceneId: normalizeSceneId(save.sceneId, flags.cabinCompleted),
    chapter: save.chapter,
    inventory: save.inventory,
    flags,
    discussedDialogueTopics,
  };
}

export function loadProgress(): GameProgress {
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) {
      return createInitialProgress();
    }

    const parsed: unknown = JSON.parse(raw);
    return normalizeProgress(parsed) ?? createInitialProgress();
  } catch {
    return createInitialProgress();
  }
}

export function hasStartedSave(): boolean {
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) {
      return false;
    }

    const parsed: unknown = JSON.parse(raw);
    const progress = normalizeProgress(parsed);
    return progress?.flags.gameStarted === true;
  } catch {
    return false;
  }
}

export function saveProgress(progress: GameProgress): void {
  if (!progress.flags.gameStarted) {
    return;
  }

  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota / private-mode failures; gameplay can continue in-memory.
  }
}

export function clearSavedProgress(): void {
  try {
    window.localStorage.removeItem(SAVE_STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
}
