import { useEffect, useState } from 'react';
import {
  areChestWheelsCorrect,
  INITIAL_CHEST_WHEELS,
  stepChestSymbol,
  type ChestSymbolId,
} from '../data/chestLock';
import {
  createEmptyDeductionDraft,
  getDeductionCase,
  validateDeductionSubmission,
  type DeductionSuspectId,
  type EvidenceLetter,
} from '../data/deduction';
import type { DialogueTopicId } from '../data/dialogues';
import { DIALOGUES } from '../data/dialogues';
import type { DocumentId } from '../data/documents';
import {
  applyClockTowerNoteDiscovery,
  CLOCK_TOWER_NOTES,
  getClockTowerNoteMetaByDocumentId,
  type ClockTowerNoteId,
} from '../data/clockTowerNotes';
import {
  getActiveHintGroup,
  getActiveHintGroupId,
  type HintGroupId,
} from '../data/hints';
import {
  appendRouteNode,
  CORRECT_ROUTE_FEEDBACK,
  createInitialRouteDraft,
  INCORRECT_ROUTE_FEEDBACK,
  isCorrectRoute,
  type RouteNodeId,
  undoRouteStep,
} from '../data/routeReconstruction';
import {
  INVESTIGATION_DOCUMENTS,
  type InvestigationDocumentId,
  type InvestigationFolderId,
} from '../data/investigationDocuments';
import { getInvestigationDocumentMetaByDocumentId } from '../data/investigationDocuments';
import {
  mergeInvestigationEvidence,
  type InvestigationEvidenceId,
} from '../data/investigationEvidence';
import {
  getJournalObjective,
  getPickupPuzzleClues,
  getRoutePuzzleClues,
  hasCompletedChapter1MamaTopics,
} from '../data/journal';
import { applyChapter4ClosingEligibility } from './chapterProgress';
import {
  applyChapter4DerivedEvidence,
  applyInvestigationDocumentDiscovery,
  applyTimelineDerivedEvidence,
  recoverEmergencyReleaseInstructions,
} from './investigationDiscovery';
import {
  CORRECT_GEAR_ORDER_ID,
  getGearOrderFeedback,
  type GearOrderId,
} from '../data/gearOrders';
import { rotateStencilOrientation } from '../data/brassStencil';
import { findCombinationRecipe } from '../data/itemCombinations';
import { getDevSampleItemIds, type ItemId } from '../data/items';
import {
  isTavernSymbolLockSolved,
  stepTavernSymbolLockWheel,
} from '../data/tavernSymbolLock';
import {
  CONTACT_PLATE_FEEDBACK_CONTACTS,
  CONTACT_PLATE_FEEDBACK_POSITIONS,
  CONTACT_PLATE_SUCCESS_FEEDBACK,
  rotateContactPlateCell,
  swapContactPlateCells,
  validateContactPlateBoard,
} from '../data/contactPlatePuzzle';
import {
  areClockOffsetsCorrect,
  CLOCK_OFFSET_CORRECT_FEEDBACK,
  CLOCK_OFFSET_INCORRECT_FEEDBACK,
  createInitialClockOffsets,
  stepClockOffset,
  type AdjustableClockId,
} from '../data/clockOffsetPuzzle';
import {
  areAllTimelineInputsFilled,
  areAllTimelineSourcesDiscovered,
  areTimelineInputsCorrect,
  createInitialTimelineDraft,
  isSelectableTimelineMinutes,
  TIMELINE_CORRECT_FEEDBACK,
  TIMELINE_INCOMPLETE_FEEDBACK,
  TIMELINE_INCORRECT_FEEDBACK,
  type TimelineEventId,
} from '../data/timelineReconstruction';
import {
  areTechnicalReconstructionEvidenceFilled,
  areTechnicalReconstructionInputsCorrect,
  areTechnicalReconstructionInputsFilled,
  createInitialTechnicalReconstructionDraft,
  getDiscoveredTechnicalObservations,
  hasTechnicalReconstructionEvidence,
  TECHNICAL_RECONSTRUCTION_CORRECT_FEEDBACK,
  TECHNICAL_RECONSTRUCTION_FIELDS,
  TECHNICAL_RECONSTRUCTION_INCORRECT_FEEDBACK,
  TECHNICAL_RECONSTRUCTION_OBSERVATIONS_FEEDBACK,
  toggleTechnicalEvidenceSelection,
  type TechnicalReconstructionFieldId,
} from '../data/technicalReconstruction';
import {
  assignTheoryEvidence,
  clearTheoryEvidence,
  isInvestigationSuspectId,
  type InvestigationSuspectId,
  type TheorySectionId,
} from '../data/suspectTheories';
import { submitTheoryConfrontation } from '../data/confrontationValidation';
import {
  buildConfrontationStorySequence,
  isConfessionSequenceId,
} from '../data/confrontationDialogues';
import {
  getMaintenanceIndicator,
  hasDiscoveredAllMaintenanceIndicators,
  MAINTENANCE_BOX_NEED_SCREWDRIVER,
  MAINTENANCE_BOX_OPEN_SUCCESS,
  MAINTENANCE_KEY_SOCKET_TEXT,
  type MaintenanceIndicatorId,
} from '../data/maintenanceBox';
import {
  FRAGMENT_DISCOVER_TEXT,
  FRAGMENT_MAGNIFY_REPEAT_TEXT,
  FRAGMENT_MAGNIFY_TEXT,
  FRAGMENT_TAKEN_SOCKET_TEXT,
  NEGATIVE_COMPARISON_TEXT,
  POSITIVE_COMPARISON_TEXT,
  W03_INSPECTION_TEXT,
} from '../data/fractureGeometry';
import {
  applyEmergencyReleaseMove,
  EMERGENCY_RELEASE_CORRECT_FEEDBACK,
  EMERGENCY_RELEASE_INCORRECT_FEEDBACK,
  isEmergencyReleaseSolved,
  pushEmergencyReleaseHistory,
  resetEmergencyRelease,
  undoEmergencyRelease,
} from '../data/emergencyRelease';
import {
  applyChristmasClockSocketTap,
  isMemorySocketCompletionPending,
  type MemorySocketId,
} from '../data/christmasClock';
import {
  applyRhythmMove,
  canMoveRhythmGenerator,
  isRhythmConfigurationValid,
  isRhythmDialoguePending,
  isRhythmPuzzleAvailable,
  resetRhythmStarts,
  RHYTHM_CORRECT_FEEDBACK,
  RHYTHM_INCORRECT_FEEDBACK,
  type RhythmGeneratorId,
} from '../data/rhythmPuzzle';
import {
  FIFTH_SOCKET_RUECKLAUF_FEEDBACK,
  getFifthSocketCaption,
  getFifthSocketLabel,
  isFifthSocketConfigurationValid,
  isFifthSocketPuzzleAvailable,
  isFifthSocketRevelationPending,
  type FifthSocketLeverPosition,
} from '../data/fifthSocket';
import {
  canLeaveWinterheim,
  isDepartureSequencePending,
} from '../data/departure';
import { isFarewellSequencePending } from '../data/farewell';
import {
  canRestoreChristmasClock,
  getCentralClockDisplay,
  isMidnightSequencePending,
  isPostMidnightTravelLocked,
} from '../data/midnight';
import {
  CORRECT_PICKUP_FEEDBACK,
  cycleScratchMark,
  INCORRECT_PICKUP_FEEDBACK,
  isCorrectPickupAssignment,
  type PickupPersonId,
} from '../data/pickupLedger';
import { getScene, type SceneId } from '../data/scenes';
import {
  applyItemUse,
  grantUniqueItems,
  tryCombineItems,
  withUniqueItem,
} from './inventory';
import {
  DEFAULT_INSPECTION_TEXT,
  DOOR_CODE,
  goToScene,
  INCORRECT_ITEM_TEXT,
  leaveCabinToVillage,
  markChestSolved,
  markDoorUnlocked,
  markGearOrderSolved,
  markPickupListSolved,
  resolveHotspotActivation,
  takeBrassKey,
  takeBrassStencil,
  takeCrank,
  takeDogLeash,
  takeDogToy,
  takeFamilyPhoto,
  takeGearW17,
  takeHideoutKey,
  takeLetterHalf,
  takeMagnifyingGlass,
  takePackageString,
  takePocketMirror,
  takeScrewdriver,
  takeSecondLetterHalf,
  takeWorkshopMagnet,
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
import {
  getNpcIntroSequenceId,
  getStorySequence,
  type StorySequenceId,
} from '../data/storySequences';
import type { ActiveOverlay, GameProgress, ProgressFlags } from './types';

const NPC_INTRO_FLAGS: Record<string, keyof ProgressFlags> = {
  mama: 'mamaIntroCompleted',
  papa: 'papaIntroCompleted',
  schwester: 'schwesterIntroCompleted',
  detective: 'detectiveIntroCompleted',
  bruder: 'bruderIntroCompleted',
  wirt: 'wirtIntroCompleted',
  koechin: 'koechinIntroCompleted',
  'beste-freundin': 'besteFreundinIntroCompleted',
};

function isNpcIntroCompleted(
  flags: ProgressFlags,
  npcId: string,
): boolean {
  const flag = NPC_INTRO_FLAGS[npcId];
  return flag ? Boolean(flags[flag]) : true;
}

function shouldShowChapter1Transition(progress: GameProgress): boolean {
  return (
    progress.chapter < 2 &&
    !progress.flags.chapter1TransitionSeen &&
    hasCompletedChapter1MamaTopics(progress.flags)
  );
}

function shouldShowChapter2Transition(progress: GameProgress): boolean {
  return (
    progress.flags.chapter2TransitionPending &&
    !progress.flags.chapter2TransitionSeen
  );
}

function shouldShowChapter3Transition(progress: GameProgress): boolean {
  return (
    progress.flags.chapter3TransitionPending &&
    !progress.flags.chapter3TransitionSeen
  );
}

function shouldShowChapter4Transition(progress: GameProgress): boolean {
  return (
    progress.flags.chapter4TransitionPending &&
    !progress.flags.chapter4TransitionSeen
  );
}

function hasCompletedChapter2Requirements(flags: ProgressFlags): boolean {
  return (
    flags.gearW17Taken &&
    flags.familyPhotoTaken &&
    flags.hideoutKeyTaken &&
    flags.gearHandedToPapa &&
    flags.discoveredPhotoEngraving &&
    flags.photoShownToPapa
  );
}

function hasCompletedChapter3Requirements(
  flags: ProgressFlags,
  chapter: number,
): boolean {
  return (
    chapter === 3 &&
    flags.familyMemoryRecognized &&
    flags.discoveredFriendshipEngraving &&
    flags.discoveredExperienceEngraving &&
    flags.contactPlatePuzzleSolved &&
    flags.winterheimRevelationCompleted
  );
}

function isGlassAndPhotoPair(firstId: ItemId, secondId: ItemId): boolean {
  return (
    (firstId === 'magnifying-glass' && secondId === 'family-photo') ||
    (firstId === 'family-photo' && secondId === 'magnifying-glass')
  );
}

function isGlassAndFriendshipMemoryPair(
  firstId: ItemId,
  secondId: ItemId,
): boolean {
  return (
    (firstId === 'magnifying-glass' && secondId === 'friendship-memory') ||
    (firstId === 'friendship-memory' && secondId === 'magnifying-glass')
  );
}

function isGlassAndExperienceMemoryPair(
  firstId: ItemId,
  secondId: ItemId,
): boolean {
  return (
    (firstId === 'magnifying-glass' && secondId === 'experience-memory') ||
    (firstId === 'experience-memory' && secondId === 'magnifying-glass')
  );
}

function isGlassAndLoveMemoryPair(
  firstId: ItemId,
  secondId: ItemId,
): boolean {
  return (
    (firstId === 'magnifying-glass' && secondId === 'wooden-heart') ||
    (firstId === 'wooden-heart' && secondId === 'magnifying-glass')
  );
}

function isMirrorAndAssembledLetterPair(
  firstId: ItemId,
  secondId: ItemId,
): boolean {
  return (
    (firstId === 'pocket-mirror' && secondId === 'assembled-letter') ||
    (firstId === 'assembled-letter' && secondId === 'pocket-mirror')
  );
}

function isStencilAndFloorPlanPair(
  firstId: ItemId,
  secondId: ItemId,
): boolean {
  return (
    (firstId === 'brass-stencil' && secondId === 'tavern-floor-plan') ||
    (firstId === 'tavern-floor-plan' && secondId === 'brass-stencil')
  );
}

function isGlassAndMetalFragmentPair(
  firstId: ItemId,
  secondId: ItemId,
): boolean {
  return (
    (firstId === 'magnifying-glass' && secondId === 'metal-fragment') ||
    (firstId === 'metal-fragment' && secondId === 'magnifying-glass')
  );
}

function isFragmentAndW03Pair(firstId: ItemId, secondId: ItemId): boolean {
  return (
    (firstId === 'metal-fragment' && secondId === 'maintenance-key-w03') ||
    (firstId === 'maintenance-key-w03' && secondId === 'metal-fragment')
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
  const [inspectionSecondaryAction, setInspectionSecondaryAction] =
    useState<InspectionAction | null>(null);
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
  const [combinationFeedback, setCombinationFeedback] = useState<string | null>(
    null,
  );
  const [orderFeedback, setOrderFeedback] = useState<string | null>(null);
  const [pickupFeedback, setPickupFeedback] = useState<string | null>(null);
  const [bellTapCount, setBellTapCount] = useState(0);
  const [letterTrayReturn, setLetterTrayReturn] = useState(false);
  const [clockTowerNotesReturn, setClockTowerNotesReturn] = useState(false);
  const [fifthSocketReturn, setFifthSocketReturn] = useState(false);
  const [investigationFolderReturn, setInvestigationFolderReturn] =
    useState<InvestigationFolderId | null>(null);
  const [journalReturn, setJournalReturn] = useState(false);
  const [clockOffsetReturn, setClockOffsetReturn] = useState(false);
  const [clockOffsetJournalReturn, setClockOffsetJournalReturn] =
    useState(false);
  const [photoDetailReturn, setPhotoDetailReturn] = useState(false);
  const [friendshipMemoryDetailReturn, setFriendshipMemoryDetailReturn] =
    useState(false);
  const [experienceMemoryDetailReturn, setExperienceMemoryDetailReturn] =
    useState(false);
  const [loveMemoryDetailReturn, setLoveMemoryDetailReturn] = useState(false);
  const [assembledLetterDetailReturn, setAssembledLetterDetailReturn] =
    useState(false);
  const [floorPlanDetailReturn, setFloorPlanDetailReturn] = useState(false);
  const [floorPlanStencilReturn, setFloorPlanStencilReturn] = useState(false);
  const [storySequenceLineIndex, setStorySequenceLineIndex] = useState(0);
  const [deductionFeedback, setDeductionFeedback] = useState<string[] | null>(
    null,
  );
  const [routeFeedback, setRouteFeedback] = useState<string | null>(null);
  const [contactPlateFeedback, setContactPlateFeedback] = useState<
    string | null
  >(null);
  const [clockOffsetFeedback, setClockOffsetFeedback] = useState<string | null>(
    null,
  );
  /** Temporary presentation state for the clock-offset overlay (not persisted). */
  const [clockOffsetDocumentsExpanded, setClockOffsetDocumentsExpanded] =
    useState(false);
  const [clockOffsetScrollTop, setClockOffsetScrollTop] = useState(0);
  const [maintenanceBoxFeedback, setMaintenanceBoxFeedback] = useState<
    string | null
  >(null);
  const [emergencyReleaseFeedback, setEmergencyReleaseFeedback] = useState<
    string | null
  >(null);
  const [emergencyReleaseReturn, setEmergencyReleaseReturn] = useState(false);
  const [christmasClockFeedback, setChristmasClockFeedback] = useState<
    string | null
  >(null);
  const [rhythmFeedback, setRhythmFeedback] = useState<string | null>(null);
  /** Temporary UI selection for the rhythm mechanism (not persisted). */
  const [selectedRhythmGeneratorId, setSelectedRhythmGeneratorId] =
    useState<RhythmGeneratorId>('II');
  const [fifthSocketFeedback, setFifthSocketFeedback] = useState<string | null>(
    null,
  );
  const [maintenanceBoxScrollTop, setMaintenanceBoxScrollTop] = useState(0);
  const [maintenanceBoxReturn, setMaintenanceBoxReturn] = useState(false);
  const [timelineReturn, setTimelineReturn] = useState(false);
  const [timelineJournalReturn, setTimelineJournalReturn] = useState(false);
  const [timelineFeedback, setTimelineFeedback] = useState<string | null>(null);
  const [timelineDocumentsExpanded, setTimelineDocumentsExpanded] =
    useState(false);
  const [timelineScrollTop, setTimelineScrollTop] = useState(0);
  const [technicalReturn, setTechnicalReturn] = useState(false);
  const [technicalJournalReturn, setTechnicalJournalReturn] = useState(false);
  const [technicalFeedback, setTechnicalFeedback] = useState<string | null>(
    null,
  );
  const [technicalDocumentsExpanded, setTechnicalDocumentsExpanded] =
    useState(false);
  const [technicalScrollTop, setTechnicalScrollTop] = useState(0);

  useEffect(() => {
    saveProgress(progress);
    setHasStartedGame(progress.flags.gameStarted || hasStartedSave());
  }, [progress]);

  useEffect(() => {
    if (selectedItemId && !progress.inventory.includes(selectedItemId)) {
      setSelectedItemId(null);
    }
  }, [progress.inventory, selectedItemId]);

  const resetSessionUi = () => {
    setSelectedItemId(null);
    setInspectionText(DEFAULT_INSPECTION_TEXT);
    setInspectionAction(null);
    setInspectionSecondaryAction(null);
    setActiveOverlay(null);
    setChestWheels([...INITIAL_CHEST_WHEELS]);
    setChestFeedback(null);
    setDoorDigits('');
    setDoorFeedback(null);
    setHintRevealedCounts({});
    setDialogueShowFirstExchange(false);
    setActiveDialogueTopicId(null);
    setCombinationFeedback(null);
    setOrderFeedback(null);
    setPickupFeedback(null);
    setBellTapCount(0);
    setLetterTrayReturn(false);
    setClockTowerNotesReturn(false);
    setFifthSocketReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setPhotoDetailReturn(false);
    setFriendshipMemoryDetailReturn(false);
    setAssembledLetterDetailReturn(false);
    setFloorPlanDetailReturn(false);
    setFloorPlanStencilReturn(false);
    setStorySequenceLineIndex(0);
    setDeductionFeedback(null);
    setRouteFeedback(null);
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

  const prepareGameEntry = (resuming = false) => {
    if (shouldShowChapter1Transition(progress)) {
      setActiveOverlay({ type: 'chapter-transition', variant: 'chapter1' });
      return;
    }

    if (shouldShowChapter2Transition(progress)) {
      setActiveOverlay({ type: 'chapter-transition', variant: 'chapter2' });
      return;
    }

    if (shouldShowChapter3Transition(progress)) {
      setActiveOverlay({ type: 'chapter-transition', variant: 'chapter3' });
      return;
    }

    if (shouldShowChapter4Transition(progress)) {
      setActiveOverlay({ type: 'chapter-transition', variant: 'chapter4' });
      return;
    }

    const scene = getScene(progress.sceneId);
    if (
      scene.id === 'clock-tower' &&
      progress.chapter >= 5 &&
      progress.flags.chapter4TransitionSeen &&
      !progress.flags.clockTowerReunionCompleted
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'clock-tower-reunion',
      });
      return;
    }

    if (
      scene.id === 'clock-tower' &&
      isMemorySocketCompletionPending(progress)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'memory-socket-completion',
      });
      return;
    }

    if (
      scene.id === 'clock-tower' &&
      isRhythmDialoguePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'rhythm-mechanism-completion',
      });
      return;
    }

    if (
      scene.id === 'clock-tower' &&
      isFifthSocketRevelationPending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'fifth-socket-revelation',
      });
      return;
    }

    if (
      scene.id === 'clock-tower' &&
      isMidnightSequencePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'midnight-restoration',
      });
      return;
    }

    if (
      scene.id === 'clock-tower' &&
      isFarewellSequencePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'clock-tower-farewell',
      });
      return;
    }

    if (
      scene.id === 'clock-tower' &&
      isDepartureSequencePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'winterheim-departure',
      });
      return;
    }

    if (
      scene.id === 'village-square' &&
      progress.flags.cabinCompleted &&
      !progress.flags.villageIntroCompleted
    ) {
      setActiveOverlay({ type: 'village-intro' });
      return;
    }

    if (resuming && progress.flags.cabinCompleted) {
      const objective = getJournalObjective(progress.flags);
      if (objective) {
        setInspectionText(`Aktuelles Ziel · ${objective}`);
      }
    }
    setActiveOverlay(null);
  };

  const activateHotspot = (hotspotId: string) => {
    if (activeOverlay) {
      return;
    }

    if (
      hotspotId === 'clock-tower' &&
      currentScene.id === 'village-square' &&
      progress.flags.chapter4ClosingPending &&
      !progress.flags.chapter4TransitionPending &&
      !progress.flags.chapter4TransitionSeen
    ) {
      const sequenceId = progress.flags.chapter4ClosingReturnVariant
        ? 'chapter4-closing-return'
        : 'chapter4-closing';
      setSelectedItemId(null);
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId,
      });
      return;
    }

    if (
      hotspotId === 'workshop-damaged-spanner' &&
      selectedItemId === 'metal-fragment' &&
      progress.inventory.includes('metal-fragment')
    ) {
      setProgress((current) => {
        const nextEvidence = mergeInvestigationEvidence(
          current.investigationEvidence,
          [
            { id: 'v4', source: 'Werkzeuginspektion' },
            { id: 'v5', source: 'Vergleich Fragment und Schraubenschlüssel' },
          ],
        );
        if (nextEvidence === current.investigationEvidence) {
          return current;
        }
        return {
          ...current,
          investigationEvidence: nextEvidence,
        };
      });
      setSelectedItemId(null);
      setInspectionText(NEGATIVE_COMPARISON_TEXT);
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      setActiveOverlay({ type: 'fracture-comparison', variant: 'mismatch' });
      return;
    }

    const nextBellCount =
      currentScene.id === 'post-office' && hotspotId === 'service-bell'
        ? bellTapCount + 1
        : bellTapCount;

    if (currentScene.id === 'post-office' && hotspotId === 'service-bell') {
      setBellTapCount(nextBellCount);
    }

    const result = resolveHotspotActivation({
      hotspotId,
      scene: currentScene,
      progress,
      selectedItemId,
      bellTapCount: Math.max(0, nextBellCount - 1),
    });

    setProgress(result.progress);
    setSelectedItemId(result.selectedItemId as ItemId | null);
    setInspectionText(result.message);
    setInspectionAction(result.action);
    setInspectionSecondaryAction(result.secondaryAction ?? null);

    if (result.openOverlay === 'village-detail') {
      setActiveOverlay({ type: 'village-detail' });
    } else if (result.openOverlay === 'blueprint') {
      setActiveOverlay({ type: 'blueprint' });
    } else if (result.openOverlay === 'order-archive') {
      setOrderFeedback(null);
      setActiveOverlay({ type: 'order-archive' });
    } else if (result.openOverlay === 'pickup-ledger') {
      setPickupFeedback(null);
      setActiveOverlay({ type: 'pickup-ledger' });
    } else if (result.openOverlay === 'letter-tray') {
      setLetterTrayReturn(false);
      setActiveOverlay({ type: 'letter-tray' });
    } else if (result.openOverlay === 'footprint-detail') {
      setActiveOverlay({ type: 'footprint-detail' });
    } else if (result.openOverlay === 'shoe-sole-detail') {
      setActiveOverlay({ type: 'shoe-sole-detail' });
    } else if (result.openOverlay === 'paw-trail-detail') {
      setActiveOverlay({ type: 'paw-trail-detail' });
    } else if (result.openOverlay === 'paw-reference-detail') {
      setActiveOverlay({ type: 'paw-reference-detail' });
    } else if (result.openOverlay === 'route-reconstruction') {
      setRouteFeedback(
        progress.flags.routeReconstructionSolved
          ? CORRECT_ROUTE_FEEDBACK
          : null,
      );
      setActiveOverlay({ type: 'route-reconstruction' });
    } else if (result.openOverlay === 'photo-frame-detail') {
      setActiveOverlay({ type: 'photo-frame-detail' });
    } else if (result.openOverlay === 'filing-cabinet-detail') {
      setActiveOverlay({ type: 'filing-cabinet-detail' });
    } else if (result.openOverlay === 'bookshelf-side-detail') {
      setActiveOverlay({ type: 'bookshelf-side-detail' });
    } else if (result.openOverlay === 'maintenance-box') {
      setMaintenanceBoxFeedback(
        result.progress.flags.maintenanceBoxOpened &&
          !progress.flags.maintenanceBoxOpened
          ? MAINTENANCE_BOX_OPEN_SUCCESS
          : null,
      );
      setMaintenanceBoxReturn(false);
      setActiveOverlay({ type: 'maintenance-box' });
    } else if (result.openOverlay === 'christmas-clock') {
      setChristmasClockFeedback(null);
      if (isMemorySocketCompletionPending(result.progress)) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'memory-socket-completion',
        });
      } else if (
        isRhythmDialoguePending(
          result.progress.chapter,
          result.progress.flags,
        )
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'rhythm-mechanism-completion',
        });
      } else if (
        isFifthSocketRevelationPending(
          result.progress.chapter,
          result.progress.flags,
        )
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'fifth-socket-revelation',
        });
      } else if (
        isMidnightSequencePending(
          result.progress.chapter,
          result.progress.flags,
        )
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'midnight-restoration',
        });
      } else if (
        isFarewellSequencePending(
          result.progress.chapter,
          result.progress.flags,
        )
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'clock-tower-farewell',
        });
      } else if (
        isDepartureSequencePending(
          result.progress.chapter,
          result.progress.flags,
        )
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'winterheim-departure',
        });
      } else {
        setActiveOverlay({ type: 'christmas-clock' });
      }
    }

    if (result.openStorySequence) {
      setStorySequenceLineIndex(0);
      setActiveDialogueTopicId(null);
      setDialogueShowFirstExchange(false);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: result.openStorySequence,
      });
    }
  };

  const returnToNpcDialogue = (npcId: string) => {
    setStorySequenceLineIndex(0);
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);
    setActiveOverlay({ type: 'dialogue', npcId });
  };

  const applySourceTopicCompletion = (topicId: DialogueTopicId) => {
    const topic = Object.values(DIALOGUES)
      .flatMap((dialogue) => dialogue.topics)
      .find((entry) => entry.id === topicId);

    if (!topic) {
      return;
    }

    setProgress((current) => {
      const alreadyDiscussed =
        current.discussedDialogueTopics.includes(topicId);
      const nextFlags = { ...current.flags };
      let nextInventory = current.inventory;
      const nextEvidence = topic.discoverEvidence
        ? mergeInvestigationEvidence(
            current.investigationEvidence,
            topic.discoverEvidence,
          )
        : current.investigationEvidence;

      if (!alreadyDiscussed && topic.unlockFlags) {
        for (const flag of topic.unlockFlags) {
          if (flag in nextFlags) {
            nextFlags[flag] = true;
          }
        }
      }

      if (!alreadyDiscussed && topic.grantItem) {
        nextInventory = withUniqueItem(nextInventory, topic.grantItem);
      }

      let nextProgress = applyTimelineDerivedEvidence({
        ...current,
        inventory: nextInventory,
        flags: nextFlags,
        investigationEvidence: nextEvidence,
        discussedDialogueTopics: alreadyDiscussed
          ? current.discussedDialogueTopics
          : [...current.discussedDialogueTopics, topicId],
      });

      if (topic.discoverInvestigationDocument) {
        const documentId = topic.discoverInvestigationDocument;
        const needsDocument =
          !alreadyDiscussed ||
          !nextProgress.discoveredInvestigationDocuments.includes(documentId);
        if (needsDocument) {
          nextProgress = applyInvestigationDocumentDiscovery(
            nextProgress,
            documentId,
          );
        }
      }

      return nextProgress;
    });
  };

  const toggleInventoryItem = (itemId: ItemId) => {
    if (activeOverlay && activeOverlay.type !== 'christmas-clock') {
      return;
    }

    setSelectedItemId((current) => (current === itemId ? null : itemId));
    setInspectionAction(null);
    if (activeOverlay?.type === 'christmas-clock') {
      setChristmasClockFeedback(null);
    }
  };

  const openInventory = () => {
    if (
      activeOverlay?.type === 'village-intro' ||
      activeOverlay?.type === 'chapter-transition' ||
      activeOverlay?.type === 'dialogue' ||
      activeOverlay?.type === 'story-sequence' ||
      activeOverlay?.type === 'christmas-clock' ||
      activeOverlay?.type === 'rhythm-mechanism' ||
      activeOverlay?.type === 'fifth-socket'
    ) {
      return;
    }

    if (activeOverlay?.type === 'photo-frame-detail') {
      setPhotoDetailReturn(true);
    }

    if (activeOverlay?.type === 'friendship-memory-detail') {
      setFriendshipMemoryDetailReturn(true);
    }

    if (activeOverlay?.type === 'experience-memory-detail') {
      setExperienceMemoryDetailReturn(true);
    }

    if (activeOverlay?.type === 'love-memory-detail') {
      setLoveMemoryDetailReturn(true);
    }

    if (activeOverlay?.type === 'assembled-letter-detail') {
      setAssembledLetterDetailReturn(true);
    }

    if (activeOverlay?.type === 'tavern-floor-plan-detail') {
      setFloorPlanDetailReturn(true);
      setFloorPlanStencilReturn(activeOverlay.stencilApplied);
    }

    setCombinationFeedback(null);
    setActiveOverlay({ type: 'inventory' });
  };

  const discoverStencilFloorPlan = () => {
    setProgress((current) => {
      if (current.flags.stencilFloorPlanDiscovered) {
        return current;
      }

      return {
        ...current,
        flags: {
          ...current.flags,
          stencilFloorPlanDiscovered: true,
        },
        stencilOrientation: 'east',
      };
    });
  };

  const openFloorPlanDetail = (options?: { stencilApplied?: boolean }) => {
    const stencilApplied = options?.stencilApplied ?? false;
    setFloorPlanDetailReturn(false);
    setFloorPlanStencilReturn(false);
    setPhotoDetailReturn(false);
    setFriendshipMemoryDetailReturn(false);
    setAssembledLetterDetailReturn(false);
    setActiveOverlay({
      type: 'tavern-floor-plan-detail',
      stencilApplied,
    });
  };

  const applyStencilToFloorPlan = (options?: { fromDiscovery?: boolean }) => {
    const firstDiscovery = !progress.flags.stencilFloorPlanDiscovered;
    discoverStencilFloorPlan();

    if (firstDiscovery || options?.fromDiscovery) {
      setCombinationFeedback(
        firstDiscovery
          ? 'Die Messingschablone passt genau auf den Bauplan.'
          : 'Die Messingschablone liegt wieder auf dem Bauplan.',
      );
    }

    openFloorPlanDetail({ stencilApplied: true });
  };

  const revealPhotoEngraving = () => {
    setProgress((current) =>
      current.flags.discoveredPhotoEngraving
        ? current
        : {
            ...current,
            flags: {
              ...current.flags,
              discoveredPhotoEngraving: true,
            },
          },
    );
  };

  const revealFriendshipEngraving = () => {
    setProgress((current) => {
      if (current.flags.discoveredFriendshipEngraving) {
        return current;
      }

      const nextFlags = {
        ...current.flags,
        discoveredFriendshipEngraving: true,
      };

      return {
        ...current,
        flags: {
          ...nextFlags,
          chapter3TransitionPending: hasCompletedChapter3Requirements(
            nextFlags,
            current.chapter,
          )
            ? true
            : current.flags.chapter3TransitionPending,
        },
      };
    });
  };

  const revealExperienceEngraving = () => {
    setProgress((current) => {
      if (current.flags.discoveredExperienceEngraving) {
        return current;
      }

      const nextFlags = {
        ...current.flags,
        discoveredExperienceEngraving: true,
      };

      return {
        ...current,
        flags: {
          ...nextFlags,
          chapter3TransitionPending: hasCompletedChapter3Requirements(
            nextFlags,
            current.chapter,
          )
            ? true
            : current.flags.chapter3TransitionPending,
        },
      };
    });
  };

  const revealLoveEngraving = () => {
    setProgress((current) => {
      if (current.flags.discoveredLoveEngraving) {
        return current;
      }

      return applyChapter4ClosingEligibility({
        ...current,
        flags: {
          ...current.flags,
          discoveredLoveEngraving: true,
        },
      });
    });
  };

  const maybeOpenChapter3Transition = (nextProgress?: GameProgress) => {
    const snapshot = nextProgress ?? progress;
    if (shouldShowChapter3Transition(snapshot)) {
      setActiveOverlay({ type: 'chapter-transition', variant: 'chapter3' });
      return true;
    }

    return false;
  };

  const markAssembledLetterInspected = () => {
    setProgress((current) =>
      current.flags.assembledLetterInspected
        ? current
        : {
            ...current,
            flags: {
              ...current.flags,
              assembledLetterInspected: true,
            },
          },
    );
  };

  const openAssembledLetterDetail = () => {
    markAssembledLetterInspected();
    setAssembledLetterDetailReturn(false);
    setPhotoDetailReturn(false);
    setFriendshipMemoryDetailReturn(false);
    setFloorPlanDetailReturn(false);
    setFloorPlanStencilReturn(false);
    setActiveOverlay({ type: 'assembled-letter-detail' });
  };

  const decodeSecretLetter = (options?: { alreadyDecoded: boolean }) => {
    const alreadyDecoded =
      options?.alreadyDecoded ?? progress.flags.secretLetterDecoded;

    setProgress((current) =>
      current.flags.secretLetterDecoded
        ? current
        : {
            ...current,
            flags: {
              ...current.flags,
              secretLetterDecoded: true,
              assembledLetterInspected: true,
            },
          },
    );

    setInspectionText(
      alreadyDecoded
        ? 'Im Spiegel bleibt die verborgene Nachricht klar lesbar.'
        : 'Im Spiegel wird die verborgene Nachricht lesbar.',
    );
  };

  const useInventoryItemFromOverlay = (itemId: ItemId) => {
    if (!progress.inventory.includes(itemId)) {
      return;
    }

    setInspectionAction(null);
    setCombinationFeedback(null);

    if (itemId === 'family-photo') {
      setSelectedItemId(null);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'photo-frame-detail' });
      return;
    }

    if (itemId === 'friendship-memory') {
      setSelectedItemId(null);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'friendship-memory-detail' });
      return;
    }

    if (itemId === 'experience-memory') {
      setSelectedItemId(null);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'experience-memory-detail' });
      return;
    }

    if (itemId === 'wooden-heart') {
      setSelectedItemId(null);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'love-memory-detail' });
      return;
    }

    if (itemId === 'assembled-letter') {
      setSelectedItemId(null);
      openAssembledLetterDetail();
      return;
    }

    if (itemId === 'tavern-delivery-list') {
      setSelectedItemId(null);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setFloorPlanDetailReturn(false);
      setFloorPlanStencilReturn(false);
      setActiveOverlay({ type: 'tavern-delivery-list-detail' });
      return;
    }

    if (itemId === 'tavern-floor-plan') {
      setSelectedItemId(null);
      openFloorPlanDetail({
        stencilApplied: Boolean(floorPlanDetailReturn && floorPlanStencilReturn),
      });
      return;
    }

    if (
      itemId === 'brass-stencil' &&
      progress.inventory.includes('tavern-floor-plan') &&
      (activeOverlay?.type === 'tavern-floor-plan-detail' ||
        floorPlanDetailReturn)
    ) {
      setSelectedItemId(null);
      applyStencilToFloorPlan({ fromDiscovery: true });
      return;
    }

    if (
      itemId === 'magnifying-glass' &&
      (activeOverlay?.type === 'photo-frame-detail' || photoDetailReturn)
    ) {
      revealPhotoEngraving();
      setSelectedItemId('magnifying-glass');
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'photo-frame-detail' });
      return;
    }

    if (
      itemId === 'magnifying-glass' &&
      (activeOverlay?.type === 'friendship-memory-detail' ||
        friendshipMemoryDetailReturn)
    ) {
      revealFriendshipEngraving();
      setSelectedItemId('magnifying-glass');
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'friendship-memory-detail' });
      return;
    }

    if (
      itemId === 'magnifying-glass' &&
      (activeOverlay?.type === 'experience-memory-detail' ||
        experienceMemoryDetailReturn)
    ) {
      revealExperienceEngraving();
      setSelectedItemId('magnifying-glass');
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'experience-memory-detail' });
      return;
    }

    if (
      itemId === 'magnifying-glass' &&
      (activeOverlay?.type === 'love-memory-detail' || loveMemoryDetailReturn)
    ) {
      revealLoveEngraving();
      setSelectedItemId('magnifying-glass');
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'love-memory-detail' });
      return;
    }

    if (
      itemId === 'pocket-mirror' &&
      (activeOverlay?.type === 'assembled-letter-detail' ||
        assembledLetterDetailReturn)
    ) {
      const alreadyDecoded = progress.flags.secretLetterDecoded;
      decodeSecretLetter({ alreadyDecoded });
      setCombinationFeedback(
        alreadyDecoded
          ? 'Im Spiegel bleibt die verborgene Nachricht klar lesbar.'
          : 'Im Spiegel wird die verborgene Nachricht lesbar.',
      );
      setSelectedItemId('pocket-mirror');
      openAssembledLetterDetail();
      return;
    }

    if (
      itemId === 'screwdriver' &&
      activeOverlay?.type === 'maintenance-box'
    ) {
      if (progress.flags.maintenanceBoxOpened) {
        setMaintenanceBoxFeedback(
          'Die Abdeckung ist bereits geöffnet. Der Schraubendreher bleibt bei dir.',
        );
        setSelectedItemId(null);
        return;
      }

      setProgress((current) =>
        applyItemUse(current, 'screwdriver', {
          consume: false,
          flags: { maintenanceBoxOpened: true },
        }),
      );
      setMaintenanceBoxFeedback(MAINTENANCE_BOX_OPEN_SUCCESS);
      setSelectedItemId(null);
      return;
    }

    // Verwenden always runs from the inventory overlay, so do not require
    // activeOverlay === 'maintenance-box' (that branch was unreachable).
    if (
      itemId === 'emergency-release-crank' &&
      progress.flags.maintenanceBoxOpened
    ) {
      openEmergencyReleasePuzzle({ usingCrank: true });
      return;
    }

    if (
      (itemId === 'crank' || itemId === 'maintenance-key-w03') &&
      activeOverlay?.type === 'maintenance-box' &&
      progress.flags.maintenanceBoxOpened
    ) {
      setMaintenanceBoxFeedback(INCORRECT_ITEM_TEXT);
      setSelectedItemId(null);
      return;
    }

    setSelectedItemId(itemId);
    setPhotoDetailReturn(false);
    setFriendshipMemoryDetailReturn(false);
    setAssembledLetterDetailReturn(false);
    setActiveOverlay(null);
  };

  const clearCombinationFeedback = () => {
    setCombinationFeedback(null);
  };

  const combineInventoryItems = (
    firstId: ItemId,
    secondId: ItemId,
  ): ItemId | null => {
    if (isGlassAndPhotoPair(firstId, secondId)) {
      if (
        !progress.inventory.includes('magnifying-glass') ||
        !progress.inventory.includes('family-photo')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      const alreadyDiscovered = progress.flags.discoveredPhotoEngraving;
      revealPhotoEngraving();
      setCombinationFeedback(
        alreadyDiscovered
          ? 'Die Gravur auf der Rückseite bleibt unter der Lupe klar lesbar.'
          : 'Unter der Lupe wird die winzige Gravur auf der Rückseite lesbar.',
      );
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'photo-frame-detail' });
      return 'family-photo';
    }

    if (isGlassAndFriendshipMemoryPair(firstId, secondId)) {
      if (
        !progress.inventory.includes('magnifying-glass') ||
        !progress.inventory.includes('friendship-memory')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      const alreadyDiscovered = progress.flags.discoveredFriendshipEngraving;
      revealFriendshipEngraving();
      setCombinationFeedback(
        alreadyDiscovered
          ? 'Die Gravur am Holzsockel bleibt unter der Lupe klar lesbar.'
          : 'Unter der Lupe wird die winzige Gravur am Holzsockel lesbar.',
      );
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'friendship-memory-detail' });
      return 'friendship-memory';
    }

    if (isGlassAndExperienceMemoryPair(firstId, secondId)) {
      if (
        !progress.inventory.includes('magnifying-glass') ||
        !progress.inventory.includes('experience-memory')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      const alreadyDiscovered = progress.flags.discoveredExperienceEngraving;
      revealExperienceEngraving();
      setCombinationFeedback(
        alreadyDiscovered
          ? 'Die Gravur auf dem Einband bleibt unter der Lupe klar lesbar.'
          : 'Unter der Lupe wird die winzige Gravur auf dem Einband lesbar.',
      );
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'experience-memory-detail' });
      return 'experience-memory';
    }

    if (isGlassAndLoveMemoryPair(firstId, secondId)) {
      if (
        !progress.inventory.includes('magnifying-glass') ||
        !progress.inventory.includes('wooden-heart')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      const alreadyDiscovered = progress.flags.discoveredLoveEngraving;
      revealLoveEngraving();
      setCombinationFeedback(
        alreadyDiscovered
          ? 'Die Gravur auf dem Holzherz bleibt unter der Lupe klar lesbar.'
          : 'Unter der Lupe wird die Gravur über beide Holzhälften lesbar.',
      );
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'love-memory-detail' });
      return 'wooden-heart';
    }

    if (isGlassAndMetalFragmentPair(firstId, secondId)) {
      if (
        !progress.inventory.includes('magnifying-glass') ||
        !progress.inventory.includes('metal-fragment')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      const alreadyDiscovered = progress.flags.discoveredMetalFragmentFracture;
      setProgress((current) => {
        const nextEvidence = mergeInvestigationEvidence(
          current.investigationEvidence,
          [{ id: 'obs-fragment-fracture', source: 'Lupe' }],
        );
        if (
          current.flags.discoveredMetalFragmentFracture &&
          nextEvidence === current.investigationEvidence
        ) {
          return current;
        }
        return {
          ...current,
          flags: {
            ...current.flags,
            discoveredMetalFragmentFracture: true,
          },
          investigationEvidence: nextEvidence,
        };
      });
      setCombinationFeedback(
        alreadyDiscovered
          ? FRAGMENT_MAGNIFY_REPEAT_TEXT
          : FRAGMENT_MAGNIFY_TEXT,
      );
      return 'metal-fragment';
    }

    if (isFragmentAndW03Pair(firstId, secondId)) {
      if (
        !progress.inventory.includes('metal-fragment') ||
        !progress.inventory.includes('maintenance-key-w03')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      setProgress((current) => {
        const nextEvidence = mergeInvestigationEvidence(
          current.investigationEvidence,
          [{ id: 'v1', source: 'Vergleich Fragment und W-03' }],
        );
        if (nextEvidence === current.investigationEvidence) {
          return current;
        }
        return {
          ...current,
          investigationEvidence: nextEvidence,
        };
      });
      setCombinationFeedback(POSITIVE_COMPARISON_TEXT);
      setActiveOverlay({ type: 'fracture-comparison', variant: 'match' });
      return 'maintenance-key-w03';
    }

    if (isMirrorAndAssembledLetterPair(firstId, secondId)) {
      if (
        !progress.inventory.includes('pocket-mirror') ||
        !progress.inventory.includes('assembled-letter')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      const alreadyDecoded = progress.flags.secretLetterDecoded;
      decodeSecretLetter({ alreadyDecoded });
      setCombinationFeedback(
        alreadyDecoded
          ? 'Im Spiegel bleibt die verborgene Nachricht klar lesbar.'
          : 'Im Spiegel wird die verborgene Nachricht lesbar.',
      );
      openAssembledLetterDetail();
      return 'assembled-letter';
    }

    if (isStencilAndFloorPlanPair(firstId, secondId)) {
      if (
        !progress.inventory.includes('brass-stencil') ||
        !progress.inventory.includes('tavern-floor-plan')
      ) {
        setCombinationFeedback('Das scheint hier nicht zu funktionieren.');
        return null;
      }

      applyStencilToFloorPlan({ fromDiscovery: true });
      return 'tavern-floor-plan';
    }

    const result = tryCombineItems(progress, firstId, secondId);
    setCombinationFeedback(result.message);

    if (!result.ok) {
      return null;
    }

    setProgress(result.progress);

    if (
      selectedItemId &&
      !result.progress.inventory.includes(selectedItemId)
    ) {
      setSelectedItemId(null);
    }

    const recipe = findCombinationRecipe(firstId, secondId);
    if (recipe?.result === 'assembled-letter') {
      openAssembledLetterDetail();
    }

    if (recipe?.result === 'wooden-heart') {
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'love-memory-detail' });
    }

    return recipe?.result ?? null;
  };

  const grantDevSampleItems = () => {
    if (!import.meta.env.DEV) {
      return;
    }

    const sampleIds = getDevSampleItemIds();
    if (sampleIds.length === 0) {
      return;
    }

    setProgress((current) => grantUniqueItems(current, sampleIds));
    setCombinationFeedback(null);
  };

  const openDocument = (
    documentId: DocumentId,
    options: {
      fromLetterTray?: boolean;
      fromClockTowerNotes?: boolean;
      fromFifthSocket?: boolean;
      fromInvestigationFolder?: InvestigationFolderId | null;
      fromJournal?: boolean;
      fromClockOffset?: boolean;
      fromMaintenanceBox?: boolean;
      fromEmergencyRelease?: boolean;
      fromTimeline?: boolean;
      fromTechnical?: boolean;
    } = {},
  ) => {
    setLetterTrayReturn(options.fromLetterTray === true);
    setClockTowerNotesReturn(options.fromClockTowerNotes === true);
    setFifthSocketReturn(options.fromFifthSocket === true);
    setInvestigationFolderReturn(options.fromInvestigationFolder ?? null);
    setJournalReturn(options.fromJournal === true);
    setClockOffsetReturn(options.fromClockOffset === true);
    setMaintenanceBoxReturn(options.fromMaintenanceBox === true);
    setEmergencyReleaseReturn(options.fromEmergencyRelease === true);
    setTimelineReturn(options.fromTimeline === true);
    setTechnicalReturn(options.fromTechnical === true);

    const investigationMeta = getInvestigationDocumentMetaByDocumentId(documentId);
    if (investigationMeta) {
      setProgress((current) =>
        applyInvestigationDocumentDiscovery(current, investigationMeta.id),
      );
    }

    const clockTowerNoteMeta = getClockTowerNoteMetaByDocumentId(documentId);
    if (clockTowerNoteMeta) {
      setProgress((current) => {
        const nextDiscovered = applyClockTowerNoteDiscovery(
          current.discoveredClockTowerNotes,
          clockTowerNoteMeta.id,
        );
        if (nextDiscovered === current.discoveredClockTowerNotes) {
          return current;
        }
        return {
          ...current,
          discoveredClockTowerNotes: [...nextDiscovered],
        };
      });
    }

    setActiveOverlay({ type: 'document', documentId });
  };

  const openClockTowerNotes = () => {
    setLetterTrayReturn(false);
    setClockTowerNotesReturn(false);
    setFifthSocketReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setClockOffsetReturn(false);
    setMaintenanceBoxReturn(false);
    setTimelineReturn(false);
    setTechnicalReturn(false);
    setActiveOverlay({ type: 'clock-tower-notes' });
  };

  const openClockTowerNoteFromDesk = (noteId: ClockTowerNoteId) => {
    const meta = CLOCK_TOWER_NOTES[noteId];
    openDocument(meta.documentId, { fromClockTowerNotes: true });
  };

  const openInvestigationFolder = (folderId: InvestigationFolderId) => {
    setLetterTrayReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setClockOffsetReturn(false);
    setMaintenanceBoxReturn(false);
    setTimelineReturn(false);
    setTechnicalReturn(false);
    setActiveOverlay({ type: 'investigation-folder', folderId });
  };

  const openInvestigationDocumentFromFolder = (
    documentId: InvestigationDocumentId,
  ) => {
    const folderId =
      activeOverlay?.type === 'investigation-folder'
        ? activeOverlay.folderId
        : null;
    const meta = INVESTIGATION_DOCUMENTS[documentId];
    openDocument(meta.documentId, {
      fromInvestigationFolder: folderId,
    });
  };

  const openInvestigationDocumentFromJournal = (
    documentId: InvestigationDocumentId,
  ) => {
    const meta = INVESTIGATION_DOCUMENTS[documentId];
    openDocument(meta.documentId, { fromJournal: true });
  };

  const openClockOffsetReconstruction = () => {
    setClockOffsetFeedback(
      progress.flags.clockOffsetPuzzleSolved
        ? CLOCK_OFFSET_CORRECT_FEEDBACK
        : null,
    );
    setClockOffsetDocumentsExpanded(false);
    setClockOffsetScrollTop(0);
    setClockOffsetJournalReturn(true);
    setTimelineJournalReturn(false);
    setTechnicalJournalReturn(false);
    setLetterTrayReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setClockOffsetReturn(false);
    setTimelineReturn(false);
    setTechnicalReturn(false);
    setActiveOverlay({ type: 'clock-offset-reconstruction' });
  };

  const openInvestigationDocumentFromClockOffset = (
    documentId: InvestigationDocumentId,
  ) => {
    const meta = INVESTIGATION_DOCUMENTS[documentId];
    openDocument(meta.documentId, { fromClockOffset: true });
  };

  const openTimelineReconstruction = () => {
    if (!progress.flags.clockOffsetPuzzleSolved) {
      return;
    }

    setTimelineFeedback(
      progress.flags.timelinePuzzleSolved ? TIMELINE_CORRECT_FEEDBACK : null,
    );
    setTimelineDocumentsExpanded(false);
    setTimelineScrollTop(0);
    setTimelineJournalReturn(true);
    setTechnicalJournalReturn(false);
    setLetterTrayReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setClockOffsetReturn(false);
    setMaintenanceBoxReturn(false);
    setTimelineReturn(false);
    setTechnicalReturn(false);
    setActiveOverlay({ type: 'timeline-reconstruction' });
  };

  const openInvestigationDocumentFromTimeline = (
    documentId: InvestigationDocumentId,
  ) => {
    const meta = INVESTIGATION_DOCUMENTS[documentId];
    openDocument(meta.documentId, { fromTimeline: true });
  };

  const openTechnicalReconstruction = () => {
    if (!progress.flags.investigationStarted) {
      return;
    }

    const evidenceGranted = hasTechnicalReconstructionEvidence(
      progress.investigationEvidence,
    );
    setTechnicalFeedback(
      progress.flags.technicalReconstructionSolved
        ? evidenceGranted
          ? TECHNICAL_RECONSTRUCTION_CORRECT_FEEDBACK
          : TECHNICAL_RECONSTRUCTION_OBSERVATIONS_FEEDBACK
        : null,
    );
    setTechnicalDocumentsExpanded(false);
    setTechnicalScrollTop(0);
    setTechnicalJournalReturn(true);
    setTimelineJournalReturn(false);
    setClockOffsetJournalReturn(false);
    setLetterTrayReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setClockOffsetReturn(false);
    setMaintenanceBoxReturn(false);
    setTimelineReturn(false);
    setTechnicalReturn(false);
    setActiveOverlay({ type: 'technical-reconstruction' });
  };

  const openInvestigationDocumentFromTechnical = (
    documentId: InvestigationDocumentId,
  ) => {
    const meta = INVESTIGATION_DOCUMENTS[documentId];
    openDocument(meta.documentId, { fromTechnical: true });
  };

  const openDocumentFromLetterTray = (documentId: DocumentId) => {
    if (documentId === 'cook-note') {
      setProgress((current) => ({
        ...current,
        flags: {
          ...current.flags,
          readCookNote: true,
        },
      }));
    } else if (documentId === 'cafe-pickup-note') {
      setProgress((current) => ({
        ...current,
        flags: {
          ...current.flags,
          readCafePickupNote: true,
        },
      }));
    }

    openDocument(documentId, { fromLetterTray: true });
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
    setInspectionSecondaryAction(null);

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

    if (isPostMidnightTravelLocked(progress.flags)) {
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

  const openInvestigation = (options?: {
    focusSuspectId?: InvestigationSuspectId;
    returnToNpcId?: string;
    confrontationActive?: boolean;
  }) => {
    if (!progress.flags.investigationStarted) {
      return;
    }

    setClockOffsetJournalReturn(false);
    setTimelineJournalReturn(false);
    setTechnicalJournalReturn(false);
    setLetterTrayReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setClockOffsetReturn(false);
    setMaintenanceBoxReturn(false);
    setTimelineReturn(false);
    setTechnicalReturn(false);
    setActiveOverlay({
      type: 'investigation',
      focusSuspectId: options?.focusSuspectId,
      returnToNpcId: options?.returnToNpcId,
      confrontationActive: options?.confrontationActive === true,
    });
  };

  const closeInvestigationToJournal = () => {
    if (
      activeOverlay?.type === 'investigation' &&
      activeOverlay.returnToNpcId
    ) {
      returnToNpcDialogue(activeOverlay.returnToNpcId);
      return;
    }
    setActiveOverlay({ type: 'journal' });
  };

  const enableInvestigationConfrontation = (
    suspectId: InvestigationSuspectId,
  ) => {
    if (
      !progress.flags.investigationStarted ||
      progress.flags.confessionCompleted
    ) {
      return;
    }
    if (!isInvestigationSuspectId(suspectId)) {
      return;
    }
    if (activeOverlay?.type !== 'investigation') {
      openInvestigation({
        focusSuspectId: suspectId,
        confrontationActive: true,
      });
      return;
    }
    setActiveOverlay({
      ...activeOverlay,
      focusSuspectId: suspectId,
      confrontationActive: true,
    });
  };

  const submitSuspectConfrontation = (suspectId: InvestigationSuspectId) => {
    if (
      !progress.flags.investigationStarted ||
      progress.flags.confessionCompleted
    ) {
      return;
    }
    if (!isInvestigationSuspectId(suspectId)) {
      return;
    }

    const evaluation = submitTheoryConfrontation({
      suspectId,
      theory: progress.suspectTheories[suspectId],
      discoveredEvidence: progress.investigationEvidence,
      progress: {
        clockOffsetPuzzleSolved: progress.flags.clockOffsetPuzzleSolved,
        timelinePuzzleSolved: progress.flags.timelinePuzzleSolved,
        technicalReconstructionSolved:
          progress.flags.technicalReconstructionSolved,
      },
    });

    const sequence = buildConfrontationStorySequence(evaluation, {
      metalFragmentTaken: progress.flags.metalFragmentTaken,
      u1Discovered: hasTechnicalReconstructionEvidence(
        progress.investigationEvidence,
      ),
      schwesterWhereKnown: progress.discussedDialogueTopics.includes(
        'schwester-where-during-flash',
      ),
    });

    const returnToNpcId =
      activeOverlay?.type === 'investigation'
        ? activeOverlay.returnToNpcId
        : undefined;

    setStorySequenceLineIndex(0);
    setActiveOverlay({
      type: 'story-sequence',
      sequenceId: sequence.id,
      runtimeSequence: sequence,
      returnToNpcId,
      completesConfession: isConfessionSequenceId(sequence.id),
    });
  };

  const discoverInvestigationDocument = (
    documentId: InvestigationDocumentId,
  ) => {
    setProgress((current) =>
      applyInvestigationDocumentDiscovery(current, documentId),
    );
  };

  const prepareInvestigationClockView = () => {
    setClockOffsetFeedback(
      progress.flags.clockOffsetPuzzleSolved
        ? CLOCK_OFFSET_CORRECT_FEEDBACK
        : null,
    );
  };

  const prepareInvestigationTimelineView = () => {
    setTimelineFeedback(
      progress.flags.timelinePuzzleSolved ? TIMELINE_CORRECT_FEEDBACK : null,
    );
  };

  const prepareInvestigationTechnicalView = () => {
    const evidenceGranted = hasTechnicalReconstructionEvidence(
      progress.investigationEvidence,
    );
    setTechnicalFeedback(
      progress.flags.technicalReconstructionSolved
        ? evidenceGranted
          ? TECHNICAL_RECONSTRUCTION_CORRECT_FEEDBACK
          : TECHNICAL_RECONSTRUCTION_OBSERVATIONS_FEEDBACK
        : null,
    );
  };

  const travelToMapLocation = (sceneId: SceneId) => {
    if (progress.sceneId === sceneId) {
      if (
        sceneId === 'clock-tower' &&
        progress.chapter >= 5 &&
        progress.flags.chapter4TransitionSeen &&
        !progress.flags.clockTowerReunionCompleted
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'clock-tower-reunion',
        });
        return;
      }

      if (
        sceneId === 'clock-tower' &&
        isMemorySocketCompletionPending(progress)
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'memory-socket-completion',
        });
        return;
      }

      if (
        sceneId === 'clock-tower' &&
        isRhythmDialoguePending(progress.chapter, progress.flags)
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'rhythm-mechanism-completion',
        });
        return;
      }

      if (
        sceneId === 'clock-tower' &&
        isFifthSocketRevelationPending(progress.chapter, progress.flags)
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'fifth-socket-revelation',
        });
        return;
      }

      if (
        sceneId === 'clock-tower' &&
        isMidnightSequencePending(progress.chapter, progress.flags)
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'midnight-restoration',
        });
        return;
      }

      if (
        sceneId === 'clock-tower' &&
        isFarewellSequencePending(progress.chapter, progress.flags)
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'clock-tower-farewell',
        });
        return;
      }

      if (
        sceneId === 'clock-tower' &&
        isDepartureSequencePending(progress.chapter, progress.flags)
      ) {
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'winterheim-departure',
        });
        return;
      }

      setActiveOverlay(null);
      return;
    }

    if (isPostMidnightTravelLocked(progress.flags)) {
      return;
    }

    if (
      sceneId === 'clock-tower' &&
      !(progress.chapter >= 5 && progress.flags.chapter4TransitionSeen)
    ) {
      return;
    }

    setProgress((current) => goToScene(current, sceneId));
    setSelectedItemId(null);
    setInspectionText(getScene(sceneId).description ?? DEFAULT_INSPECTION_TEXT);
    setInspectionAction(null);
    setInspectionSecondaryAction(null);
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);

    if (
      sceneId === 'clock-tower' &&
      progress.chapter >= 5 &&
      progress.flags.chapter4TransitionSeen &&
      !progress.flags.clockTowerReunionCompleted
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'clock-tower-reunion',
      });
      return;
    }

    if (
      sceneId === 'clock-tower' &&
      isMemorySocketCompletionPending(progress)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'memory-socket-completion',
      });
      return;
    }

    if (
      sceneId === 'clock-tower' &&
      isRhythmDialoguePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'rhythm-mechanism-completion',
      });
      return;
    }

    if (
      sceneId === 'clock-tower' &&
      isFifthSocketRevelationPending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'fifth-socket-revelation',
      });
      return;
    }

    if (
      sceneId === 'clock-tower' &&
      isMidnightSequencePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'midnight-restoration',
      });
      return;
    }

    if (
      sceneId === 'clock-tower' &&
      isFarewellSequencePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'clock-tower-farewell',
      });
      return;
    }

    if (
      sceneId === 'clock-tower' &&
      isDepartureSequencePending(progress.chapter, progress.flags)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'winterheim-departure',
      });
      return;
    }

    setActiveOverlay(null);
  };

  const openDialogue = (npcId: string) => {
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);

    if (
      npcId === 'freund' &&
      !progress.flags.clockTowerReunionCompleted
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'clock-tower-reunion',
      });
      return;
    }

    const introSequenceId = getNpcIntroSequenceId(npcId);
    if (
      introSequenceId &&
      !isNpcIntroCompleted(progress.flags, npcId)
    ) {
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: introSequenceId,
        returnToNpcId: npcId,
      });
      return;
    }

    setActiveOverlay({ type: 'dialogue', npcId });
  };

  const continueNpcIntro = () => {
    // Legacy first-exchange path retained for API compatibility; intros are sequential.
    setDialogueShowFirstExchange(false);
  };

  const selectDialogueTopic = (topicId: DialogueTopicId) => {
    const npcId =
      activeOverlay?.type === 'dialogue' ? activeOverlay.npcId : null;
    const dialogue = npcId ? DIALOGUES[npcId] : undefined;
    const topic = dialogue?.topics.find((entry) => entry.id === topicId);
    if (!topic) {
      return;
    }

    if (topic.isAvailable && !topic.isAvailable(progress.flags)) {
      return;
    }

    if (topic.opensConfrontationTheory) {
      if (!npcId || !isInvestigationSuspectId(npcId)) {
        return;
      }
      setActiveDialogueTopicId(null);
      setDialogueShowFirstExchange(false);
      openInvestigation({
        focusSuspectId: npcId,
        returnToNpcId: npcId,
        confrontationActive: true,
      });
      return;
    }

    if (topic.opensDeduction) {
      const caseId = topic.opensDeduction;
      setProgress((current) => {
        const alreadyDiscussed =
          current.discussedDialogueTopics.includes(topicId);
        return {
          ...current,
          discussedDialogueTopics: alreadyDiscussed
            ? current.discussedDialogueTopics
            : [...current.discussedDialogueTopics, topicId],
        };
      });
      setDeductionFeedback(
        progress.flags.packageDeductionSolved
          ? [
              'Okay, das ergibt tatsächlich Sinn. Natürlich hatte ich den Hund auch schon im Verdacht.',
              'Aber wo er das Paket hingeschleppt hat, weiß ich leider auch nicht. Das müssen wir noch herausfinden.',
            ]
          : null,
      );
      setProgress((current) => {
        if (
          current.deductionDraft &&
          current.deductionDraft.caseId === caseId
        ) {
          return current;
        }

        return {
          ...current,
          deductionDraft: createEmptyDeductionDraft(caseId),
        };
      });
      setActiveDialogueTopicId(null);
      setActiveOverlay({ type: 'deduction', caseId });
      return;
    }

    const sequenceId =
      topic.resolveOpensStorySequence?.(progress.flags) ??
      topic.opensStorySequence;
    if (sequenceId) {
      setActiveDialogueTopicId(null);
      setDialogueShowFirstExchange(false);
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId,
        returnToNpcId: npcId ?? undefined,
        sourceTopicId: topicId,
      });
      return;
    }

    setProgress((current) => {
      const alreadyDiscussed = current.discussedDialogueTopics.includes(topicId);
      const nextFlags = { ...current.flags };
      let nextInventory = current.inventory;
      const nextEvidence = topic.discoverEvidence
        ? mergeInvestigationEvidence(
            current.investigationEvidence,
            topic.discoverEvidence,
          )
        : current.investigationEvidence;

      if (!alreadyDiscussed && topic.unlockFlags) {
        for (const flag of topic.unlockFlags) {
          if (flag in nextFlags) {
            nextFlags[flag] = true;
          }
        }
      }

      if (!alreadyDiscussed && topic.grantItem) {
        nextInventory = withUniqueItem(nextInventory, topic.grantItem);
      }

      return applyTimelineDerivedEvidence({
        ...current,
        inventory: nextInventory,
        flags: nextFlags,
        investigationEvidence: nextEvidence,
        discussedDialogueTopics: alreadyDiscussed
          ? current.discussedDialogueTopics
          : [...current.discussedDialogueTopics, topicId],
      });
    });

    setActiveDialogueTopicId(topicId);
  };

  const submitGearOrder = (orderId: GearOrderId) => {
    const feedback = getGearOrderFeedback(orderId);
    setOrderFeedback(feedback);

    if (orderId !== CORRECT_GEAR_ORDER_ID) {
      return;
    }

    if (progress.flags.gearOrderSolved) {
      return;
    }

    const nextProgress = markGearOrderSolved(progress);
    setProgress(nextProgress);
    setInspectionText(feedback);
    setInspectionAction(null);
  };

  const assignPickupPerson = (
    slotIndex: number,
    personId: PickupPersonId | null,
  ) => {
    if (progress.flags.pickupListSolved) {
      return;
    }

    setPickupFeedback(null);
    setProgress((current) => {
      const nextAssignments = [...current.pickupAssignments];
      if (personId !== null) {
        for (let index = 0; index < nextAssignments.length; index += 1) {
          if (index !== slotIndex && nextAssignments[index] === personId) {
            nextAssignments[index] = null;
          }
        }
      }
      nextAssignments[slotIndex] = personId;
      return {
        ...current,
        pickupAssignments: nextAssignments,
      };
    });
  };

  const cyclePickupScratch = (personIndex: number, slotIndex: number) => {
    if (progress.flags.pickupListSolved) {
      return;
    }

    setProgress((current) => {
      const nextScratchpad = current.pickupScratchpad.map((row) => [...row]);
      const currentMark =
        nextScratchpad[personIndex]?.[slotIndex] ?? 'unknown';
      if (!nextScratchpad[personIndex]) {
        return current;
      }
      nextScratchpad[personIndex][slotIndex] = cycleScratchMark(currentMark);
      return {
        ...current,
        pickupScratchpad: nextScratchpad,
      };
    });
  };

  const submitPickupList = () => {
    if (progress.flags.pickupListSolved) {
      return;
    }

    if (!isCorrectPickupAssignment(progress.pickupAssignments)) {
      setPickupFeedback(INCORRECT_PICKUP_FEEDBACK);
      return;
    }

    const nextProgress = markPickupListSolved(progress);
    setProgress(nextProgress);
    setPickupFeedback(CORRECT_PICKUP_FEEDBACK);
    setInspectionText(CORRECT_PICKUP_FEEDBACK);
    setInspectionAction(null);
  };

  const closeOverlay = () => {
    if (activeOverlay?.type === 'chapter-transition') {
      return;
    }

    if (activeOverlay?.type === 'story-sequence') {
      return;
    }

    if (activeOverlay?.type === 'investigation') {
      if (activeOverlay.returnToNpcId) {
        returnToNpcDialogue(activeOverlay.returnToNpcId);
        return;
      }
      setActiveOverlay({ type: 'journal' });
      return;
    }

    if (activeOverlay?.type === 'dialogue') {
      setActiveDialogueTopicId(null);
      setDialogueShowFirstExchange(false);
      setChestFeedback(null);
      setDoorFeedback(null);
      setCombinationFeedback(null);
      setOrderFeedback(null);
      setPickupFeedback(null);

      if (shouldShowChapter1Transition(progress)) {
        setActiveOverlay({ type: 'chapter-transition', variant: 'chapter1' });
        return;
      }

      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'inventory' && photoDetailReturn) {
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'photo-frame-detail' });
      return;
    }

    if (activeOverlay?.type === 'inventory' && friendshipMemoryDetailReturn) {
      setFriendshipMemoryDetailReturn(false);
      setPhotoDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'friendship-memory-detail' });
      return;
    }

    if (activeOverlay?.type === 'inventory' && experienceMemoryDetailReturn) {
      setExperienceMemoryDetailReturn(false);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setLoveMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'experience-memory-detail' });
      return;
    }

    if (activeOverlay?.type === 'inventory' && loveMemoryDetailReturn) {
      setLoveMemoryDetailReturn(false);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setExperienceMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({ type: 'love-memory-detail' });
      return;
    }

    if (activeOverlay?.type === 'inventory' && assembledLetterDetailReturn) {
      setAssembledLetterDetailReturn(false);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setFloorPlanDetailReturn(false);
      setActiveOverlay({ type: 'assembled-letter-detail' });
      return;
    }

    if (activeOverlay?.type === 'inventory' && floorPlanDetailReturn) {
      const stencilApplied = floorPlanStencilReturn;
      setFloorPlanDetailReturn(false);
      setFloorPlanStencilReturn(false);
      setPhotoDetailReturn(false);
      setFriendshipMemoryDetailReturn(false);
      setAssembledLetterDetailReturn(false);
      setActiveOverlay({
        type: 'tavern-floor-plan-detail',
        stencilApplied,
      });
      return;
    }

    if (activeOverlay?.type === 'document' && letterTrayReturn) {
      setLetterTrayReturn(false);
      setClockTowerNotesReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'letter-tray' });
      return;
    }

    if (activeOverlay?.type === 'document' && clockTowerNotesReturn) {
      setLetterTrayReturn(false);
      setClockTowerNotesReturn(false);
      setFifthSocketReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'clock-tower-notes' });
      return;
    }

    if (activeOverlay?.type === 'document' && fifthSocketReturn) {
      setLetterTrayReturn(false);
      setClockTowerNotesReturn(false);
      setFifthSocketReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'fifth-socket' });
      return;
    }

    if (activeOverlay?.type === 'document' && investigationFolderReturn) {
      const folderId = investigationFolderReturn;
      setLetterTrayReturn(false);
      setClockTowerNotesReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'investigation-folder', folderId });
      return;
    }

    if (activeOverlay?.type === 'document' && journalReturn) {
      setLetterTrayReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'journal' });
      return;
    }

    if (activeOverlay?.type === 'document' && clockOffsetReturn) {
      setLetterTrayReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'clock-offset-reconstruction' });
      return;
    }

    if (activeOverlay?.type === 'document' && timelineReturn) {
      setLetterTrayReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'timeline-reconstruction' });
      return;
    }

    if (activeOverlay?.type === 'document' && technicalReturn) {
      setLetterTrayReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'technical-reconstruction' });
      return;
    }

    if (activeOverlay?.type === 'document' && maintenanceBoxReturn) {
      setLetterTrayReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setEmergencyReleaseReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setMaintenanceBoxFeedback(null);
      setActiveOverlay({ type: 'maintenance-box' });
      return;
    }

    if (activeOverlay?.type === 'document' && emergencyReleaseReturn) {
      setLetterTrayReturn(false);
      setInvestigationFolderReturn(null);
      setJournalReturn(false);
      setClockOffsetReturn(false);
      setMaintenanceBoxReturn(false);
      setEmergencyReleaseReturn(false);
      setTimelineReturn(false);
      setTechnicalReturn(false);
      setActiveOverlay({ type: 'emergency-release' });
      return;
    }

    if (activeOverlay?.type === 'clock-offset-reconstruction') {
      setClockOffsetFeedback(null);
      setClockOffsetDocumentsExpanded(false);
      setClockOffsetScrollTop(0);
      const returnToJournal = clockOffsetJournalReturn;
      setClockOffsetJournalReturn(false);
      setClockOffsetReturn(false);
      if (returnToJournal) {
        setActiveOverlay({ type: 'journal' });
        return;
      }
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'timeline-reconstruction') {
      setTimelineFeedback(null);
      setTimelineDocumentsExpanded(false);
      setTimelineScrollTop(0);
      const returnToJournal = timelineJournalReturn;
      setTimelineJournalReturn(false);
      setTimelineReturn(false);
      if (returnToJournal) {
        setActiveOverlay({ type: 'journal' });
        return;
      }
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'technical-reconstruction') {
      setTechnicalFeedback(null);
      setTechnicalDocumentsExpanded(false);
      setTechnicalScrollTop(0);
      const returnToJournal = technicalJournalReturn;
      setTechnicalJournalReturn(false);
      setTechnicalReturn(false);
      if (returnToJournal) {
        setActiveOverlay({ type: 'journal' });
        return;
      }
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'maintenance-box') {
      setMaintenanceBoxFeedback(null);
      setMaintenanceBoxScrollTop(0);
      setMaintenanceBoxReturn(false);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'emergency-release') {
      setEmergencyReleaseFeedback(null);
      setEmergencyReleaseReturn(false);
      setActiveOverlay({ type: 'maintenance-box' });
      return;
    }

    if (activeOverlay?.type === 'rhythm-mechanism') {
      setRhythmFeedback(null);
      setChristmasClockFeedback(null);
      setActiveOverlay({ type: 'christmas-clock' });
      return;
    }

    if (activeOverlay?.type === 'fifth-socket') {
      setFifthSocketFeedback(null);
      setFifthSocketReturn(false);
      setChristmasClockFeedback(null);
      setActiveOverlay({ type: 'christmas-clock' });
      return;
    }

    if (activeOverlay?.type === 'christmas-clock') {
      setChristmasClockFeedback(null);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'clock-tower-notes') {
      setClockTowerNotesReturn(false);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'fracture-comparison') {
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'photo-frame-detail') {
      setPhotoDetailReturn(false);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'friendship-memory-detail') {
      setFriendshipMemoryDetailReturn(false);
      if (maybeOpenChapter3Transition()) {
        return;
      }
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'experience-memory-detail') {
      setExperienceMemoryDetailReturn(false);
      if (maybeOpenChapter3Transition()) {
        return;
      }
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'love-memory-detail') {
      setLoveMemoryDetailReturn(false);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'assembled-letter-detail') {
      setAssembledLetterDetailReturn(false);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'tavern-floor-plan-detail') {
      setFloorPlanDetailReturn(false);
      setFloorPlanStencilReturn(false);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'deduction') {
      // Keep draft selections; clear only ephemeral feedback.
      setDeductionFeedback(null);
      setActiveOverlay(null);
      return;
    }

    if (activeOverlay?.type === 'route-reconstruction') {
      setRouteFeedback(null);
      setActiveOverlay(null);
      return;
    }

    setChestFeedback(null);
    setDoorFeedback(null);
    setCombinationFeedback(null);
    setOrderFeedback(null);
    setPickupFeedback(null);
    setDeductionFeedback(null);
    setRouteFeedback(null);
    setContactPlateFeedback(null);
    setClockOffsetFeedback(null);
    setClockOffsetDocumentsExpanded(false);
    setClockOffsetScrollTop(0);
    setMaintenanceBoxFeedback(null);
    setMaintenanceBoxScrollTop(0);
    setLetterTrayReturn(false);
    setInvestigationFolderReturn(null);
    setJournalReturn(false);
    setClockOffsetReturn(false);
    setClockOffsetJournalReturn(false);
    setMaintenanceBoxReturn(false);
    setTimelineReturn(false);
    setTimelineJournalReturn(false);
    setTimelineFeedback(null);
    setTimelineDocumentsExpanded(false);
    setTimelineScrollTop(0);
    setTechnicalReturn(false);
    setTechnicalJournalReturn(false);
    setTechnicalFeedback(null);
    setTechnicalDocumentsExpanded(false);
    setTechnicalScrollTop(0);
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);

    if (maybeOpenChapter3Transition()) {
      return;
    }

    setActiveOverlay(null);
  };

  const completeChapterTransition = () => {
    const variant =
      activeOverlay?.type === 'chapter-transition'
        ? (activeOverlay.variant ?? 'chapter1')
        : progress.flags.chapter4TransitionPending &&
            !progress.flags.chapter4TransitionSeen
          ? 'chapter4'
          : progress.flags.chapter3TransitionPending &&
              !progress.flags.chapter3TransitionSeen
            ? 'chapter3'
            : progress.flags.chapter2TransitionPending &&
                !progress.flags.chapter2TransitionSeen
              ? 'chapter2'
              : 'chapter1';

    if (variant === 'chapter4') {
      setProgress((current) => goToScene({
        ...current,
        chapter: Math.max(current.chapter, 5),
        flags: {
          ...current.flags,
          chapter4ClosingPending: false,
          chapter4TransitionPending: false,
          chapter4TransitionSeen: true,
        },
      }, 'clock-tower'));
      setSelectedItemId(null);
      setInspectionText(getScene('clock-tower').description ?? DEFAULT_INSPECTION_TEXT);
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
    } else if (variant === 'chapter3') {
      setProgress((current) => ({
        ...current,
        chapter: Math.max(current.chapter, 4),
        flags: {
          ...current.flags,
          chapter3TransitionPending: false,
          chapter3TransitionSeen: true,
        },
      }));
    } else if (variant === 'chapter2') {
      setProgress((current) => ({
        ...current,
        chapter: Math.max(current.chapter, 3),
        flags: {
          ...current.flags,
          chapter2TransitionPending: false,
          chapter2TransitionSeen: true,
        },
      }));
    } else {
      // Chapter 2 starts with the workshop only. Post / detective / gym unlock
      // after Papa explains the clock problem and missing gear.
      setProgress((current) => ({
        ...current,
        chapter: Math.max(current.chapter, 2),
        flags: {
          ...current.flags,
          chapter1TransitionSeen: true,
          workshopUnlocked: true,
        },
      }));
    }

    setActiveOverlay(
      variant === 'chapter4' && !progress.flags.clockTowerReunionCompleted
        ? { type: 'story-sequence', sequenceId: 'clock-tower-reunion' }
        : null,
    );
    setChestFeedback(null);
    setDoorFeedback(null);
    setOrderFeedback(null);
    setPickupFeedback(null);
    setActiveDialogueTopicId(null);
    setDialogueShowFirstExchange(false);
    setStorySequenceLineIndex(0);
  };

  const openStorySequenceReplay = (sequenceId: StorySequenceId) => {
    if (!import.meta.env.DEV) {
      return;
    }

    if (
      activeOverlay?.type === 'village-intro' ||
      activeOverlay?.type === 'chapter-transition'
    ) {
      return;
    }

    setStorySequenceLineIndex(0);
    setActiveOverlay({
      type: 'story-sequence',
      sequenceId,
      replay: true,
    });
  };

  /**
   * DEV presentation only: open the solved contact-plate overlay without
   * validation, flag changes, inventory, notes, or chapter transitions.
   */
  const openContactPlatePuzzleForDevReplay = () => {
    if (!import.meta.env.DEV) {
      return;
    }

    if (
      !progress.flags.opticalViewerSlideInserted ||
      !progress.flags.contactPlatePuzzleSolved
    ) {
      return;
    }

    if (
      activeOverlay?.type === 'village-intro' ||
      activeOverlay?.type === 'chapter-transition'
    ) {
      return;
    }

    setContactPlateFeedback(CONTACT_PLATE_SUCCESS_FEEDBACK);
    setActiveOverlay({ type: 'contact-plate-puzzle' });
  };

  const advanceStorySequence = () => {
    if (activeOverlay?.type !== 'story-sequence') {
      return;
    }

    const sequence =
      activeOverlay.runtimeSequence ??
      getStorySequence(activeOverlay.sequenceId);
    const nextIndex = storySequenceLineIndex + 1;

    if (nextIndex < sequence.lines.length) {
      setStorySequenceLineIndex(nextIndex);
      return;
    }

    if (activeOverlay.replay) {
      setStorySequenceLineIndex(0);
      setActiveOverlay(null);
      return;
    }

    const returnToNpcId = activeOverlay.returnToNpcId;
    const sourceTopicId = activeOverlay.sourceTopicId;
    const sequenceId = activeOverlay.sequenceId;
    const completesConfession = activeOverlay.completesConfession === true;

    if (completesConfession) {
      setProgress((current) => {
        if (current.flags.confessionCompleted) {
          return current;
        }
        return {
          ...current,
          flags: {
            ...current.flags,
            confessionCompleted: true,
          },
        };
      });
    }

    if (sourceTopicId) {
      applySourceTopicCompletion(sourceTopicId);
    }

    const introFlag = sequence.npcId
      ? NPC_INTRO_FLAGS[sequence.npcId]
      : undefined;
    if (
      introFlag &&
      sequence.npcId &&
      getNpcIntroSequenceId(sequence.npcId) === sequenceId
    ) {
      setProgress((current) =>
        current.flags[introFlag]
          ? current
          : {
              ...current,
              flags: {
                ...current.flags,
                [introFlag]: true,
              },
            },
      );
    }

    if (sequenceId === 'clock-tower-reunion') {
      setProgress((current) => {
        if (current.flags.clockTowerReunionCompleted) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            clockTowerReunionCompleted: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setInspectionText(
        getScene('clock-tower').description ?? DEFAULT_INSPECTION_TEXT,
      );
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      setActiveOverlay(null);
      return;
    }

    if (sequenceId === 'memory-socket-completion') {
      setProgress((current) => {
        if (current.flags.memorySocketDialogueCompleted) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            memorySocketDialogueCompleted: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setInspectionText(
        getScene('clock-tower').description ?? DEFAULT_INSPECTION_TEXT,
      );
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      setActiveOverlay(null);
      return;
    }

    if (sequenceId === 'rhythm-mechanism-completion') {
      setProgress((current) => {
        if (current.flags.rhythmDialogueCompleted) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            rhythmDialogueCompleted: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setInspectionText(
        getScene('clock-tower').description ?? DEFAULT_INSPECTION_TEXT,
      );
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      setActiveOverlay(null);
      return;
    }

    if (sequenceId === 'fifth-socket-revelation') {
      setProgress((current) => {
        if (current.flags.fifthSocketRevelationCompleted) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            fifthSocketRevelationCompleted: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setInspectionText(
        getScene('clock-tower').description ?? DEFAULT_INSPECTION_TEXT,
      );
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      setActiveOverlay(null);
      return;
    }

    if (sequenceId === 'midnight-restoration') {
      setProgress((current) => {
        if (current.flags.midnightSequenceCompleted) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            midnightReached: true,
            midnightSequenceCompleted: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setInspectionText(
        getScene('clock-tower').description ?? DEFAULT_INSPECTION_TEXT,
      );
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      if (!progress.flags.farewellCompleted) {
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'clock-tower-farewell',
        });
      } else {
        setActiveOverlay(null);
      }
      return;
    }

    if (sequenceId === 'clock-tower-farewell') {
      setProgress((current) => {
        if (current.flags.farewellCompleted) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            farewellCompleted: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setInspectionText(
        getScene('clock-tower').description ?? DEFAULT_INSPECTION_TEXT,
      );
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      setActiveOverlay(null);
      return;
    }

    if (sequenceId === 'winterheim-departure') {
      setProgress((current) => {
        if (current.flags.gameCompleted) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            departureStarted: true,
            gameCompleted: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setInspectionText(DEFAULT_INSPECTION_TEXT);
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      setActiveOverlay(null);
      return;
    }

    if (
      sequenceId === 'chapter4-closing' ||
      sequenceId === 'chapter4-closing-return'
    ) {
      setProgress((current) => {
        if (
          current.flags.chapter4TransitionSeen ||
          current.flags.chapter4TransitionPending
        ) {
          return {
            ...current,
            flags: {
              ...current.flags,
              chapter4ClosingPending: false,
            },
          };
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            chapter4ClosingPending: false,
            chapter4TransitionPending: true,
          },
        };
      });
      setStorySequenceLineIndex(0);
      setActiveOverlay({ type: 'chapter-transition', variant: 'chapter4', playTowerOpening: true });
      return;
    }

    if (sequenceId === 'winterheim-revelation') {
      const nextFlags = {
        ...progress.flags,
        winterheimRevelationCompleted: true,
      };
      const willComplete = hasCompletedChapter3Requirements(
        nextFlags,
        progress.chapter,
      );

      setProgress((current) => {
        if (current.flags.winterheimRevelationCompleted) {
          return current;
        }

        const flags = {
          ...current.flags,
          winterheimRevelationCompleted: true,
        };

        return {
          ...current,
          flags: {
            ...flags,
            chapter3TransitionPending: hasCompletedChapter3Requirements(
              flags,
              current.chapter,
            )
              ? true
              : current.flags.chapter3TransitionPending,
          },
        };
      });

      setStorySequenceLineIndex(0);
      setInspectionText(
        'Winterheim wurde als Überraschung erschaffen. Doch irgendetwas muss schiefgelaufen sein.',
      );
      setInspectionAction({
        id: 'read-winterheim-message',
        label: 'Nachricht lesen',
      });
      setInspectionSecondaryAction({
        id: 'examine-contact-plates',
        label: 'Bildfelder untersuchen',
      });

      if (willComplete || shouldShowChapter3Transition({
        ...progress,
        flags: {
          ...nextFlags,
          chapter3TransitionPending: willComplete
            ? true
            : progress.flags.chapter3TransitionPending,
        },
      })) {
        setActiveOverlay({ type: 'chapter-transition', variant: 'chapter3' });
        return;
      }

      setActiveOverlay(null);
      return;
    }

    if (sequenceId === 'gear-handover') {
      setProgress((current) => ({
        ...current,
        flags: {
          ...current.flags,
          learnedClockNotJustMissingGear: true,
        },
      }));
      setStorySequenceLineIndex(0);
      setActiveOverlay(null);
      return;
    }

    if (sequenceId === 'photo-to-papa') {
      setProgress((current) => {
        const nextFlags = {
          ...current.flags,
          photoShownToPapa: true,
          familyMemoryRecognized: true,
        };

        const complete = hasCompletedChapter2Requirements(nextFlags);

        return {
          ...current,
          flags: {
            ...nextFlags,
            chapter2TransitionPending: complete
              ? true
              : current.flags.chapter2TransitionPending,
          },
        };
      });
      setStorySequenceLineIndex(0);

      const willComplete = hasCompletedChapter2Requirements({
        ...progress.flags,
        photoShownToPapa: true,
        familyMemoryRecognized: true,
      });

      if (willComplete) {
        setActiveOverlay({ type: 'chapter-transition', variant: 'chapter2' });
      } else if (returnToNpcId) {
        returnToNpcDialogue(returnToNpcId);
      } else {
        setActiveOverlay(null);
      }
      return;
    }

    if (sequenceId === 'photo-to-schwester') {
      setProgress((current) => ({
        ...current,
        flags: {
          ...current.flags,
          photoShownToSchwester: true,
        },
      }));
      if (returnToNpcId) {
        returnToNpcDialogue(returnToNpcId);
      } else {
        setStorySequenceLineIndex(0);
        setActiveOverlay(null);
      }
      return;
    }

    if (sequenceId === 'torn-message' || sequenceId === 'torn-message-open') {
      setProgress((current) => {
        if (current.flags.secondLetterHalfTaken) {
          return current;
        }

        return {
          ...current,
          flags: {
            ...current.flags,
            learnedMessageInFilingCabinet: true,
          },
        };
      });
      if (returnToNpcId) {
        returnToNpcDialogue(returnToNpcId);
      } else {
        setStorySequenceLineIndex(0);
        setActiveOverlay(null);
      }
      return;
    }

    if (returnToNpcId) {
      returnToNpcDialogue(returnToNpcId);
      return;
    }

    setStorySequenceLineIndex(0);
    setActiveOverlay(null);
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
        setInspectionSecondaryAction(null);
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
      case 'enter-clock-tower':
        if (
          progress.chapter >= 5 &&
          progress.flags.chapter4TransitionSeen
        ) {
          travelToMapLocation('clock-tower');
        }
        break;
      case 'examine-maintenance-box':
        if (progress.flags.investigationStarted) {
          setMaintenanceBoxFeedback(null);
          setMaintenanceBoxReturn(false);
          setActiveOverlay({ type: 'maintenance-box' });
        }
        break;
      case 'examine-christmas-clock':
        if (progress.flags.clockTowerReunionCompleted) {
          setChristmasClockFeedback(null);
          if (isMemorySocketCompletionPending(progress)) {
            setStorySequenceLineIndex(0);
            setActiveOverlay({
              type: 'story-sequence',
              sequenceId: 'memory-socket-completion',
            });
          } else if (
            isRhythmDialoguePending(progress.chapter, progress.flags)
          ) {
            setStorySequenceLineIndex(0);
            setActiveOverlay({
              type: 'story-sequence',
              sequenceId: 'rhythm-mechanism-completion',
            });
          } else if (
            isFifthSocketRevelationPending(progress.chapter, progress.flags)
          ) {
            setStorySequenceLineIndex(0);
            setActiveOverlay({
              type: 'story-sequence',
              sequenceId: 'fifth-socket-revelation',
            });
          } else if (
            isMidnightSequencePending(progress.chapter, progress.flags)
          ) {
            setStorySequenceLineIndex(0);
            setActiveOverlay({
              type: 'story-sequence',
              sequenceId: 'midnight-restoration',
            });
          } else if (
            isFarewellSequencePending(progress.chapter, progress.flags)
          ) {
            setStorySequenceLineIndex(0);
            setActiveOverlay({
              type: 'story-sequence',
              sequenceId: 'clock-tower-farewell',
            });
          } else if (
            isDepartureSequencePending(progress.chapter, progress.flags)
          ) {
            setStorySequenceLineIndex(0);
            setActiveOverlay({
              type: 'story-sequence',
              sequenceId: 'winterheim-departure',
            });
          } else {
            setActiveOverlay({ type: 'christmas-clock' });
          }
        }
        break;
      case 'return-to-village-square':
        if (!isPostMidnightTravelLocked(progress.flags)) {
          travelToMapLocation('village-square');
        }
        break;
      case 'leave-winterheim': {
        if (
          !canLeaveWinterheim(progress.chapter, progress.flags) ||
          progress.flags.gameCompleted
        ) {
          break;
        }

        setProgress((current) => {
          if (current.flags.departureStarted || current.flags.gameCompleted) {
            return current;
          }

          return {
            ...current,
            flags: {
              ...current.flags,
              departureStarted: true,
            },
          };
        });
        setInspectionAction(null);
        setInspectionSecondaryAction(null);
        setStorySequenceLineIndex(0);
        setActiveOverlay({
          type: 'story-sequence',
          sequenceId: 'winterheim-departure',
        });
        break;
      }
      case 'talk-to-mama':
        openDialogue('mama');
        break;
      case 'talk-to-papa':
        openDialogue('papa');
        break;
      case 'talk-to-schwester':
        openDialogue('schwester');
        break;
      case 'talk-to-detective':
        openDialogue('detective');
        break;
      case 'talk-to-bruder':
        openDialogue('bruder');
        break;
      case 'talk-to-wirt':
        openDialogue('wirt');
        break;
      case 'talk-to-koechin':
        openDialogue('koechin');
        break;
      case 'talk-to-beste-freundin':
        openDialogue('beste-freundin');
        break;
      case 'talk-to-freund':
        openDialogue('freund');
        break;
      case 'view-blueprint':
        setActiveOverlay({ type: 'blueprint' });
        break;
      case 'read-notebook':
        openDocument('clockmaker-notebook');
        break;
      case 'take-maintenance-key-w03': {
        if (
          !progress.flags.investigationStarted ||
          progress.flags.maintenanceKeyW03Taken
        ) {
          break;
        }

        setProgress((current) => {
          if (current.flags.maintenanceKeyW03Taken) {
            return current;
          }

          const nextEvidence = mergeInvestigationEvidence(
            current.investigationEvidence,
            [
              { id: 'z2', source: 'Schlüsselinspektion' },
              { id: 'v6', source: 'Schlüsselinspektion' },
            ],
          );

          return {
            ...current,
            inventory: withUniqueItem(current.inventory, 'maintenance-key-w03'),
            flags: {
              ...current.flags,
              maintenanceKeyW03Taken: true,
            },
            investigationEvidence: nextEvidence,
          };
        });
        setSelectedItemId(null);
        setInspectionText(W03_INSPECTION_TEXT);
        setInspectionAction(null);
        break;
      }
      case 'take-wooden-heart-right': {
        if (
          !progress.flags.investigationStarted ||
          progress.flags.rightHeartHalfTaken
        ) {
          break;
        }

        setProgress((current) => {
          if (current.flags.rightHeartHalfTaken) {
            return current;
          }

          return {
            ...current,
            inventory: withUniqueItem(current.inventory, 'wooden-heart-right'),
            flags: {
              ...current.flags,
              rightHeartHalfTaken: true,
            },
          };
        });
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst das kleine Holzstück. Die Form erinnert an eine Hälfte eines Herzens.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-screwdriver': {
        const nextProgress = takeScrewdriver(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst den Schraubenzieher. Er liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-workshop-magnet': {
        const nextProgress = takeWorkshopMagnet(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst den Magneten. Er liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'view-order-archive':
        setOrderFeedback(
          progress.flags.gearOrderSolved
            ? 'Papa hat W-17 bestätigt. Das Paket sollte im Postamt liegen.'
            : null,
        );
        setActiveOverlay({ type: 'order-archive' });
        break;
      case 'view-workshop-records':
        openInvestigationFolder('workshop-records');
        break;
      case 'view-post-records':
        openInvestigationFolder('post-records');
        break;
      case 'view-cafe-records':
        openDocument('cafe-evening-records');
        break;
      case 'view-gym-records':
        openDocument('gym-notes-loans');
        break;
      case 'examine-diploma-inscription':
        break;
      case 'read-cancellation':
        openDocument('cancellation-document');
        break;
      case 'view-pickup-ledger':
        setPickupFeedback(
          progress.flags.pickupListSolved ? CORRECT_PICKUP_FEEDBACK : null,
        );
        setActiveOverlay({ type: 'pickup-ledger' });
        break;
      case 'view-letter-tray':
        setLetterTrayReturn(false);
        setActiveOverlay({ type: 'letter-tray' });
        break;
      case 'view-clock-tower-notes':
        if (progress.flags.clockTowerReunionCompleted) {
          openClockTowerNotes();
        }
        break;
      case 'read-leftover-note':
        openDocument('leftover-note');
        break;
      case 'read-shipping-record':
        openDocument('shipping-record');
        break;
      case 'take-package-string': {
        const nextProgress = takePackageString(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst ein Stück Schnur. Es liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-letter-half': {
        const nextProgress = takeLetterHalf(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst die Briefhälfte. Sie liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-magnifying-glass': {
        const nextProgress = takeMagnifyingGlass(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst die Lupe. Sie liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-pocket-mirror': {
        const nextProgress = takePocketMirror(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst den Taschenspiegel. Er liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-dog-leash': {
        const nextProgress = takeDogLeash(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst die Hundeleine. Sie liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-dog-toy': {
        const nextProgress = takeDogToy(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst das Lieblingsspielzeug. Es liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-gear-w17': {
        const nextProgress = takeGearW17(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst das Zahnrad W-17. Es liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-family-photo': {
        const nextProgress = takeFamilyPhoto(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst das gerahmte Bild. Es liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-hideout-key': {
        const nextProgress = takeHideoutKey(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst den alten Schlüssel. Er liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'open-filing-cabinet':
        setActiveOverlay({ type: 'filing-cabinet-detail' });
        break;
      case 'take-second-letter-half': {
        const nextProgress = takeSecondLetterHalf(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst die zweite Briefhälfte. Sie liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'take-brass-stencil': {
        const nextProgress = takeBrassStencil(progress);
        setProgress(nextProgress);
        setSelectedItemId(null);
        setInspectionText(
          'Du nimmst die Messingschablone. Sie liegt jetzt in deinem Inventar.',
        );
        setInspectionAction(null);
        break;
      }
      case 'examine-bookshelf-side':
      case 'examine-tavern-symbol-lock':
        setActiveOverlay({ type: 'bookshelf-side-detail' });
        break;
      case 'enter-preparation-room':
        if (!progress.flags.tavernSymbolLockSolved) {
          break;
        }
        travelToMapLocation('preparation-room');
        break;
      case 'return-to-tavern':
        travelToMapLocation('tavern');
        break;
      case 'examine-contact-plates':
        if (!progress.flags.opticalViewerSlideInserted) {
          break;
        }
        setContactPlateFeedback(
          progress.flags.contactPlatePuzzleSolved
            ? CONTACT_PLATE_SUCCESS_FEEDBACK
            : null,
        );
        setActiveOverlay({ type: 'contact-plate-puzzle' });
        break;
      case 'read-winterheim-message':
        if (!progress.flags.contactPlatePuzzleSolved) {
          break;
        }
        openWinterheimMessage();
        break;
      case 'open-preparation-drawer':
        collectExperienceMemoryFromDrawer();
        break;
      case 'read-detective-notebook':
        openDocument('detective-notebook');
        break;
      case 'read-detective-village-map':
        openDocument('detective-village-map');
        break;
      case 'view-footprint-detail':
        setProgress((current) =>
          current.flags.discoveredHumanFootprint
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  discoveredHumanFootprint: true,
                },
              },
        );
        setActiveOverlay({ type: 'footprint-detail' });
        break;
      case 'view-shoe-sole-detail':
        setProgress((current) =>
          current.flags.observedShoeProfile
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  observedShoeProfile: true,
                },
              },
        );
        setActiveOverlay({ type: 'shoe-sole-detail' });
        break;
      case 'view-paw-trail-detail':
        if (!progress.flags.chapter1TransitionSeen) {
          break;
        }
        setProgress((current) =>
          current.flags.discoveredTrailPawPrints
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  discoveredTrailPawPrints: true,
                },
              },
        );
        setActiveOverlay({ type: 'paw-trail-detail' });
        break;
      case 'view-paw-reference-detail':
        if (!progress.flags.chapter1TransitionSeen) {
          break;
        }
        setProgress((current) =>
          current.flags.observedBakeryPawPrints
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  observedBakeryPawPrints: true,
                },
              },
        );
        setActiveOverlay({ type: 'paw-reference-detail' });
        break;
      case 'open-route-reconstruction':
        if (!progress.flags.packageDeductionSolved) {
          break;
        }
        setRouteFeedback(
          progress.flags.routeReconstructionSolved
            ? CORRECT_ROUTE_FEEDBACK
            : null,
        );
        setActiveOverlay({ type: 'route-reconstruction' });
        break;
      case 'read-delivery-blockage':
        setProgress((current) =>
          current.flags.learnedBlockedBakeryHolzweg
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  learnedBlockedBakeryHolzweg: true,
                },
              },
        );
        openDocument('delivery-blockage-notice');
        break;
      case 'read-fountain-ribbon-note':
        setProgress((current) =>
          current.flags.learnedRibbonEndAtFountain
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  learnedRibbonEndAtFountain: true,
                },
              },
        );
        openDocument('fountain-ribbon-note');
        break;
      case 'read-holzweg-fragment':
        setProgress((current) =>
          current.flags.discoveredHolzwegFragment
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  discoveredHolzwegFragment: true,
                },
              },
        );
        openDocument('holzweg-fragment-note');
        break;
      case 'view-direction-clue':
        setProgress((current) =>
          current.flags.learnedPostToFountainDirection
            ? current
            : {
                ...current,
                flags: {
                  ...current.flags,
                  learnedPostToFountainDirection: true,
                },
              },
        );
        break;
      default:
        break;
    }
  };

  const selectRouteNode = (nodeId: RouteNodeId) => {
    if (progress.flags.routeReconstructionSolved) {
      return;
    }

    setRouteFeedback(null);
    setProgress((current) => ({
      ...current,
      routeDraft: appendRouteNode(current.routeDraft, nodeId),
    }));
  };

  const undoRouteNode = () => {
    if (progress.flags.routeReconstructionSolved) {
      return;
    }

    setRouteFeedback(null);
    setProgress((current) => ({
      ...current,
      routeDraft: undoRouteStep(current.routeDraft),
    }));
  };

  const resetRouteDraft = () => {
    if (progress.flags.routeReconstructionSolved) {
      return;
    }

    setRouteFeedback(null);
    setProgress((current) => ({
      ...current,
      routeDraft: createInitialRouteDraft(),
    }));
  };

  const submitRouteReconstruction = () => {
    if (progress.flags.routeReconstructionSolved) {
      return;
    }

    if (!isCorrectRoute(progress.routeDraft)) {
      setRouteFeedback(INCORRECT_ROUTE_FEEDBACK);
      return;
    }

    setRouteFeedback(CORRECT_ROUTE_FEEDBACK);
    setProgress((current) => {
      if (current.flags.routeReconstructionSolved) {
        return current;
      }

      return {
        ...current,
        flags: {
          ...current.flags,
          routeReconstructionSolved: true,
          discoveredHolzlagerDestination: true,
        },
      };
    });
  };

  const selectDeductionSuspect = (suspectId: DeductionSuspectId) => {
    if (progress.flags.packageDeductionSolved) {
      return;
    }

    const caseId =
      activeOverlay?.type === 'deduction' ? activeOverlay.caseId : null;
    if (!caseId) {
      return;
    }

    setDeductionFeedback(null);
    setProgress((current) => {
      const draft =
        current.deductionDraft?.caseId === caseId
          ? current.deductionDraft
          : createEmptyDeductionDraft(caseId);

      return {
        ...current,
        deductionDraft: {
          ...draft,
          suspectId,
        },
      };
    });
  };

  const toggleDeductionEvidence = (evidenceId: EvidenceLetter) => {
    if (progress.flags.packageDeductionSolved) {
      return;
    }

    const caseId =
      activeOverlay?.type === 'deduction' ? activeOverlay.caseId : null;
    if (!caseId) {
      return;
    }

    const caseDef = getDeductionCase(caseId);
    setDeductionFeedback(null);
    setProgress((current) => {
      const draft =
        current.deductionDraft?.caseId === caseId
          ? current.deductionDraft
          : createEmptyDeductionDraft(caseId);
      const exists = draft.evidenceIds.includes(evidenceId);
      let nextIds: EvidenceLetter[];

      if (exists) {
        nextIds = draft.evidenceIds.filter((id) => id !== evidenceId);
      } else if (draft.evidenceIds.length >= caseDef.maxEvidence) {
        nextIds = draft.evidenceIds;
      } else {
        nextIds = [...draft.evidenceIds, evidenceId];
      }

      return {
        ...current,
        deductionDraft: {
          ...draft,
          evidenceIds: nextIds,
        },
      };
    });
  };

  const clearDeductionEvidence = () => {
    if (progress.flags.packageDeductionSolved) {
      return;
    }

    const caseId =
      activeOverlay?.type === 'deduction' ? activeOverlay.caseId : null;
    if (!caseId) {
      return;
    }

    setDeductionFeedback(null);
    setProgress((current) => {
      const draft =
        current.deductionDraft?.caseId === caseId
          ? current.deductionDraft
          : createEmptyDeductionDraft(caseId);

      return {
        ...current,
        deductionDraft: {
          ...draft,
          evidenceIds: [],
        },
      };
    });
  };

  const submitDeduction = () => {
    if (progress.flags.packageDeductionSolved) {
      return;
    }

    const caseId =
      activeOverlay?.type === 'deduction' ? activeOverlay.caseId : null;
    if (!caseId || !progress.deductionDraft) {
      return;
    }

    const caseDef = getDeductionCase(caseId);
    const draft = progress.deductionDraft;
    const result = validateDeductionSubmission({
      caseDef,
      suspectId: draft.suspectId,
      evidenceIds: draft.evidenceIds,
      flags: progress.flags,
    });

    setDeductionFeedback(result.feedback);

    if (result.verdict !== 'success') {
      return;
    }

    setProgress((current) => {
      if (current.flags.packageDeductionSolved) {
        return current;
      }

      return {
        ...current,
        flags: {
          ...current.flags,
          packageDeductionSolved: true,
          dogIdentifiedAsSuspect: true,
        },
      };
    });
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
    // Close the lock UI so the open-chest / crank patches are visible first.
    // Take-crank is offered only on a later explicit chest hotspot click.
    setActiveOverlay(null);
    setInspectionText(
      'Mit einem leisen Klicken springt das Schloss auf. Der Deckel lässt sich nun öffnen.',
    );
    setInspectionAction(null);
    setInspectionSecondaryAction(null);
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
    setInspectionSecondaryAction(null);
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
    setInspectionSecondaryAction(null);
  };

  const activeHintGroupId = getActiveHintGroupId(
    progress.flags,
    progress.sceneId,
    {
      investigationEvidence: progress.investigationEvidence,
      installedMemories: progress.installedMemories,
    },
  );
  const activeHintGroup = getActiveHintGroup(progress.flags, progress.sceneId, {
    discoveredRawTimeRecords: progress.discoveredRawTimeRecords,
    investigationEvidence: progress.investigationEvidence,
    installedMemories: progress.installedMemories,
  });
  const revealedHintCount = activeHintGroupId
    ? (hintRevealedCounts[activeHintGroupId] ?? 0)
    : 0;
  const pickupPuzzleClues = getPickupPuzzleClues(progress.flags);
  const routePuzzleClues = getRoutePuzzleClues(progress.flags);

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

  const collectSecondLetterHalfFromCabinet = () => {
    if (activeOverlay?.type !== 'filing-cabinet-detail') {
      return;
    }

    setProgress((current) => takeSecondLetterHalf(current));
  };

  const collectBrassStencilFromCabinet = () => {
    if (activeOverlay?.type !== 'filing-cabinet-detail') {
      return;
    }

    setProgress((current) => takeBrassStencil(current));
  };

  const rotateFloorPlanStencil = (direction: -1 | 1) => {
    if (
      activeOverlay?.type !== 'tavern-floor-plan-detail' ||
      !activeOverlay.stencilApplied
    ) {
      return;
    }

    setProgress((current) => ({
      ...current,
      stencilOrientation: rotateStencilOrientation(
        current.stencilOrientation,
        direction,
      ),
    }));
  };

  const removeFloorPlanStencil = () => {
    if (activeOverlay?.type !== 'tavern-floor-plan-detail') {
      return;
    }

    setActiveOverlay({
      type: 'tavern-floor-plan-detail',
      stencilApplied: false,
    });
  };

  const placeFloorPlanStencil = () => {
    if (
      activeOverlay?.type !== 'tavern-floor-plan-detail' ||
      !progress.inventory.includes('brass-stencil') ||
      !progress.flags.stencilFloorPlanDiscovered
    ) {
      return;
    }

    setActiveOverlay({
      type: 'tavern-floor-plan-detail',
      stencilApplied: true,
    });
  };

  const revealTavernSymbolLock = () => {
    if (activeOverlay?.type !== 'bookshelf-side-detail') {
      return;
    }

    setProgress((current) => {
      if (current.flags.tavernSymbolLockDiscovered) {
        return current;
      }

      return {
        ...current,
        flags: {
          ...current.flags,
          tavernSymbolLockDiscovered: true,
        },
      };
    });

    setInspectionText(
      'Hinter einer Holzabdeckung an der Seitenwand des Bücherregals verbirgt sich ein Schloss mit fünf Symbolrädern.',
    );
    setInspectionAction({
      id: 'examine-tavern-symbol-lock',
      label: 'Symbolschloss untersuchen',
    });
    setInspectionSecondaryAction(null);
  };

  const stepTavernSymbolLock = (index: number, direction: -1 | 1) => {
    if (
      activeOverlay?.type !== 'bookshelf-side-detail' ||
      progress.flags.tavernSymbolLockSolved
    ) {
      return;
    }

    setProgress((current) => {
      if (current.flags.tavernSymbolLockSolved) {
        return current;
      }

      return {
        ...current,
        tavernSymbolLockWheels: stepTavernSymbolLockWheel(
          current.tavernSymbolLockWheels,
          index,
          direction,
        ),
      };
    });
  };

  const confirmTavernSymbolLock = (): boolean => {
    if (
      activeOverlay?.type !== 'bookshelf-side-detail' ||
      progress.flags.tavernSymbolLockSolved
    ) {
      return progress.flags.tavernSymbolLockSolved;
    }

    if (!isTavernSymbolLockSolved(progress.tavernSymbolLockWheels)) {
      return false;
    }

    setProgress((current) => {
      if (current.flags.tavernSymbolLockSolved) {
        return current;
      }

      return {
        ...current,
        flags: {
          ...current.flags,
          tavernSymbolLockSolved: true,
        },
      };
    });

    setInspectionText(
      'Das Bücherregal wurde entriegelt. Dahinter befindet sich ein geheimer Durchgang.',
    );
    setInspectionAction({
      id: 'enter-preparation-room',
      label: 'Geheimen Durchgang betreten',
    });
    setInspectionSecondaryAction({
      id: 'examine-tavern-symbol-lock',
      label: 'Symbolschloss untersuchen',
    });

    return true;
  };

  const swapContactPlate = (indexA: number, indexB: number) => {
    if (
      activeOverlay?.type !== 'contact-plate-puzzle' ||
      progress.flags.contactPlatePuzzleSolved
    ) {
      return;
    }

    setContactPlateFeedback(null);
    setProgress((current) => {
      if (current.flags.contactPlatePuzzleSolved) {
        return current;
      }

      return {
        ...current,
        contactPlatePuzzle: {
          board: swapContactPlateCells(
            current.contactPlatePuzzle.board,
            indexA,
            indexB,
          ),
        },
      };
    });
  };

  const rotateContactPlate = (index: number, direction: -1 | 1) => {
    if (
      activeOverlay?.type !== 'contact-plate-puzzle' ||
      progress.flags.contactPlatePuzzleSolved
    ) {
      return;
    }

    setContactPlateFeedback(null);
    setProgress((current) => {
      if (current.flags.contactPlatePuzzleSolved) {
        return current;
      }

      return {
        ...current,
        contactPlatePuzzle: {
          board: rotateContactPlateCell(
            current.contactPlatePuzzle.board,
            index,
            direction,
          ),
        },
      };
    });
  };

  const submitContactPlatePuzzle = () => {
    if (
      activeOverlay?.type !== 'contact-plate-puzzle' ||
      progress.flags.contactPlatePuzzleSolved
    ) {
      return;
    }

    const result = validateContactPlateBoard(
      progress.contactPlatePuzzle.board,
    );

    if (!result.ok) {
      setContactPlateFeedback(
        result.reason === 'positions'
          ? CONTACT_PLATE_FEEDBACK_POSITIONS
          : CONTACT_PLATE_FEEDBACK_CONTACTS,
      );
      return;
    }

    setProgress((current) => {
      if (current.flags.contactPlatePuzzleSolved) {
        return current;
      }

      const nextFlags = {
        ...current.flags,
        contactPlatePuzzleSolved: true,
      };

      return {
        ...current,
        flags: {
          ...nextFlags,
          chapter3TransitionPending: hasCompletedChapter3Requirements(
            nextFlags,
            current.chapter,
          )
            ? true
            : current.flags.chapter3TransitionPending,
        },
      };
    });

    setContactPlateFeedback(CONTACT_PLATE_SUCCESS_FEEDBACK);
    setInspectionText(CONTACT_PLATE_SUCCESS_FEEDBACK);
    setInspectionAction({
      id: 'read-winterheim-message',
      label: 'Nachricht lesen',
    });
    setInspectionSecondaryAction({
      id: 'examine-contact-plates',
      label: 'Bildfelder untersuchen',
    });
  };

  const stepClockOffsetValue = (
    clockId: AdjustableClockId,
    direction: -1 | 1,
  ) => {
    if (
      (activeOverlay?.type !== 'clock-offset-reconstruction' &&
        activeOverlay?.type !== 'investigation') ||
      progress.flags.clockOffsetPuzzleSolved
    ) {
      return;
    }

    setClockOffsetFeedback(null);
    setProgress((current) => {
      if (current.flags.clockOffsetPuzzleSolved) {
        return current;
      }

      return {
        ...current,
        clockOffsets: {
          ...current.clockOffsets,
          [clockId]: stepClockOffset(current.clockOffsets[clockId], direction),
        },
      };
    });
  };

  const resetClockOffsets = () => {
    if (
      (activeOverlay?.type !== 'clock-offset-reconstruction' &&
        activeOverlay?.type !== 'investigation') ||
      progress.flags.clockOffsetPuzzleSolved
    ) {
      return;
    }

    setClockOffsetFeedback(null);
    setProgress((current) => {
      if (current.flags.clockOffsetPuzzleSolved) {
        return current;
      }

      return {
        ...current,
        clockOffsets: createInitialClockOffsets(),
      };
    });
  };

  const submitClockOffsetPuzzle = () => {
    if (
      (activeOverlay?.type !== 'clock-offset-reconstruction' &&
        activeOverlay?.type !== 'investigation') ||
      progress.flags.clockOffsetPuzzleSolved
    ) {
      return;
    }

    if (!areClockOffsetsCorrect(progress.clockOffsets)) {
      setClockOffsetFeedback(CLOCK_OFFSET_INCORRECT_FEEDBACK);
      return;
    }

    setProgress((current) => {
      if (current.flags.clockOffsetPuzzleSolved) {
        return current;
      }

      return {
        ...current,
        flags: {
          ...current.flags,
          clockOffsetPuzzleSolved: true,
        },
        clockOffsets: {
          postOffice: current.clockOffsets.postOffice,
          cafe: current.clockOffsets.cafe,
          gym: current.clockOffsets.gym,
        },
      };
    });

    setClockOffsetFeedback(CLOCK_OFFSET_CORRECT_FEEDBACK);
  };

  const selectTimelineTime = (
    eventId: TimelineEventId,
    minutes: number | null,
  ) => {
    if (
      (activeOverlay?.type !== 'timeline-reconstruction' &&
      activeOverlay?.type !== 'investigation') ||
      progress.flags.timelinePuzzleSolved
    ) {
      return;
    }

    if (minutes !== null && !isSelectableTimelineMinutes(minutes)) {
      return;
    }

    setTimelineFeedback(null);
    setProgress((current) => {
      if (current.flags.timelinePuzzleSolved) {
        return current;
      }

      return {
        ...current,
        timelineDraft: {
          ...current.timelineDraft,
          [eventId]: minutes,
        },
      };
    });
  };

  const resetTimelineDraft = () => {
    if (
      (activeOverlay?.type !== 'timeline-reconstruction' &&
      activeOverlay?.type !== 'investigation') ||
      progress.flags.timelinePuzzleSolved
    ) {
      return;
    }

    setTimelineFeedback(null);
    setProgress((current) => {
      if (current.flags.timelinePuzzleSolved) {
        return current;
      }

      return {
        ...current,
        timelineDraft: createInitialTimelineDraft(),
      };
    });
  };

  const submitTimelinePuzzle = () => {
    if (
      (activeOverlay?.type !== 'timeline-reconstruction' &&
      activeOverlay?.type !== 'investigation') ||
      progress.flags.timelinePuzzleSolved
    ) {
      return;
    }

    const allSources = areAllTimelineSourcesDiscovered(
      progress.discoveredRawTimeRecords,
      progress.investigationEvidence,
    );

    if (!allSources) {
      setTimelineFeedback(TIMELINE_INCOMPLETE_FEEDBACK);
      return;
    }

    if (!areAllTimelineInputsFilled(progress.timelineDraft)) {
      setTimelineFeedback(TIMELINE_INCORRECT_FEEDBACK);
      return;
    }

    if (!areTimelineInputsCorrect(progress.timelineDraft)) {
      setTimelineFeedback(TIMELINE_INCORRECT_FEEDBACK);
      return;
    }

    setProgress((current) => {
      if (current.flags.timelinePuzzleSolved) {
        return current;
      }

      return applyTimelineDerivedEvidence({
        ...current,
        flags: {
          ...current.flags,
          timelinePuzzleSolved: true,
        },
      });
    });

    setTimelineFeedback(TIMELINE_CORRECT_FEEDBACK);
  };

  const selectTechnicalReconstructionField = (
    fieldId: TechnicalReconstructionFieldId,
    value: string,
  ) => {
    if (
      (activeOverlay?.type !== 'technical-reconstruction' &&
      activeOverlay?.type !== 'investigation') ||
      progress.flags.technicalReconstructionSolved
    ) {
      return;
    }

    const field = (
      {
        operatingMode: ['normal', 'maintenance'],
        impulseSource: ['inner', 'outer', 'automatic'],
        impulseType: ['test', 'start'],
        mainGear: ['free', 'blocked'],
      } as const
    )[fieldId];

    if (!(field as readonly string[]).includes(value)) {
      return;
    }

    setTechnicalFeedback(null);
    setProgress((current) => {
      if (current.flags.technicalReconstructionSolved) {
        return current;
      }

      return {
        ...current,
        technicalReconstructionDraft: {
          ...current.technicalReconstructionDraft,
          [fieldId]: value,
        },
      };
    });
  };

  const toggleTechnicalReconstructionEvidence = (
    fieldId: TechnicalReconstructionFieldId,
    indicatorId: MaintenanceIndicatorId,
  ) => {
    if (
      (activeOverlay?.type !== 'technical-reconstruction' &&
      activeOverlay?.type !== 'investigation') ||
      progress.flags.technicalReconstructionSolved
    ) {
      return;
    }

    const fieldDef = TECHNICAL_RECONSTRUCTION_FIELDS.find(
      (entry) => entry.id === fieldId,
    );
    if (!fieldDef) {
      return;
    }

    const discovered = getDiscoveredTechnicalObservations(
      progress.investigationEvidence,
    );
    if (!discovered.some((entry) => entry.id === indicatorId)) {
      return;
    }

    setTechnicalFeedback(null);
    setProgress((current) => {
      if (current.flags.technicalReconstructionSolved) {
        return current;
      }

      return {
        ...current,
        technicalReconstructionDraft: toggleTechnicalEvidenceSelection(
          current.technicalReconstructionDraft,
          fieldId,
          indicatorId,
          fieldDef.requiredEvidenceCount,
        ),
      };
    });
  };

  const resetTechnicalReconstructionDraft = () => {
    if (
      (activeOverlay?.type !== 'technical-reconstruction' &&
      activeOverlay?.type !== 'investigation') ||
      progress.flags.technicalReconstructionSolved
    ) {
      return;
    }

    setTechnicalFeedback(null);
    setProgress((current) => {
      if (current.flags.technicalReconstructionSolved) {
        return current;
      }

      return {
        ...current,
        technicalReconstructionDraft: createInitialTechnicalReconstructionDraft(),
      };
    });
  };

  const assignSuspectTheoryEvidence = (
    suspectId: InvestigationSuspectId,
    sectionId: TheorySectionId,
    slotIndex: number,
    evidenceId: InvestigationEvidenceId,
  ) => {
    if (!progress.flags.investigationStarted) {
      return;
    }
    if (!isInvestigationSuspectId(suspectId)) {
      return;
    }

    const discovered = progress.investigationEvidence.some(
      (entry) => entry.id === evidenceId && entry.sources.length > 0,
    );
    if (!discovered) {
      return;
    }

    setProgress((current) => {
      const nextTheories = assignTheoryEvidence(
        current.suspectTheories,
        suspectId,
        sectionId,
        slotIndex,
        evidenceId,
      );
      if (nextTheories === current.suspectTheories) {
        return current;
      }
      return {
        ...current,
        suspectTheories: nextTheories,
      };
    });
  };

  const clearSuspectTheoryEvidence = (
    suspectId: InvestigationSuspectId,
    sectionId: TheorySectionId,
    slotIndex: number,
  ) => {
    if (!progress.flags.investigationStarted) {
      return;
    }
    if (!isInvestigationSuspectId(suspectId)) {
      return;
    }

    setProgress((current) => {
      const nextTheories = clearTheoryEvidence(
        current.suspectTheories,
        suspectId,
        sectionId,
        slotIndex,
      );
      if (nextTheories === current.suspectTheories) {
        return current;
      }
      return {
        ...current,
        suspectTheories: nextTheories,
      };
    });
  };

  /**
   * Side-effect-free evaluation of a suspect theory for confrontation routing.
   * Does not persist results or advance story state (D5.2).
   */
  const evaluateTheoryConfrontation = (
    suspectId: InvestigationSuspectId,
  ) => {
    return submitTheoryConfrontation({
      suspectId,
      theory: progress.suspectTheories[suspectId],
      discoveredEvidence: progress.investigationEvidence,
      progress: {
        clockOffsetPuzzleSolved: progress.flags.clockOffsetPuzzleSolved,
        timelinePuzzleSolved: progress.flags.timelinePuzzleSolved,
        technicalReconstructionSolved:
          progress.flags.technicalReconstructionSolved,
      },
    });
  };

  const submitTechnicalReconstructionPuzzle = () => {
    if (
      (activeOverlay?.type !== 'technical-reconstruction' &&
      activeOverlay?.type !== 'investigation') ||
      progress.flags.technicalReconstructionSolved
    ) {
      return;
    }

    if (
      !areTechnicalReconstructionInputsFilled(
        progress.technicalReconstructionDraft,
      ) ||
      !areTechnicalReconstructionEvidenceFilled(
        progress.technicalReconstructionDraft,
      ) ||
      !areTechnicalReconstructionInputsCorrect(
        progress.technicalReconstructionDraft,
      )
    ) {
      setTechnicalFeedback(TECHNICAL_RECONSTRUCTION_INCORRECT_FEEDBACK);
      return;
    }

    const observationsComplete = hasDiscoveredAllMaintenanceIndicators(
      progress.investigationEvidence,
    );

    setProgress((current) => {
      if (current.flags.technicalReconstructionSolved) {
        return applyChapter4DerivedEvidence(current);
      }

      return applyChapter4DerivedEvidence({
        ...current,
        flags: {
          ...current.flags,
          technicalReconstructionSolved: true,
        },
      });
    });

    setTechnicalFeedback(
      observationsComplete
        ? TECHNICAL_RECONSTRUCTION_CORRECT_FEEDBACK
        : TECHNICAL_RECONSTRUCTION_OBSERVATIONS_FEEDBACK,
    );
  };

  const activateMaintenanceBoxCover = () => {
    if (
      activeOverlay?.type !== 'maintenance-box' ||
      progress.flags.maintenanceBoxOpened
    ) {
      return;
    }

    if (selectedItemId === 'screwdriver') {
      if (!progress.inventory.includes('screwdriver')) {
        return;
      }

      setProgress((current) =>
        applyItemUse(current, 'screwdriver', {
          consume: false,
          flags: { maintenanceBoxOpened: true },
        }),
      );
      setMaintenanceBoxFeedback(MAINTENANCE_BOX_OPEN_SUCCESS);
      setSelectedItemId(null);
      return;
    }

    if (selectedItemId) {
      setMaintenanceBoxFeedback(INCORRECT_ITEM_TEXT);
      return;
    }

    setMaintenanceBoxFeedback(MAINTENANCE_BOX_NEED_SCREWDRIVER);
  };

  // W-03 and other items cannot operate the blocked key socket.

  const inspectMaintenanceEventStrip = () => {
    if (
      activeOverlay?.type !== 'maintenance-box' ||
      !progress.flags.maintenanceBoxOpened
    ) {
      return;
    }

    setMaintenanceBoxFeedback(null);
    openDocument('mechanical-event-strip', { fromMaintenanceBox: true });
  };

  const inspectMaintenanceIndicator = (id: MaintenanceIndicatorId) => {
    if (
      activeOverlay?.type !== 'maintenance-box' ||
      !progress.flags.maintenanceBoxOpened
    ) {
      return;
    }

    const indicator = getMaintenanceIndicator(id);
    setProgress((current) => {
      const nextEvidence = mergeInvestigationEvidence(
        current.investigationEvidence,
        [
          {
            id: indicator.evidenceId,
            source: 'Äußerer Wartungskasten',
          },
        ],
      );
      if (nextEvidence === current.investigationEvidence) {
        return applyChapter4DerivedEvidence(current);
      }
      return applyChapter4DerivedEvidence({
        ...current,
        investigationEvidence: nextEvidence,
      });
    });
    setMaintenanceBoxFeedback(indicator.inspectionText);
  };

  const inspectMaintenanceKeySocket = () => {
    if (
      activeOverlay?.type !== 'maintenance-box' ||
      !progress.flags.maintenanceBoxOpened
    ) {
      return;
    }

    if (selectedItemId) {
      setMaintenanceBoxFeedback(INCORRECT_ITEM_TEXT);
      return;
    }

    if (
      progress.flags.investigationStarted &&
      !progress.flags.metalFragmentTaken
    ) {
      setMaintenanceBoxFeedback(FRAGMENT_DISCOVER_TEXT);
      return;
    }

    setMaintenanceBoxFeedback(
      progress.flags.metalFragmentTaken
        ? FRAGMENT_TAKEN_SOCKET_TEXT
        : MAINTENANCE_KEY_SOCKET_TEXT,
    );
  };

  const takeMetalFragmentFromMaintenanceBox = () => {
    if (
      activeOverlay?.type !== 'maintenance-box' ||
      !progress.flags.maintenanceBoxOpened ||
      !progress.flags.investigationStarted ||
      progress.flags.metalFragmentTaken
    ) {
      return;
    }

    setProgress((current) => {
      if (current.flags.metalFragmentTaken) {
        return current;
      }

      return {
        ...current,
        inventory: withUniqueItem(current.inventory, 'metal-fragment'),
        flags: {
          ...current.flags,
          metalFragmentTaken: true,
        },
      };
    });
    setSelectedItemId(null);
    setMaintenanceBoxFeedback(
      'Du nimmst das kleine Metallstück aus der Aufnahme. Die Sperrklinke blockiert den Mechanismus weiterhin.',
    );
  };

  const takeLeftHeartHalfFromMaintenanceBox = () => {
    if (
      activeOverlay?.type !== 'maintenance-box' ||
      !progress.flags.maintenanceBoxOpened ||
      !progress.flags.investigationStarted ||
      progress.flags.leftHeartHalfTaken
    ) {
      return;
    }

    setProgress((current) => {
      if (current.flags.leftHeartHalfTaken) {
        return current;
      }

      return {
        ...current,
        inventory: withUniqueItem(current.inventory, 'wooden-heart-left'),
        flags: {
          ...current.flags,
          leftHeartHalfTaken: true,
        },
      };
    });
    setSelectedItemId(null);
    setMaintenanceBoxFeedback(
      'Du nimmst das kleine Holzstück aus dem unteren Fach. Die Form erinnert an eine Hälfte eines Herzens.',
    );
  };

  const openEmergencyReleasePuzzle = (options?: { usingCrank?: boolean }) => {
    if (
      !progress.flags.maintenanceBoxOpened ||
      !progress.flags.emergencyReleaseCrankTaken
    ) {
      return;
    }

    const alreadyAvailable =
      progress.flags.emergencyReleaseActivated ||
      progress.flags.emergencyReleaseSolved;

    if (!alreadyAvailable) {
      const usingCrank =
        options?.usingCrank === true ||
        selectedItemId === 'emergency-release-crank';

      if (!usingCrank) {
        if (selectedItemId) {
          setMaintenanceBoxFeedback(INCORRECT_ITEM_TEXT);
        } else {
          setMaintenanceBoxFeedback(
            'Für die Notentriegelung brauchst du die spezielle Entriegelungskurbel.',
          );
        }
        return;
      }

      if (!progress.inventory.includes('emergency-release-crank')) {
        setMaintenanceBoxFeedback(
          'Für die Notentriegelung brauchst du die spezielle Entriegelungskurbel.',
        );
        return;
      }

      setProgress((current) => {
        if (current.flags.emergencyReleaseActivated) {
          return current;
        }
        return {
          ...current,
          flags: {
            ...current.flags,
            emergencyReleaseActivated: true,
          },
        };
      });
    }

    setProgress((current) => recoverEmergencyReleaseInstructions(current));
    setEmergencyReleaseFeedback(
      progress.flags.emergencyReleaseSolved
        ? EMERGENCY_RELEASE_CORRECT_FEEDBACK
        : null,
    );
    setSelectedItemId(null);
    setMaintenanceBoxFeedback(null);
    setActiveOverlay({ type: 'emergency-release' });
  };

  const activateEmergencyReleaseMechanism = () => {
    if (
      activeOverlay?.type !== 'maintenance-box' ||
      !progress.flags.maintenanceBoxOpened ||
      !progress.flags.emergencyReleaseCrankTaken
    ) {
      return;
    }

    openEmergencyReleasePuzzle({
      usingCrank: selectedItemId === 'emergency-release-crank',
    });
  };

  const stepEmergencyReleaseWheel = (
    wheelIndex: 0 | 1 | 2 | 3,
    direction: -1 | 1,
  ) => {
    if (
      activeOverlay?.type !== 'emergency-release' ||
      progress.flags.emergencyReleaseSolved
    ) {
      return;
    }

    setProgress((current) => {
      if (current.flags.emergencyReleaseSolved) {
        return current;
      }
      const previous = current.emergencyReleaseWheels;
      return {
        ...current,
        emergencyReleaseWheels: applyEmergencyReleaseMove(
          previous,
          wheelIndex,
          direction,
        ),
        emergencyReleaseHistory: pushEmergencyReleaseHistory(
          current.emergencyReleaseHistory,
          previous,
        ),
      };
    });
    setEmergencyReleaseFeedback(null);
  };

  const undoEmergencyReleaseMove = () => {
    if (
      activeOverlay?.type !== 'emergency-release' ||
      progress.flags.emergencyReleaseSolved
    ) {
      return;
    }

    setProgress((current) => {
      if (current.flags.emergencyReleaseSolved) {
        return current;
      }
      const result = undoEmergencyRelease(
        current.emergencyReleaseWheels,
        current.emergencyReleaseHistory,
      );
      return {
        ...current,
        emergencyReleaseWheels: result.wheels,
        emergencyReleaseHistory: result.history,
      };
    });
    setEmergencyReleaseFeedback(null);
  };

  const resetEmergencyReleasePuzzle = () => {
    if (
      activeOverlay?.type !== 'emergency-release' ||
      progress.flags.emergencyReleaseSolved
    ) {
      return;
    }

    const reset = resetEmergencyRelease();
    setProgress((current) => {
      if (current.flags.emergencyReleaseSolved) {
        return current;
      }
      return {
        ...current,
        emergencyReleaseWheels: reset.wheels,
        emergencyReleaseHistory: reset.history,
      };
    });
    setEmergencyReleaseFeedback(null);
  };

  const submitEmergencyReleasePuzzle = () => {
    if (
      activeOverlay?.type !== 'emergency-release' ||
      progress.flags.emergencyReleaseSolved
    ) {
      return;
    }

    if (!isEmergencyReleaseSolved(progress.emergencyReleaseWheels)) {
      setEmergencyReleaseFeedback(EMERGENCY_RELEASE_INCORRECT_FEEDBACK);
      return;
    }

    setProgress((current) => {
      if (current.flags.emergencyReleaseSolved) {
        return current;
      }
      return applyChapter4ClosingEligibility(
        {
          ...current,
          flags: {
            ...current.flags,
            emergencyReleaseSolved: true,
            emergencyReleaseActivated: true,
          },
          emergencyReleaseHistory: [],
        },
        { unlockingNow: true },
      );
    });
    setEmergencyReleaseFeedback(EMERGENCY_RELEASE_CORRECT_FEEDBACK);
  };

  const openEmergencyReleaseInstructions = () => {
    if (activeOverlay?.type !== 'emergency-release') {
      return;
    }

    openDocument('emergency-release-instructions-007', {
      fromEmergencyRelease: true,
    });
  };

  const activateChristmasClockSocket = (socketId: MemorySocketId) => {
    if (activeOverlay?.type !== 'christmas-clock') {
      return;
    }

    if (!progress.flags.clockTowerReunionCompleted) {
      return;
    }

    if (
      socketId === 'V' &&
      !selectedItemId &&
      isFifthSocketRevelationPending(progress.chapter, progress.flags)
    ) {
      setChristmasClockFeedback(null);
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'fifth-socket-revelation',
      });
      return;
    }

    if (
      socketId === 'V' &&
      !selectedItemId &&
      isFifthSocketPuzzleAvailable(
        progress.chapter,
        progress.flags,
        progress.installedMemories,
      )
    ) {
      setChristmasClockFeedback(null);
      setFifthSocketFeedback(null);
      setFifthSocketReturn(false);
      setActiveOverlay({ type: 'fifth-socket' });
      return;
    }

    const result = applyChristmasClockSocketTap(
      progress,
      socketId,
      selectedItemId,
    );
    setProgress(result.progress);
    if (result.clearSelection) {
      setSelectedItemId(null);
    }

    if (isMemorySocketCompletionPending(result.progress)) {
      setChristmasClockFeedback(null);
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'memory-socket-completion',
      });
      return;
    }

    setChristmasClockFeedback(result.feedback);
  };

  const openRhythmMechanism = () => {
    if (activeOverlay?.type !== 'christmas-clock') {
      return;
    }

    if (
      !isRhythmPuzzleAvailable(
        progress.chapter,
        progress.flags,
        progress.installedMemories,
      )
    ) {
      return;
    }

    if (isRhythmDialoguePending(progress.chapter, progress.flags)) {
      setChristmasClockFeedback(null);
      setStorySequenceLineIndex(0);
      setActiveOverlay({
        type: 'story-sequence',
        sequenceId: 'rhythm-mechanism-completion',
      });
      return;
    }

    setChristmasClockFeedback(null);
    setRhythmFeedback(
      progress.flags.rhythmPuzzleSolved ? RHYTHM_CORRECT_FEEDBACK : null,
    );
    setSelectedRhythmGeneratorId('II');
    setActiveOverlay({ type: 'rhythm-mechanism' });
  };

  const selectRhythmGenerator = (generatorId: RhythmGeneratorId) => {
    if (activeOverlay?.type !== 'rhythm-mechanism') {
      return;
    }
    if (progress.flags.rhythmPuzzleSolved) {
      return;
    }
    setSelectedRhythmGeneratorId(generatorId);
    setRhythmFeedback(null);
  };

  const moveRhythmGenerator = (direction: -1 | 1) => {
    if (activeOverlay?.type !== 'rhythm-mechanism') {
      return;
    }
    if (progress.flags.rhythmPuzzleSolved) {
      return;
    }
    if (
      !canMoveRhythmGenerator(
        progress.rhythmStarts,
        selectedRhythmGeneratorId,
        direction,
        false,
      )
    ) {
      return;
    }

    setProgress((current) => {
      if (current.flags.rhythmPuzzleSolved) {
        return current;
      }
      return {
        ...current,
        rhythmStarts: applyRhythmMove(
          current.rhythmStarts,
          selectedRhythmGeneratorId,
          direction,
        ),
      };
    });
    setRhythmFeedback(null);
  };

  const resetRhythmMechanism = () => {
    if (activeOverlay?.type !== 'rhythm-mechanism') {
      return;
    }
    if (progress.flags.rhythmPuzzleSolved) {
      return;
    }

    setProgress((current) => {
      if (current.flags.rhythmPuzzleSolved) {
        return current;
      }
      return {
        ...current,
        rhythmStarts: resetRhythmStarts(),
      };
    });
    setRhythmFeedback(null);
  };

  const submitRhythmMechanism = () => {
    if (activeOverlay?.type !== 'rhythm-mechanism') {
      return;
    }
    if (progress.flags.rhythmPuzzleSolved) {
      return;
    }

    if (!isRhythmConfigurationValid(progress.rhythmStarts)) {
      setRhythmFeedback(RHYTHM_INCORRECT_FEEDBACK);
      return;
    }

    setProgress((current) => {
      if (current.flags.rhythmPuzzleSolved) {
        return current;
      }
      return {
        ...current,
        flags: {
          ...current.flags,
          rhythmPuzzleSolved: true,
        },
      };
    });
    setRhythmFeedback(RHYTHM_CORRECT_FEEDBACK);
    setStorySequenceLineIndex(0);
    setActiveOverlay({
      type: 'story-sequence',
      sequenceId: 'rhythm-mechanism-completion',
    });
  };

  const setFifthSocketLeverPosition = (position: FifthSocketLeverPosition) => {
    if (activeOverlay?.type !== 'fifth-socket') {
      return;
    }
    if (progress.flags.fifthSocketFreilaufConfirmed) {
      return;
    }

    setProgress((current) => {
      if (current.flags.fifthSocketFreilaufConfirmed) {
        return current;
      }
      if (current.fifthSocketLever === position) {
        return current;
      }
      return {
        ...current,
        fifthSocketLever: position,
      };
    });
    setFifthSocketFeedback(null);
  };

  const submitFifthSocketLever = () => {
    if (activeOverlay?.type !== 'fifth-socket') {
      return;
    }
    if (progress.flags.fifthSocketFreilaufConfirmed) {
      return;
    }

    if (
      !isFifthSocketConfigurationValid(
        progress.chapter,
        progress.flags,
        progress.installedMemories,
        progress.fifthSocketLever,
      )
    ) {
      setFifthSocketFeedback(FIFTH_SOCKET_RUECKLAUF_FEEDBACK);
      return;
    }

    setProgress((current) => {
      if (current.flags.fifthSocketFreilaufConfirmed) {
        return current;
      }
      return {
        ...current,
        fifthSocketLever: 'freilauf',
        flags: {
          ...current.flags,
          fifthSocketFreilaufConfirmed: true,
        },
      };
    });
    setFifthSocketFeedback(null);
    setStorySequenceLineIndex(0);
    setActiveOverlay({
      type: 'story-sequence',
      sequenceId: 'fifth-socket-revelation',
    });
  };

  const openClockTowerNoteFromFifthSocket = (noteId: ClockTowerNoteId) => {
    if (activeOverlay?.type !== 'fifth-socket') {
      return;
    }
    const meta = CLOCK_TOWER_NOTES[noteId];
    if (!progress.discoveredClockTowerNotes.includes(noteId)) {
      return;
    }
    openDocument(meta.documentId, { fromFifthSocket: true });
  };

  const startChristmasClockTime = () => {
    if (activeOverlay?.type !== 'christmas-clock') {
      return;
    }

    if (
      !canRestoreChristmasClock(
        progress.chapter,
        progress.flags,
        progress.installedMemories,
      )
    ) {
      return;
    }

    setProgress((current) => {
      if (current.flags.midnightReached) {
        return current;
      }
      return {
        ...current,
        flags: {
          ...current.flags,
          midnightReached: true,
        },
      };
    });
    setChristmasClockFeedback(null);
    setStorySequenceLineIndex(0);
    setActiveOverlay({
      type: 'story-sequence',
      sequenceId: 'midnight-restoration',
    });
  };

  const openWinterheimMessage = () => {
    if (!progress.flags.contactPlatePuzzleSolved) {
      return;
    }

    setActiveOverlay({
      type: 'document',
      documentId: 'winterheim-draft-message',
    });
  };

  const continueWinterheimMessage = () => {
    if (!progress.flags.contactPlatePuzzleSolved) {
      return;
    }

    if (progress.flags.winterheimRevelationCompleted) {
      if (maybeOpenChapter3Transition()) {
        return;
      }
      setActiveOverlay(null);
      return;
    }

    setStorySequenceLineIndex(0);
    setActiveOverlay({
      type: 'story-sequence',
      sequenceId: 'winterheim-revelation',
    });
  };

  const collectExperienceMemoryFromDrawer = () => {
    if (progress.flags.experienceMemoryTaken) {
      setInspectionText(
        'Zwischen alten Notizen und anderen Materialien hast du ein kleines Abenteuerbuch gefunden.',
      );
      setInspectionAction(null);
      setInspectionSecondaryAction(null);
      return;
    }

    setProgress((current) => {
      if (current.flags.experienceMemoryTaken) {
        return current;
      }

      return {
        ...current,
        inventory: withUniqueItem(current.inventory, 'experience-memory'),
        flags: {
          ...current.flags,
          experienceMemoryTaken: true,
        },
      };
    });

    setSelectedItemId(null);
    setInspectionText(
      'In der Schublade liegt ein kleines ledergebundenes Buch. Auf seinem Einband ist eine winzige Gravur zu erkennen.',
    );
    setInspectionAction(null);
    setInspectionSecondaryAction(null);
  };

  return {
    progress,
    currentScene,
    hasStartedGame,
    selectedItemId,
    inspectionText,
    inspectionAction,
    inspectionSecondaryAction,
    activeOverlay,
    chestWheels,
    chestFeedback,
    doorDigits,
    doorFeedback,
    combinationFeedback,
    orderFeedback,
    pickupFeedback,
    pickupPuzzleClues,
    routePuzzleClues,
    deductionFeedback,
    routeFeedback,
    contactPlateFeedback,
    clockOffsetFeedback,
    clockOffsetDocumentsExpanded,
    clockOffsetScrollTop,
    setClockOffsetDocumentsExpanded,
    setClockOffsetScrollTop,
    maintenanceBoxFeedback,
    maintenanceBoxScrollTop,
    setMaintenanceBoxScrollTop,
    timelineFeedback,
    timelineDocumentsExpanded,
    timelineScrollTop,
    setTimelineDocumentsExpanded,
    setTimelineScrollTop,
    technicalFeedback,
    technicalDocumentsExpanded,
    technicalScrollTop,
    setTechnicalDocumentsExpanded,
    setTechnicalScrollTop,
    activeHintGroup,
    revealedHintCount,
    dialogueShowFirstExchange,
    activeDialogueTopicId,
    storySequenceLineIndex,
    beginNewAdventure,
    completeIntro,
    completeVillageIntro,
    prepareGameEntry,
    activateHotspot,
    toggleInventoryItem,
    openInventory,
    useInventoryItemFromOverlay,
    combineInventoryItems,
    clearCombinationFeedback,
    grantDevSampleItems,
    runInspectionAction,
    closeOverlay,
    openHints,
    openJournal,
    openInvestigation,
    closeInvestigationToJournal,
    enableInvestigationConfrontation,
    submitSuspectConfrontation,
    discoverInvestigationDocument,
    prepareInvestigationClockView,
    prepareInvestigationTimelineView,
    prepareInvestigationTechnicalView,
    revealNextHint,
    stepChestWheel,
    tryOpenChest,
    collectCrankFromChest,
    openDocument,
    openDocumentFromLetterTray,
    openClockTowerNoteFromDesk,
    openInvestigationDocumentFromFolder,
    openInvestigationDocumentFromJournal,
    openClockOffsetReconstruction,
    openInvestigationDocumentFromClockOffset,
    openTimelineReconstruction,
    openInvestigationDocumentFromTimeline,
    openTechnicalReconstruction,
    openInvestigationDocumentFromTechnical,
    enterDoorDigit,
    backspaceDoorDigit,
    tryOpenDoor,
    leaveCabin,
    openMap,
    travelToMapLocation,
    continueNpcIntro,
    selectDialogueTopic,
    selectDeductionSuspect,
    toggleDeductionEvidence,
    clearDeductionEvidence,
    submitDeduction,
    selectRouteNode,
    undoRouteNode,
    resetRouteDraft,
    submitRouteReconstruction,
    submitGearOrder,
    assignPickupPerson,
    cyclePickupScratch,
    submitPickupList,
    completeChapterTransition,
    advanceStorySequence,
    openStorySequenceReplay,
    openContactPlatePuzzleForDevReplay,
    collectSecondLetterHalfFromCabinet,
    collectBrassStencilFromCabinet,
    rotateFloorPlanStencil,
    removeFloorPlanStencil,
    placeFloorPlanStencil,
    revealTavernSymbolLock,
    stepTavernSymbolLock,
    confirmTavernSymbolLock,
    swapContactPlate,
    rotateContactPlate,
    submitContactPlatePuzzle,
    stepClockOffsetValue,
    resetClockOffsets,
    submitClockOffsetPuzzle,
    selectTimelineTime,
    resetTimelineDraft,
    submitTimelinePuzzle,
    selectTechnicalReconstructionField,
    toggleTechnicalReconstructionEvidence,
    resetTechnicalReconstructionDraft,
    submitTechnicalReconstructionPuzzle,
    assignSuspectTheoryEvidence,
    clearSuspectTheoryEvidence,
    evaluateTheoryConfrontation,
    activateMaintenanceBoxCover,
    inspectMaintenanceEventStrip,
    inspectMaintenanceIndicator,
    inspectMaintenanceKeySocket,
    takeMetalFragmentFromMaintenanceBox,
    takeLeftHeartHalfFromMaintenanceBox,
    activateEmergencyReleaseMechanism,
    stepEmergencyReleaseWheel,
    undoEmergencyReleaseMove,
    resetEmergencyReleasePuzzle,
    submitEmergencyReleasePuzzle,
    openEmergencyReleaseInstructions,
    emergencyReleaseFeedback,
    christmasClockFeedback,
    activateChristmasClockSocket,
    openRhythmMechanism,
    rhythmFeedback,
    selectedRhythmGeneratorId,
    selectRhythmGenerator,
    moveRhythmGenerator,
    resetRhythmMechanism,
    submitRhythmMechanism,
    canMoveRhythmLeft: canMoveRhythmGenerator(
      progress.rhythmStarts,
      selectedRhythmGeneratorId,
      -1,
      progress.flags.rhythmPuzzleSolved,
    ),
    canMoveRhythmRight: canMoveRhythmGenerator(
      progress.rhythmStarts,
      selectedRhythmGeneratorId,
      1,
      progress.flags.rhythmPuzzleSolved,
    ),
    fifthSocketFeedback,
    setFifthSocketLeverPosition,
    submitFifthSocketLever,
    openClockTowerNoteFromFifthSocket,
    startChristmasClockTime,
    socketVLabel: getFifthSocketLabel(progress.flags),
    socketVCaption: getFifthSocketCaption(progress.flags),
    centralClockDisplay: getCentralClockDisplay(progress.flags),
    openWinterheimMessage,
    continueWinterheimMessage,
    resetProgress,
  };
}
