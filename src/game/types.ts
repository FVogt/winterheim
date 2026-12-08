import type { DialogueTopicId } from '../data/dialogues';
import type { DocumentId } from '../data/documents';
import type { ItemId } from '../data/items';

export type ProgressFlags = {
  gameStarted: boolean;
  introCompleted: boolean;
  brassKeyTaken: boolean;
  deskUnlocked: boolean;
  chestSolved: boolean;
  crankTaken: boolean;
  villageActivated: boolean;
  doorUnlocked: boolean;
  cabinCompleted: boolean;
  villageIntroCompleted: boolean;
  bakeryUnlocked: boolean;
  mamaIntroCompleted: boolean;
  learnedMysteriousFlash: boolean;
  learnedFatherInvestigatesClock: boolean;
  learnedMissingBoyfriendAtTower: boolean;
  /** True after the chapter 1 → 2 transition screen was confirmed. */
  chapter1TransitionSeen: boolean;
};

/** Persistent progression only — no temporary UI fields. */
export type GameProgress = {
  version: number;
  sceneId: string;
  chapter: number;
  inventory: ItemId[];
  flags: ProgressFlags;
  discussedDialogueTopics: DialogueTopicId[];
};

export type ActiveOverlay =
  | { type: 'document'; documentId: DocumentId }
  | { type: 'chest-lock' }
  | { type: 'village-detail' }
  | { type: 'door-lock' }
  | { type: 'village-intro' }
  | { type: 'hints' }
  | { type: 'map' }
  | { type: 'dialogue'; npcId: string }
  | { type: 'journal' }
  | { type: 'chapter-transition' };
