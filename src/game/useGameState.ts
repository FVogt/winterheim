import { useEffect, useState } from 'react';
import {
  areChestWheelsCorrect,
  INITIAL_CHEST_WHEELS,
  stepChestSymbol,
  type ChestSymbolId,
} from '../data/chestLock';
import type { DialogueTopicId } from '../data/dialogues';
import { DIALOGUES } from '../data/dialogues';
import type { DocumentId } from '../data/documents';
import {
  getActiveHintGroupId,
  HINT_GROUPS,
  type HintGroupId,
} from '../data/hints';
import { hasCompletedChapter1MamaTopics } from '../data/journal';
import type { ItemId } from '../data/items';
import { getScene, type SceneId } from '../data/scenes';
import {
  DEFAULT_INSPECTION_TEXT,
  DOOR_CODE,
  goToScene,
  leaveCabinToVillage,
  markChestSolved,
  markDoorUnlocked,
  resolveHotspotActivation,
  takeBrassKey,
  takeCrank,
  type InspectionAction,
  type InspectionActionId,
} from './interactions';
import {
  clearSavedProgress,
  createStartedProgress,
  hasStartedSave,
  loadProgress,
  saveProgress,
} from './storage';
import type { ActiveOverlay, GameProgress } from './types';

function shouldShowChapter1Transition(progress: GameProgress): boolean {
  return (
    progress.chapter < 2 &&
    !progress.flags.chapter1TransitionSeen &&
    hasCompletedChapter1MamaTopics(progress.flags)
  );
}

export function useGameState() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const currentScene = getScene(progress.sceneId);
  const [hasStartedGame, setHasStartedGame] = useState(() => hasStartedSave());
  const [selectedItemId, setSelectedItemId] = useState<ItemId | null>(null);
  const [inspectionText, setInspectionText] = useState(DEFAULT_INSPECTION_TEXT);
  const [inspectionAction, setInspectionAction] = useState<InspectionAction | null>(
    null,
  );
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay | null>(null);
  const [chestWheels, setChestWheels] = useState<ChestSymbolId[]>([
    ...INITIAL_CHEST_WHEELS,
  ]);
  const [chestFeedback, setChestFeedback] = useState<string | null>(null);
  const [doorDigits, setDoorDigits] = useState('');
  const [doorFeedback, setDoorFeedback] = useState<string | null>(null);
  const [hintRevealedCounts, setHintRevealedCounts] = useState<
    Partial<Record<HintGroupId, number>>
  >({});
  const [dialogueShowFirstExchange, setDialogueShowFirstExchange] =
    useState(false);
  const [activeDialogueTopicId, setActiveDialogueTopicId] =
    useState<DialogueTopicId | null>(null);

  useEffect(() => {
    saveProgress(progress);
    setHasStartedGame(progress.flags.gameStarted || hasStartedSave());
  }, [progress]);

  const resetSessionUi = () => {
    setSelectedItemId(null);
    setInspectionText(DEFAULT_INSPECTION_TEXT);
    setInspectionAction(null);
    setActiveOverlay(null);
    setChestWheels([...INITIAL_CHEST_WHEELS]);
    setChestFeedback(null);
    setDoorDigits('');
    setDoorFeedback(null);
    setHintRevealedCounts({});
    setDialogueShowFirstExchange(false);
    setActiveDialogueTopicId(null);
  };

  const beginNewAdventure = () => {
    clearSavedProgress();
    const next = createStartedProgress();
    setProgress(next);
    resetSessionUi();
    saveProgress(next);
    setHasStartedGame(true);
  };

  const completeIntro = () => {
    setProgress((current) => ({
      ...current,
      flags: {
        ...current.flags,
        introCompleted: true,
      },
    }));
  };

  const prepareGameEntry = () => {
    if (shouldShowChapter1Transition(progress)) {
      setActiveOverlay({ type: 'chapter-transition' });
      return;
    }

    const scene = getScene(progress.sceneId);
    if (
      scene.id === 'village-square' &&
      progress.flags.cabinCompleted &&
      !progress.flags.villageIntroCompleted
    ) {
      setActiveOverlay({ type: 'village-intro' });
      return;
    }

    setActiveOverlay(null);
  };

  const activateHotspot = (hotspotId: string) => {
    if (activeOverlay) {
      return;
    }

    const result = resolveHotspotActivation({
      hotspotId,
      scene: currentScene,
      progress,
      selectedItemId,
    });

    setProgress(result.progress);
    setSelectedItemId(result.selectedItemId as ItemId | null);
    setInspectionText(result.message);
    setInspectionAction(result.action);

    if (result.openOverlay === 'village-detail') {
      setActiveOverlay({ type: 'village-detail' });
    }
  };

  const toggleInventoryItem = (itemId: ItemId) => {
    if (activeOverlay) {
      return;
    }

    setSelectedItemId((current) => (current === itemId ? null : itemId));
    setInspectionAction(null);
  };

  const openDocument = (documentId: DocumentId) => {
    setActiveOverlay({ type: 'document', documentId });
  };

  const openChestLock = () => {
    setChestFeedback(null);
    setActiveOverlay({ type: 'chest-lock' });
  };

  const openDoorLock = () => {
    setDoorFeedback(null);
    if (!progress.flags.doorUnlocked) {
      setDoorDigits('');
    }
    setActiveOverlay({ type: 'door-lock' });
  };

  const openHints = () => {
    if (
      activeOverlay?.type === 'village-intro' ||
      activeOverlay?.type === 'chapter-transition' ||
      activeOverlay?.type === 'dialogue'
    ) {
      return;
    }

    setActiveOverlay({ type: 'hints' });
  };

  const leaveCabin = () => {
    const nextProgress = leaveCabinToVillage(progress);
    setProgress(nextProgress);
    setSelectedItemId(null);
    setInspectionText(DEFAULT_INSPECTION_TEXT);
    setInspectionAction(null);

    if (!nextProgress.flags.villageIntroCompleted) {
      setActiveOverlay({ type: 'village-intro' });
    } else {
      setActiveOverlay(null);
    }
  };

  const completeVillageIntro = () => {
    setProgress((current) => ({
      ...current,
      flags: {
        ...current.flags,
        villageIntroCompleted: true,
      },
    }));
    setActiveOverlay(null);
  };

  const openMap = () => {
    if (!progress.flags.cabinCompleted) {
      return;
    }

    if (
      activeOverlay?.type === 'village-intro' ||
      activeOverlay?.type === 'chapter-transition' ||
      activeOverlay?.type === 'dialogue'
    ) {
      return;
    }

    setActiveOverlay({ type: 'map' });
  };

  const openJournal = () => {
    if (!progress.flags.cabinCompleted) {
      return;
    }

    if (
      activeOverlay?.type === 'village-intro' ||
      activeOverlay?.type === 'chapter-transition' ||
      activeOverlay?.type === 'dialogue'
    ) {
      return;
    }

    setActiveOverlay({ type: 'journal' });
  };

  const travelToMapLocation = (sceneId: SceneId) => {
    if (progress.sceneId === sceneId) {
      setActiveOverlay(null);
      return;
    }

    setProgress((current) => goToScene(current, sceneId));
    setSelectedItemId(null);
    setInspectionText(DEFAULT_INSPECTION_TEXT);
    setInspectionAction(null);
    setActiveOverlay(null);
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);
  };

  const openMamaDialogue = () => {
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(!progress.flags.mamaIntroCompleted);
    setActiveOverlay({ type: 'dialogue', npcId: 'mama' });
  };

  const continueMamaIntro = () => {
    setProgress((current) => ({
      ...current,
      flags: {
        ...current.flags,
        mamaIntroCompleted: true,
      },
    }));
    setDialogueShowFirstExchange(false);
  };

  const selectDialogueTopic = (topicId: DialogueTopicId) => {
    const dialogue = DIALOGUES.mama;
    const topic = dialogue?.topics.find((entry) => entry.id === topicId);
    if (!topic) {
      return;
    }

    setActiveDialogueTopicId(topicId);
    setProgress((current) => {
      const alreadyDiscussed = current.discussedDialogueTopics.includes(topicId);
      const nextFlags = { ...current.flags };

      if (!alreadyDiscussed && topic.unlockFlags) {
        for (const flag of topic.unlockFlags) {
          if (flag in nextFlags) {
            nextFlags[flag] = true;
          }
        }
      }

      return {
        ...current,
        flags: nextFlags,
        discussedDialogueTopics: alreadyDiscussed
          ? current.discussedDialogueTopics
          : [...current.discussedDialogueTopics, topicId],
      };
    });
  };

  const closeOverlay = () => {
    if (activeOverlay?.type === 'chapter-transition') {
      return;
    }

    if (activeOverlay?.type === 'dialogue') {
      setActiveDialogueTopicId(null);
      setDialogueShowFirstExchange(false);
      setChestFeedback(null);
      setDoorFeedback(null);

      if (shouldShowChapter1Transition(progress)) {
        setActiveOverlay({ type: 'chapter-transition' });
        return;
      }

      setActiveOverlay(null);
      return;
    }

    setActiveOverlay(null);
    setChestFeedback(null);
    setDoorFeedback(null);
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);
  };

  const completeChapterTransition = () => {
    setProgress((current) => ({
      ...current,
      chapter: Math.max(current.chapter, 2),
      flags: {
        ...current.flags,
        chapter1TransitionSeen: true,
      },
    }));
    setActiveOverlay(null);
    setChestFeedback(null);
    setDoorFeedback(null);
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);
  };

  const runInspectionAction = (actionId: InspectionActionId) => {
    if (activeOverlay) {
      return;
    }

    switch (actionId) {
      case 'take-brass-key': {
        const nextProgress = takeBrassKey(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText('In den Taschen befindet sich nichts mehr.');
        setInspectionAction(null);
        break;
      }
      case 'read-letter':
        openDocument('letter');
        break;
      case 'read-puzzle-note':
        openDocument('puzzle-note');
        break;
      case 'read-route-note':
        openDocument('route-note');
        break;
      case 'examine-chest-lock':
      case 'view-open-chest':
        openChestLock();
        break;
      case 'take-crank': {
        const nextProgress = takeCrank(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'In der offenen Truhe liegt ein Zettel: „Der Weg nach draußen“.',
        );
        setInspectionAction({
          id: 'view-open-chest',
          label: 'Truhe ansehen',
        });
        break;
      }
      case 'view-village':
        setActiveOverlay({ type: 'village-detail' });
        break;
      case 'examine-door-lock':
        openDoorLock();
        break;
      case 'leave-cabin':
        leaveCabin();
        break;
      case 'enter-bakery':
        travelToMapLocation('bakery');
        break;
      case 'talk-to-mama':
        openMamaDialogue();
        break;
      default:
        break;
    }
  };

  const stepChestWheel = (index: number, direction: -1 | 1) => {
    setChestFeedback(null);
    setChestWheels((current) =>
      current.map((symbol, wheelIndex) =>
        wheelIndex === index ? stepChestSymbol(symbol, direction) : symbol,
      ),
    );
  };

  const tryOpenChest = () => {
    if (progress.flags.chestSolved) {
      return;
    }

    if (!areChestWheelsCorrect(chestWheels)) {
      setChestFeedback('Die Truhe lässt sich noch nicht öffnen.');
      return;
    }

    const nextProgress = markChestSolved(progress);
    setProgress(nextProgress);
    setChestFeedback(null);
    setInspectionText('Klick! Die Truhe öffnet sich.');
    setInspectionAction({
      id: 'view-open-chest',
      label: 'Truhe ansehen',
    });
  };

  const collectCrankFromChest = () => {
    if (progress.flags.crankTaken) {
      return;
    }

    const nextProgress = takeCrank(progress);
    setProgress(nextProgress);
    setSelectedItemId(null);
    setInspectionText(
      'In der offenen Truhe liegt ein Zettel: „Der Weg nach draußen“.',
    );
    setInspectionAction({
      id: 'view-open-chest',
      label: 'Truhe ansehen',
    });
  };

  const enterDoorDigit = (digit: string) => {
    setDoorFeedback(null);
    setDoorDigits((current) => (current.length >= 3 ? current : `${current}${digit}`));
  };

  const backspaceDoorDigit = () => {
    setDoorFeedback(null);
    setDoorDigits((current) => current.slice(0, -1));
  };

  const tryOpenDoor = () => {
    if (progress.flags.doorUnlocked) {
      return;
    }

    if (doorDigits !== DOOR_CODE) {
      setDoorFeedback('Das Schloss lässt sich nicht öffnen.');
      return;
    }

    const nextProgress = markDoorUnlocked(progress);
    setProgress(nextProgress);
    setDoorFeedback(null);
    setDoorDigits('');
    setInspectionText('Klick! Die Tür ist geöffnet.');
    setInspectionAction({
      id: 'leave-cabin',
      label: 'Hütte verlassen',
    });
  };

  const activeHintGroupId = getActiveHintGroupId(progress.flags);
  const activeHintGroup = activeHintGroupId
    ? HINT_GROUPS[activeHintGroupId]
    : null;
  const revealedHintCount = activeHintGroupId
    ? (hintRevealedCounts[activeHintGroupId] ?? 0)
    : 0;

  const revealNextHint = () => {
    if (!activeHintGroupId || !activeHintGroup) {
      return;
    }

    setHintRevealedCounts((current) => {
      const revealed = current[activeHintGroupId] ?? 0;
      if (revealed >= activeHintGroup.hints.length) {
        return current;
      }

      return {
        ...current,
        [activeHintGroupId]: revealed + 1,
      };
    });
  };

  const resetProgress = () => {
    clearSavedProgress();
    setProgress(createStartedProgress());
    resetSessionUi();
    setHasStartedGame(true);
  };

  return {
    progress,
    currentScene,
    hasStartedGame,
    selectedItemId,
    inspectionText,
    inspectionAction,
    activeOverlay,
    chestWheels,
    chestFeedback,
    doorDigits,
    doorFeedback,
    activeHintGroup,
    revealedHintCount,
    dialogueShowFirstExchange,
    activeDialogueTopicId,
    beginNewAdventure,
    completeIntro,
    completeVillageIntro,
    prepareGameEntry,
    activateHotspot,
    toggleInventoryItem,
    runInspectionAction,
    closeOverlay,
    openHints,
    openJournal,
    revealNextHint,
    stepChestWheel,
    tryOpenChest,
    collectCrankFromChest,
    openDocument,
    enterDoorDigit,
    backspaceDoorDigit,
    tryOpenDoor,
    leaveCabin,
    openMap,
    travelToMapLocation,
    continueMamaIntro,
    selectDialogueTopic,
    completeChapterTransition,
    resetProgress,
  };
}
