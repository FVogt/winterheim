import { useEffect, useState } from 'react';
import { TowerOpening } from './TowerOpening';
import type { ChestSymbolId } from '../data/chestLock';
import { getVisibleCharacterPlacements } from '../data/characterPlacements';
import { CHARACTERS } from '../data/characters';
import { DIALOGUES, type DialogueTopicId } from '../data/dialogues';
import { DOCUMENTS, type DocumentId } from '../data/documents';
import type { GearOrderDraft } from '../data/gearOrders';
import type { StencilOrientation } from '../data/brassStencil';
import type { HintGroup } from '../data/hints';
import type { TavernSymbolLockWheels } from '../data/tavernSymbolLock';
import type { ContactPlateBoard } from '../data/contactPlatePuzzle';
import type {
  AdjustableClockId,
  ClockOffsetState,
} from '../data/clockOffsetPuzzle';
import type { ItemId } from '../data/items';
import type {
  InvestigationDocumentId,
  InvestigationFolderId,
  RawTimeRecordId,
} from '../data/investigationDocuments';
import {
  getInvestigationEvidenceDisplay,
  type DiscoveredInvestigationEvidence,
  type InvestigationEvidenceId,
} from '../data/investigationEvidence';
import { getJournalContent } from '../data/journal';
import { InvestigationFolderOverlay } from './InvestigationFolderOverlay';
import {
  getVisibleMapLocations,
  type MapLocationDefinition,
} from '../data/map';
import type {
  PickupPersonId,
  ScratchMark,
} from '../data/pickupLedger';
import type { Scene } from '../data/types';
import type { InspectionAction } from '../game/interactions';
import type { ConfrontationEvaluation } from '../data/confrontationValidation';
import type {
  InvestigationSuspectId,
  SuspectTheories,
  TheorySectionId,
} from '../data/suspectTheories';
import type { ActiveOverlay, GameProgress, ProgressFlags } from '../game/types';
import { BottomNav } from './BottomNav';
import { BlueprintOverlay } from './BlueprintOverlay';
import {
  CHAPTER_1_TO_2_CONTENT,
  CHAPTER_2_TO_3_CONTENT,
  CHAPTER_3_TO_4_CONTENT,
  CHAPTER_4_TO_5_CONTENT,
  ChapterTransitionOverlay,
} from './ChapterTransitionOverlay';
import { PhotoFrameDetailOverlay } from './PhotoFrameDetailOverlay';
import { ChestLockOverlay } from './ChestLockOverlay';
import {
  getStoryLinePortraitNpcId,
  getStorySequence,
  type StorySequenceId,
} from '../data/storySequences';
import { DevPanel } from './DevPanel';
import { DialoguePanel } from './DialoguePanel';
import { WinterheimRevelationPresentation } from './WinterheimRevelationPresentation';
import {
  preloadWinterheimRevelationImage,
  WINTERHEIM_REVELATION_PRESENTATION_EXPERIMENT,
} from '../data/winterheimRevelationPresentation';
import { DocumentOverlay } from './DocumentOverlay';
import type {
  DeductionCaseId,
  DeductionSuspectId,
  EvidenceLetter,
} from '../data/deduction';
import type { RouteNodeId } from '../data/routeReconstruction';
import { DoorLockOverlay } from './DoorLockOverlay';
import { DeductionOverlay } from './DeductionOverlay';
import { EvidenceDetailOverlay } from './EvidenceDetailOverlay';
import { GameHeader } from './GameHeader';
import { RouteMapOverlay } from './RouteMapOverlay';
import { HintOverlay } from './HintOverlay';
import { InspectionPanel } from './InspectionPanel';
import { InventoryBar } from './InventoryBar';
import { InventoryOverlay } from './InventoryOverlay';
import { InvestigationWorkspace } from './InvestigationWorkspace';
import { JournalOverlay } from './JournalOverlay';
import { AssembledLetterDetailOverlay } from './AssembledLetterDetailOverlay';
import { BookshelfSideDetailOverlay } from './BookshelfSideDetailOverlay';
import { ContactPlatePuzzleOverlay } from './ContactPlatePuzzleOverlay';
import { ClockOffsetOverlay } from './ClockOffsetOverlay';
import { TimelineOverlay } from './TimelineOverlay';
import {
  areAllTimelineSourcesDiscovered,
  getDiscoveredTimelineEvents,
  type TimelineDraft,
  type TimelineEventId,
} from '../data/timelineReconstruction';
import { TechnicalReconstructionOverlay } from './TechnicalReconstructionOverlay';
import {
  getDiscoveredTechnicalObservations,
  hasTechnicalReconstructionEvidence,
  type TechnicalReconstructionDraft,
  type TechnicalReconstructionFieldId,
} from '../data/technicalReconstruction';
import { MaintenanceBoxOverlay } from './MaintenanceBoxOverlay';
import { EmergencyReleaseOverlay } from './EmergencyReleaseOverlay';
import { ChristmasClockOverlay } from './ChristmasClockOverlay';
import { RhythmMechanismOverlay } from './RhythmMechanismOverlay';
import { FifthSocketOverlay } from './FifthSocketOverlay';
import type {
  InstalledMemories,
  MemorySocketId,
} from '../data/christmasClock';
import type { FifthSocketLeverPosition } from '../data/fifthSocket';
import type {
  RhythmGeneratorId,
  RhythmStarts,
} from '../data/rhythmPuzzle';
import type { EmergencyReleaseWheels } from '../data/emergencyRelease';
import { FractureComparisonOverlay } from './FractureComparisonOverlay';
import { TavernDeliveryListDetailOverlay } from './TavernDeliveryListDetailOverlay';
import { getDiscoveredMaintenanceIndicatorIds } from '../data/maintenanceBox';
import type { MaintenanceIndicatorId } from '../data/maintenanceBox';
import { TavernFloorPlanDetailOverlay } from './TavernFloorPlanDetailOverlay';
import { FilingCabinetDetailOverlay } from './FilingCabinetDetailOverlay';
import { LetterTrayOverlay } from './LetterTrayOverlay';
import { ClockTowerNotesOverlay } from './ClockTowerNotesOverlay';
import type { ClockTowerNoteId } from '../data/clockTowerNotes';
import { MapOverlay } from './MapOverlay';
import { OrderArchiveOverlay } from './OrderArchiveOverlay';
import { PickupLedgerOverlay } from './PickupLedgerOverlay';
import { SceneView } from './SceneView';
import { VillageDetailOverlay } from './VillageDetailOverlay';
import { VillageIntroOverlay } from './VillageIntroOverlay';

type GameScreenProps = {
  scene: Scene;
  chapter: number;
  showClock: boolean;
  clockTime: string;
  mapUnlocked: boolean;
  journalUnlocked: boolean;
  progressFlags: ProgressFlags;
  discussedDialogueTopics: DialogueTopicId[];
  investigationEvidence: DiscoveredInvestigationEvidence[];
  discoveredInvestigationDocuments: InvestigationDocumentId[];
  discoveredClockTowerNotes: ClockTowerNoteId[];
  inspectionText: string;
  inspectionAction: InspectionAction | null;
  inspectionSecondaryAction?: InspectionAction | null;
  inventory: ItemId[];
  selectedItemId: ItemId | null;
  installedMemories: InstalledMemories;
  rhythmStarts: RhythmStarts;
  fifthSocketLever: FifthSocketLeverPosition;
  activeOverlay: ActiveOverlay | null;
  chestWheels: ChestSymbolId[];
  chestFeedback: string | null;
  chestSolved: boolean;
  crankTaken: boolean;
  doorUnlocked: boolean;
  doorDigits: string;
  doorFeedback: string | null;
  combinationFeedback: string | null;
  orderFeedback: string | null;
  pickupFeedback: string | null;
  pickupAssignments: Array<PickupPersonId | null>;
  pickupScratchpad: ScratchMark[][];
  pickupPuzzleClues: Array<{ id: string; text: string; source: string }>;
  routePuzzleClues: Array<{ id: string; text: string; source: string }>;
  deductionSuspectId: DeductionSuspectId | null;
  deductionEvidenceIds: EvidenceLetter[];
  deductionFeedback: string[] | null;
  routeDraft: RouteNodeId[];
  routeFeedback: string | null;
  stencilOrientation: StencilOrientation;
  tavernSymbolLockWheels: TavernSymbolLockWheels;
  contactPlateBoard: ContactPlateBoard;
  contactPlateFeedback: string | null;
  clockOffsets: ClockOffsetState;
  clockOffsetFeedback: string | null;
  clockOffsetDocumentsExpanded: boolean;
  clockOffsetScrollTop: number;
  maintenanceBoxFeedback: string | null;
  maintenanceBoxScrollTop: number;
  timelineDraft: TimelineDraft;
  timelineFeedback: string | null;
  timelineDocumentsExpanded: boolean;
  timelineScrollTop: number;
  technicalReconstructionDraft: TechnicalReconstructionDraft;
  technicalFeedback: string | null;
  technicalDocumentsExpanded: boolean;
  technicalScrollTop: number;
  suspectTheories: SuspectTheories;
  discoveredRawTimeRecords: RawTimeRecordId[];
  activeHintGroup: HintGroup | null;
  revealedHintCount: number;
  dialogueShowFirstExchange: boolean;
  activeDialogueTopicId: DialogueTopicId | null;
  storySequenceLineIndex: number;
  onHotspotActivate: (hotspotId: string) => void;
  onToggleInventoryItem: (itemId: ItemId) => void;
  onOpenInventory: () => void;
  onUseInventoryItem: (itemId: ItemId) => void;
  onCombineInventoryItems: (firstId: ItemId, secondId: ItemId) => ItemId | null;
  onClearCombinationFeedback: () => void;
  onGrantDevSampleItems: () => void;
  onInspectionAction: (actionId: InspectionAction['id']) => void;
  onCloseOverlay: () => void;
  onStepChestWheel: (index: number, direction: -1 | 1) => void;
  onTryOpenChest: () => void;
  onReadRouteNote: () => void;
  onDoorDigit: (digit: string) => void;
  onDoorBackspace: () => void;
  onTryOpenDoor: () => void;
  onLeaveCabin: () => void;
  onCompleteVillageIntro: () => void;
  onOpenMap: () => void;
  onOpenJournal: () => void;
  onTravelToMapLocation: (location: MapLocationDefinition) => void;
  onContinueNpcIntro: () => void;
  onSelectDialogueTopic: (topicId: DialogueTopicId) => void;
  onSelectDeductionSuspect: (suspectId: DeductionSuspectId) => void;
  onToggleDeductionEvidence: (evidenceId: EvidenceLetter) => void;
  onClearDeductionEvidence: () => void;
  onSubmitDeduction: () => void;
  onSelectRouteNode: (nodeId: RouteNodeId) => void;
  onUndoRouteNode: () => void;
  onResetRouteDraft: () => void;
  onSubmitRouteReconstruction: () => void;
  onSubmitGearOrder: (draft: GearOrderDraft) => void;
  onAssignPickupPerson: (
    slotIndex: number,
    personId: PickupPersonId | null,
  ) => void;
  onCyclePickupScratch: (personIndex: number, slotIndex: number) => void;
  onAcceptPickupScratch: (scratchpad: GameProgress['pickupScratchpad']) => void;
  onSubmitPickupList: () => void;
  onOpenDocumentFromLetterTray: (documentId: DocumentId) => void;
  onOpenClockTowerNoteFromDesk: (noteId: ClockTowerNoteId) => void;
  onOpenInvestigationDocumentFromFolder: (
    documentId: InvestigationDocumentId,
  ) => void;
  onOpenInvestigation: () => void;
  onCloseInvestigationToJournal: () => void;
  onDiscoverInvestigationDocument: (
    documentId: InvestigationDocumentId,
  ) => void;
  onPrepareInvestigationClockView: () => void;
  onPrepareInvestigationTimelineView: () => void;
  onPrepareInvestigationTechnicalView: () => void;
  onOpenInvestigationDocumentFromClockOffset: (
    documentId: InvestigationDocumentId,
  ) => void;
  onOpenInvestigationDocumentFromTimeline: (
    documentId: InvestigationDocumentId,
  ) => void;
  onOpenInvestigationDocumentFromTechnical: (
    documentId: InvestigationDocumentId,
  ) => void;
  onStepClockOffset: (clockId: AdjustableClockId, direction: -1 | 1) => void;
  onResetClockOffsets: () => void;
  onSubmitClockOffsetPuzzle: () => void;
  onClockOffsetDocumentsExpandedChange: (expanded: boolean) => void;
  onClockOffsetScrollTopChange: (scrollTop: number) => void;
  onSelectTimelineTime: (eventId: TimelineEventId, minutes: number | null) => void;
  onResetTimelineDraft: () => void;
  onSubmitTimelinePuzzle: () => void;
  onTimelineDocumentsExpandedChange: (expanded: boolean) => void;
  onTimelineScrollTopChange: (scrollTop: number) => void;
  onSelectTechnicalReconstructionField: (
    fieldId: TechnicalReconstructionFieldId,
    value: string,
  ) => void;
  onToggleTechnicalReconstructionEvidence: (
    fieldId: TechnicalReconstructionFieldId,
    indicatorId: MaintenanceIndicatorId,
  ) => void;
  onResetTechnicalReconstructionDraft: () => void;
  onSubmitTechnicalReconstructionPuzzle: () => void;
  onTechnicalDocumentsExpandedChange: (expanded: boolean) => void;
  onTechnicalScrollTopChange: (scrollTop: number) => void;
  onAssignSuspectTheoryEvidence: (
    suspectId: InvestigationSuspectId,
    sectionId: TheorySectionId,
    slotIndex: number,
    evidenceId: InvestigationEvidenceId,
  ) => void;
  onClearSuspectTheoryEvidence: (
    suspectId: InvestigationSuspectId,
    sectionId: TheorySectionId,
    slotIndex: number,
  ) => void;
  onActivateMaintenanceBoxCover: () => void;
  onInspectMaintenanceEventStrip: () => void;
  onInspectMaintenanceIndicator: (id: MaintenanceIndicatorId) => void;
  onInspectMaintenanceKeySocket: () => void;
  onTakeMetalFragmentFromMaintenanceBox: () => void;
  onTakeLeftHeartHalfFromMaintenanceBox: () => void;
  onActivateEmergencyReleaseMechanism: () => void;
  onMaintenanceBoxScrollTopChange: (scrollTop: number) => void;
  emergencyReleaseWheels: EmergencyReleaseWheels;
  emergencyReleaseHistoryLength: number;
  emergencyReleaseFeedback: string | null;
  onStepEmergencyReleaseWheel: (
    wheelIndex: 0 | 1 | 2 | 3,
    direction: -1 | 1,
  ) => void;
  onUndoEmergencyReleaseMove: () => void;
  onResetEmergencyReleasePuzzle: () => void;
  onSubmitEmergencyReleasePuzzle: () => void;
  onOpenEmergencyReleaseInstructions: () => void;
  christmasClockFeedback: string | null;
  onActivateChristmasClockSocket: (socketId: MemorySocketId) => void;
  onOpenRhythmMechanism: () => void;
  rhythmFeedback: string | null;
  selectedRhythmGeneratorId: RhythmGeneratorId;
  canMoveRhythmLeft: boolean;
  canMoveRhythmRight: boolean;
  onSelectRhythmGenerator: (generatorId: RhythmGeneratorId) => void;
  onMoveRhythmGenerator: (direction: -1 | 1) => void;
  onResetRhythmMechanism: () => void;
  onSubmitRhythmMechanism: () => void;
  fifthSocketFeedback: string | null;
  socketVLabel: string;
  socketVCaption: string;
  onSetFifthSocketLeverPosition: (position: FifthSocketLeverPosition) => void;
  onSubmitFifthSocketLever: () => void;
  onOpenClockTowerNoteFromFifthSocket: (noteId: ClockTowerNoteId) => void;
  onStartChristmasClockTime: () => void;
  onCompleteChapterTransition: () => void;
  onAdvanceStorySequence: () => void;
  onReplayStorySequence: (sequenceId: StorySequenceId) => void;
  onTakeSecondLetterFromCabinet: () => void;
  onTakeBrassStencilFromCabinet: () => void;
  onRotateFloorPlanStencil: (direction: -1 | 1) => void;
  onRemoveFloorPlanStencil: () => void;
  onPlaceFloorPlanStencil: () => void;
  onRevealTavernSymbolLock: () => void;
  onStepTavernSymbolLock: (index: number, direction: -1 | 1) => void;
  onConfirmTavernSymbolLock: () => boolean;
  onSwapContactPlate: (indexA: number, indexB: number) => void;
  onRotateContactPlate: (index: number, direction: -1 | 1) => void;
  onSubmitContactPlatePuzzle: () => void;
  /** DEV: open solved contact-plate overlay without mutating progress. */
  onOpenContactPlatePuzzleForDevReplay: () => void;
  onReadWinterheimMessage: () => void;
  onContinueWinterheimMessage: () => void;
  onOpenHelp: () => void;
  onRevealNextHint: () => void;
  onResetProgress: () => void;
  onEvaluateTheoryConfrontation: (
    suspectId: InvestigationSuspectId,
  ) => ConfrontationEvaluation;
  onEnableInvestigationConfrontation: (
    suspectId: InvestigationSuspectId,
  ) => void;
  onSubmitSuspectConfrontation: (
    suspectId: InvestigationSuspectId,
  ) => void;
};

export function GameScreen({
  scene,
  chapter,
  showClock,
  clockTime,
  mapUnlocked,
  journalUnlocked,
  progressFlags,
  discussedDialogueTopics,
  investigationEvidence,
  discoveredInvestigationDocuments,
  discoveredClockTowerNotes,
  inspectionText,
  inspectionAction,
  inspectionSecondaryAction = null,
  inventory,
  selectedItemId,
  installedMemories,
  rhythmStarts,
  fifthSocketLever,
  activeOverlay,
  chestWheels,
  chestFeedback,
  chestSolved,
  crankTaken,
  doorUnlocked,
  doorDigits,
  doorFeedback,
  combinationFeedback,
  orderFeedback,
  pickupFeedback,
  pickupAssignments,
  pickupScratchpad,
  pickupPuzzleClues,
  routePuzzleClues,
  deductionSuspectId,
  deductionEvidenceIds,
  deductionFeedback,
  routeDraft,
  routeFeedback,
  stencilOrientation,
  tavernSymbolLockWheels,
  contactPlateBoard,
  contactPlateFeedback,
  clockOffsets,
  clockOffsetFeedback,
  clockOffsetDocumentsExpanded,
  clockOffsetScrollTop,
  maintenanceBoxFeedback,
  maintenanceBoxScrollTop,
  timelineDraft,
  timelineFeedback,
  timelineDocumentsExpanded,
  timelineScrollTop,
  technicalReconstructionDraft,
  technicalFeedback,
  technicalDocumentsExpanded,
  technicalScrollTop,
  suspectTheories,
  discoveredRawTimeRecords,
  activeHintGroup,
  revealedHintCount,
  dialogueShowFirstExchange,
  activeDialogueTopicId,
  storySequenceLineIndex,
  onHotspotActivate,
  onToggleInventoryItem,
  onOpenInventory,
  onUseInventoryItem,
  onCombineInventoryItems,
  onClearCombinationFeedback,
  onGrantDevSampleItems,
  onInspectionAction,
  onCloseOverlay,
  onStepChestWheel,
  onTryOpenChest,
  onReadRouteNote,
  onDoorDigit,
  onDoorBackspace,
  onTryOpenDoor,
  onLeaveCabin,
  onCompleteVillageIntro,
  onOpenMap,
  onOpenJournal,
  onTravelToMapLocation,
  onContinueNpcIntro,
  onSelectDialogueTopic,
  onSelectDeductionSuspect,
  onToggleDeductionEvidence,
  onClearDeductionEvidence,
  onSubmitDeduction,
  onSelectRouteNode,
  onUndoRouteNode,
  onResetRouteDraft,
  onSubmitRouteReconstruction,
  onSubmitGearOrder,
  onAssignPickupPerson,
  onCyclePickupScratch,
  onAcceptPickupScratch,
  onSubmitPickupList,
  onOpenDocumentFromLetterTray,
  onOpenClockTowerNoteFromDesk,
  onOpenInvestigationDocumentFromFolder,
  onOpenInvestigation,
  onCloseInvestigationToJournal,
  onDiscoverInvestigationDocument,
  onPrepareInvestigationClockView,
  onPrepareInvestigationTimelineView,
  onPrepareInvestigationTechnicalView,
  onOpenInvestigationDocumentFromClockOffset,
  onOpenInvestigationDocumentFromTimeline,
  onOpenInvestigationDocumentFromTechnical,
  onStepClockOffset,
  onResetClockOffsets,
  onSubmitClockOffsetPuzzle,
  onClockOffsetDocumentsExpandedChange,
  onClockOffsetScrollTopChange,
  onSelectTimelineTime,
  onResetTimelineDraft,
  onSubmitTimelinePuzzle,
  onTimelineDocumentsExpandedChange,
  onTimelineScrollTopChange,
  onSelectTechnicalReconstructionField,
  onToggleTechnicalReconstructionEvidence,
  onResetTechnicalReconstructionDraft,
  onSubmitTechnicalReconstructionPuzzle,
  onTechnicalDocumentsExpandedChange,
  onTechnicalScrollTopChange,
  onAssignSuspectTheoryEvidence,
  onClearSuspectTheoryEvidence,
  onActivateMaintenanceBoxCover,
  onInspectMaintenanceEventStrip,
  onInspectMaintenanceIndicator,
  onInspectMaintenanceKeySocket,
  onTakeMetalFragmentFromMaintenanceBox,
  onTakeLeftHeartHalfFromMaintenanceBox,
  onActivateEmergencyReleaseMechanism,
  onMaintenanceBoxScrollTopChange,
  emergencyReleaseWheels,
  emergencyReleaseHistoryLength,
  emergencyReleaseFeedback,
  onStepEmergencyReleaseWheel,
  onUndoEmergencyReleaseMove,
  onResetEmergencyReleasePuzzle,
  onSubmitEmergencyReleasePuzzle,
  onOpenEmergencyReleaseInstructions,
  christmasClockFeedback,
  onActivateChristmasClockSocket,
  onOpenRhythmMechanism,
  rhythmFeedback,
  selectedRhythmGeneratorId,
  canMoveRhythmLeft,
  canMoveRhythmRight,
  onSelectRhythmGenerator,
  onMoveRhythmGenerator,
  onResetRhythmMechanism,
  onSubmitRhythmMechanism,
  fifthSocketFeedback,
  socketVLabel,
  socketVCaption,
  onSetFifthSocketLeverPosition,
  onSubmitFifthSocketLever,
  onOpenClockTowerNoteFromFifthSocket,
  onStartChristmasClockTime,
  onCompleteChapterTransition,
  onAdvanceStorySequence,
  onReplayStorySequence,
  onTakeSecondLetterFromCabinet,
  onTakeBrassStencilFromCabinet,
  onRotateFloorPlanStencil,
  onRemoveFloorPlanStencil,
  onPlaceFloorPlanStencil,
  onRevealTavernSymbolLock,
  onStepTavernSymbolLock,
  onConfirmTavernSymbolLock,
  onSwapContactPlate,
  onRotateContactPlate,
  onSubmitContactPlatePuzzle,
  onOpenContactPlatePuzzleForDevReplay,
  onReadWinterheimMessage,
  onContinueWinterheimMessage,
  onOpenHelp,
  onRevealNextHint,
  onResetProgress,
  onEvaluateTheoryConfrontation,
  onEnableInvestigationConfrontation,
  onSubmitSuspectConfrontation,
}: GameScreenProps) {
  const [devPanelOpen, setDevPanelOpen] = useState(false);
  const [gearOrderDraft, setGearOrderDraft] = useState<GearOrderDraft>({
    orderId: null,
    shaftTurns: '',
    sample: '',
  });
  const [debugHotspots, setDebugHotspots] = useState(false);
  /** DEV presentation replay counter for contact-plate success FX. */
  const [contactPlateCelebrationReplayKey, setContactPlateCelebrationReplayKey] =
    useState(0);
  /** GP3.10a: fall back to DialoguePanel if the panorama fails to load. */
  const [winterheimRevelationImageFailed, setWinterheimRevelationImageFailed] =
    useState(false);

  useEffect(() => {
    if (
      !WINTERHEIM_REVELATION_PRESENTATION_EXPERIMENT ||
      activeOverlay?.type !== 'document' ||
      activeOverlay.documentId !== 'winterheim-draft-message'
    ) {
      return;
    }

    let cancelled = false;
    preloadWinterheimRevelationImage().then((ok) => {
      if (!cancelled && !ok) {
        setWinterheimRevelationImageFailed(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeOverlay]);

  useEffect(() => {
    if (
      activeOverlay?.type === 'story-sequence' &&
      activeOverlay.sequenceId === 'winterheim-revelation'
    ) {
      return;
    }
    setWinterheimRevelationImageFailed(false);
  }, [activeOverlay]);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (
        event.ctrlKey &&
        event.shiftKey &&
        !event.altKey &&
        !event.metaKey &&
        (event.key === 'D' || event.key === 'd')
      ) {
        event.preventDefault();
        setDevPanelOpen((current) => !current);
        return;
      }

      if (event.key !== 'h' && event.key !== 'H') {
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      setDebugHotspots((current) => !current);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const overlayOpen = activeOverlay !== null;
  const conversationActive =
    activeOverlay?.type === 'dialogue' ||
    activeOverlay?.type === 'story-sequence';
  const investigationActive = activeOverlay?.type === 'investigation';
  const hideExploreChrome = conversationActive || investigationActive;
  const recognizedInventoryItemIds = [
    ...(progressFlags.discoveredFriendshipEngraving
      ? (['friendship-memory'] as const)
      : []),
    ...(progressFlags.discoveredExperienceEngraving
      ? (['experience-memory'] as const)
      : []),
  ];
  const mapLocations = getVisibleMapLocations(progressFlags);
  const journalContent = getJournalContent(
    chapter,
    progressFlags,
    investigationEvidence,
    discoveredInvestigationDocuments,
    discoveredClockTowerNotes,
  );
  const activeStorySequence =
    activeOverlay?.type === 'story-sequence'
      ? (activeOverlay.runtimeSequence ??
        getStorySequence(activeOverlay.sequenceId))
      : null;
  const scriptedLine =
    activeStorySequence != null
      ? (activeStorySequence.lines[storySequenceLineIndex] ??
        activeStorySequence.lines[0])
      : null;
  const storyPortraitNpcId = activeStorySequence
    ? getStoryLinePortraitNpcId(scriptedLine, activeStorySequence.npcId)
    : undefined;
  const activeDialogue =
    activeOverlay?.type === 'dialogue'
      ? DIALOGUES[activeOverlay.npcId]
      : activeStorySequence?.npcId
        ? DIALOGUES[activeStorySequence.npcId]
        : undefined;
  const playerOnlyStorySequence =
    activeStorySequence != null && !activeStorySequence.npcId;
  const useWinterheimRevelationPresentation =
    WINTERHEIM_REVELATION_PRESENTATION_EXPERIMENT &&
    activeStorySequence?.id === 'winterheim-revelation' &&
    scriptedLine != null &&
    !winterheimRevelationImageFailed;
  const dialogueCharacter = (() => {
    if (!conversationActive || playerOnlyStorySequence) {
      return null;
    }

    if (activeStorySequence && storyPortraitNpcId) {
      return CHARACTERS[storyPortraitNpcId] ?? null;
    }

    if (activeDialogue) {
      return CHARACTERS[activeDialogue.npcId] ?? null;
    }

    return null;
  })();
  const playerReflectionDialogue: (typeof DIALOGUES)[keyof typeof DIALOGUES] = {
    npcId: 'player-reflection',
    displayName: 'Du',
    greeting: '',
    firstExchange: {
      player: '',
      npc: '',
    },
    topics: [],
  };
  const explorationPlacements = conversationActive
    ? []
    : getVisibleCharacterPlacements(scene.id, progressFlags);
  const storyId = activeStorySequence?.id;
  const clockTowerCutscene =
    scene.id === 'clock-tower' &&
    (storyId === 'clock-tower-reunion' ||
      storyId === 'midnight-restoration' ||
      storyId === 'clock-tower-farewell' ||
      storyId === 'winterheim-departure')
      ? storyId
      : undefined;

  return (
    <div
      className={[
        'game-screen',
        conversationActive ? 'game-screen--conversation' : '',
        investigationActive ? 'game-screen--investigation' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {!investigationActive ? (
        <GameHeader
          sceneName={scene.name}
          showClock={showClock}
          clockTime={clockTime}
        />
      ) : null}
      <main className={inspectionAction?.id === 'read-letter' ? 'game-main game-main--letter-preview' : 'game-main'}>
        {!investigationActive ? (
          <SceneView
            scene={scene}
            dialogueCharacter={dialogueCharacter}
            explorationPlacements={explorationPlacements}
            progressFlags={progressFlags}
            villageActivated={progressFlags.villageActivated}
            debugHotspots={import.meta.env.DEV ? debugHotspots : false}
            interactionDisabled={overlayOpen || devPanelOpen}
            clockTowerCutscene={clockTowerCutscene}
            clockTowerGlobeFocused={
              clockTowerCutscene === 'winterheim-departure' &&
              storySequenceLineIndex + 1 === activeStorySequence?.lines.length
            }
            clockTowerShowVillage={
              clockTowerCutscene === 'midnight-restoration' &&
              (storySequenceLineIndex === 2 || storySequenceLineIndex === 3)
            }
            onHotspotActivate={onHotspotActivate}
          />
        ) : null}
        <div
          className="explore-chrome"
          aria-hidden={hideExploreChrome}
          inert={hideExploreChrome ? true : undefined}
        >
          <InspectionPanel
            text={inspectionText}
            action={overlayOpen ? null : inspectionAction}
            secondaryAction={overlayOpen ? null : inspectionSecondaryAction}
            onAction={onInspectionAction}
          />
          <div className="inventory-row">
            <InventoryBar
              itemIds={inventory}
              selectedItemId={selectedItemId}
              recognizedItemIds={recognizedInventoryItemIds}
              onToggleItem={onToggleInventoryItem}
            />
          </div>
        </div>
      </main>
      <div
        className="bottom-nav-slot"
        aria-hidden={hideExploreChrome}
        inert={hideExploreChrome ? true : undefined}
      >
        <BottomNav
          mapUnlocked={mapUnlocked}
          journalUnlocked={journalUnlocked}
          inventoryUnlocked
          onOpenHelp={onOpenHelp}
          onOpenMap={onOpenMap}
          onOpenJournal={onOpenJournal}
          onOpenInventory={onOpenInventory}
          helpActive={activeOverlay?.type === 'hints'}
          mapActive={activeOverlay?.type === 'map'}
          journalActive={
            activeOverlay?.type === 'journal' || investigationActive
          }
          inventoryActive={activeOverlay?.type === 'inventory'}
        />
      </div>

      {useWinterheimRevelationPresentation && scriptedLine ? (
        <WinterheimRevelationPresentation
          line={scriptedLine}
          lineIndex={storySequenceLineIndex}
          onAdvance={onAdvanceStorySequence}
          onImageError={() => setWinterheimRevelationImageFailed(true)}
        />
      ) : conversationActive &&
        (activeDialogue || playerOnlyStorySequence) ? (
        <DialoguePanel
          dialogue={activeDialogue ?? playerReflectionDialogue}
          progressFlags={progressFlags}
          showFirstExchange={
            activeStorySequence ? false : dialogueShowFirstExchange
          }
          discussedTopicIds={discussedDialogueTopics}
          activeTopicId={activeDialogueTopicId}
          onContinuePastIntro={onContinueNpcIntro}
          onSelectTopic={onSelectDialogueTopic}
          onClose={onCloseOverlay}
          scriptedLine={scriptedLine}
          confrontation={
            activeStorySequence?.id.startsWith('confrontation-')
              ? {
                  confession: activeStorySequence.id.startsWith('confrontation-confession'),
                  position: storySequenceLineIndex + 1,
                  total: activeStorySequence.lines.length,
                }
              : undefined
          }
          onAdvanceScripted={onAdvanceStorySequence}
        />
      ) : null}

      {activeOverlay?.type === 'document' ? (
        <DocumentOverlay
          document={DOCUMENTS[activeOverlay.documentId as DocumentId]}
          onClose={onCloseOverlay}
          continueLabel={
            activeOverlay.documentId === 'winterheim-draft-message'
              ? 'Weiter'
              : null
          }
          onContinue={
            activeOverlay.documentId === 'winterheim-draft-message'
              ? onContinueWinterheimMessage
              : null
          }
        />
      ) : null}

      {activeOverlay?.type === 'investigation-folder' ? (
        <InvestigationFolderOverlay
          folderId={activeOverlay.folderId as InvestigationFolderId}
          discoveredDocumentIds={discoveredInvestigationDocuments}
          onClose={onCloseOverlay}
          onOpenDocument={onOpenInvestigationDocumentFromFolder}
        />
      ) : null}

      {activeOverlay?.type === 'chest-lock' ? (
        <ChestLockOverlay
          solved={chestSolved}
          crankTaken={crankTaken}
          wheels={chestWheels}
          feedback={chestFeedback}
          onClose={onCloseOverlay}
          onStepWheel={onStepChestWheel}
          onTryOpen={onTryOpenChest}
          onReadRouteNote={onReadRouteNote}
        />
      ) : null}

      {activeOverlay?.type === 'village-detail' ? (
        <VillageDetailOverlay onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'door-lock' ? (
        <DoorLockOverlay
          unlocked={doorUnlocked}
          digits={doorDigits}
          feedback={doorFeedback}
          onClose={onCloseOverlay}
          onDigit={onDoorDigit}
          onBackspace={onDoorBackspace}
          onTryOpen={onTryOpenDoor}
          onLeaveCabin={onLeaveCabin}
        />
      ) : null}

      {activeOverlay?.type === 'hints' ? (
        <HintOverlay
          group={activeHintGroup}
          revealedCount={revealedHintCount}
          onRevealNext={onRevealNextHint}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'map' ? (
        <MapOverlay
          locations={mapLocations}
          currentSceneId={scene.id}
          isLocationAccessible={(location) => location.isAccessible(progressFlags)}
          onClose={onCloseOverlay}
          onTravel={onTravelToMapLocation}
        />
      ) : null}

      {activeOverlay?.type === 'journal' ? (
        <JournalOverlay
          content={journalContent}
          onClose={onCloseOverlay}
          onOpenInvestigation={
            journalContent.investigationCase ? onOpenInvestigation : undefined
          }
        />
      ) : null}

      {activeOverlay?.type === 'investigation' &&
      journalContent.investigationCase ? (
        <InvestigationWorkspace
          investigationCase={journalContent.investigationCase}
          investigationEvidence={investigationEvidence}
          discoveredInvestigationDocuments={discoveredInvestigationDocuments}
          discoveredRawTimeRecords={discoveredRawTimeRecords}
          suspectTheories={suspectTheories}
          clockOffsets={clockOffsets}
          clockOffsetSolved={progressFlags.clockOffsetPuzzleSolved}
          clockOffsetFeedback={clockOffsetFeedback}
          timelineDraft={timelineDraft}
          timelineSolved={progressFlags.timelinePuzzleSolved}
          timelineFeedback={timelineFeedback}
          technicalDraft={technicalReconstructionDraft}
          technicalSolved={progressFlags.technicalReconstructionSolved}
          technicalFeedback={technicalFeedback}
          onClose={onCloseInvestigationToJournal}
          onDiscoverDocument={onDiscoverInvestigationDocument}
          onEnterClockView={onPrepareInvestigationClockView}
          onEnterTimelineView={onPrepareInvestigationTimelineView}
          onEnterTechnicalView={onPrepareInvestigationTechnicalView}
          onStepClockOffset={onStepClockOffset}
          onResetClockOffsets={onResetClockOffsets}
          onSubmitClockOffsetPuzzle={onSubmitClockOffsetPuzzle}
          onSelectTimelineTime={onSelectTimelineTime}
          onResetTimelineDraft={onResetTimelineDraft}
          onSubmitTimelinePuzzle={onSubmitTimelinePuzzle}
          onSelectTechnicalField={onSelectTechnicalReconstructionField}
          onToggleTechnicalEvidence={onToggleTechnicalReconstructionEvidence}
          onResetTechnicalDraft={onResetTechnicalReconstructionDraft}
          onSubmitTechnicalPuzzle={onSubmitTechnicalReconstructionPuzzle}
          onAssignSuspectTheoryEvidence={onAssignSuspectTheoryEvidence}
          onClearSuspectTheoryEvidence={onClearSuspectTheoryEvidence}
          focusSuspectId={activeOverlay.focusSuspectId}
          confrontationActive={activeOverlay.confrontationActive === true}
          confessionCompleted={progressFlags.confessionCompleted}
          currentSceneId={scene.id}
          onEnableConfrontation={onEnableInvestigationConfrontation}
          onSubmitConfrontation={onSubmitSuspectConfrontation}
        />
      ) : null}

      {activeOverlay?.type === 'inventory' ? (
        <InventoryOverlay
          itemIds={inventory}
          selectedItemId={selectedItemId}
          combinationFeedback={combinationFeedback}
          recognizedItemIds={recognizedInventoryItemIds}
          onClose={onCloseOverlay}
          onUseItem={onUseInventoryItem}
          onCombineItems={onCombineInventoryItems}
          onClearCombinationFeedback={onClearCombinationFeedback}
        />
      ) : null}

      {activeOverlay?.type === 'blueprint' ? (
        <BlueprintOverlay onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'order-archive' ? (
        <OrderArchiveOverlay
          solved={progressFlags.gearOrderSolved}
          feedback={orderFeedback}
          draft={gearOrderDraft}
          onDraftChange={setGearOrderDraft}
          onClose={onCloseOverlay}
          onSubmitOrder={onSubmitGearOrder}
        />
      ) : null}

      {activeOverlay?.type === 'pickup-ledger' ? (
        <PickupLedgerOverlay
          solved={progressFlags.pickupListSolved}
          assignments={pickupAssignments}
          scratchpad={pickupScratchpad}
          feedback={pickupFeedback}
          clues={pickupPuzzleClues}
          onClose={onCloseOverlay}
          onAssign={onAssignPickupPerson}
          onCycleScratch={onCyclePickupScratch}
          onAcceptScratch={onAcceptPickupScratch}
          onSubmit={onSubmitPickupList}
        />
      ) : null}

      {activeOverlay?.type === 'letter-tray' ? (
        <LetterTrayOverlay
          onClose={onCloseOverlay}
          onOpenDocument={onOpenDocumentFromLetterTray}
        />
      ) : null}

      {activeOverlay?.type === 'clock-tower-notes' ? (
        <ClockTowerNotesOverlay
          discoveredNoteIds={discoveredClockTowerNotes}
          onClose={onCloseOverlay}
          onOpenNote={onOpenClockTowerNoteFromDesk}
        />
      ) : null}

      {activeOverlay?.type === 'footprint-detail' ? (
        <EvidenceDetailOverlay kind="footprint" onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'shoe-sole-detail' ? (
        <EvidenceDetailOverlay kind="shoe-sole" onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'paw-trail-detail' ? (
        <EvidenceDetailOverlay
          kind="paw-trail"
          packageStoryKnown={progressFlags.learnedMissingPackageStory}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'paw-reference-detail' ? (
        <EvidenceDetailOverlay kind="paw-reference" onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'deduction' ? (
        <DeductionOverlay
          caseId={activeOverlay.caseId as DeductionCaseId}
          progressFlags={progressFlags}
          suspectId={deductionSuspectId}
          evidenceIds={deductionEvidenceIds}
          feedback={deductionFeedback}
          solved={progressFlags.packageDeductionSolved}
          onClose={onCloseOverlay}
          onSelectSuspect={onSelectDeductionSuspect}
          onToggleEvidence={onToggleDeductionEvidence}
          onClearEvidence={onClearDeductionEvidence}
          onSubmit={onSubmitDeduction}
        />
      ) : null}

      {activeOverlay?.type === 'route-reconstruction' ? (
        <RouteMapOverlay
          route={routeDraft}
          feedback={routeFeedback}
          clues={routePuzzleClues}
          solved={progressFlags.routeReconstructionSolved}
          onClose={onCloseOverlay}
          onSelectNode={onSelectRouteNode}
          onUndo={onUndoRouteNode}
          onReset={onResetRouteDraft}
          onSubmit={onSubmitRouteReconstruction}
        />
      ) : null}

      {activeOverlay?.type === 'village-intro' ? (
        <VillageIntroOverlay onLookAround={onCompleteVillageIntro} />
      ) : null}

      {activeOverlay?.type === 'photo-frame-detail' ? (
        <PhotoFrameDetailOverlay
          engravingDiscovered={progressFlags.discoveredPhotoEngraving}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'friendship-memory-detail' ? (
        <PhotoFrameDetailOverlay
          variant="friendship-memory"
          engravingDiscovered={progressFlags.discoveredFriendshipEngraving}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'experience-memory-detail' ? (
        <PhotoFrameDetailOverlay
          variant="experience-memory"
          engravingDiscovered={progressFlags.discoveredExperienceEngraving}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'love-memory-detail' ? (
        <PhotoFrameDetailOverlay
          variant="love-memory"
          engravingDiscovered={progressFlags.discoveredLoveEngraving}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'filing-cabinet-detail' ? (
        <FilingCabinetDetailOverlay
          secondLetterTaken={progressFlags.secondLetterHalfTaken}
          brassStencilTaken={progressFlags.brassStencilTaken}
          onTakeSecondLetter={onTakeSecondLetterFromCabinet}
          onTakeBrassStencil={onTakeBrassStencilFromCabinet}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'assembled-letter-detail' ? (
        <AssembledLetterDetailOverlay
          decoded={progressFlags.secretLetterDecoded}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'tavern-delivery-list-detail' ? (
        <TavernDeliveryListDetailOverlay onClose={onCloseOverlay} />
      ) : null}

      {activeOverlay?.type === 'tavern-floor-plan-detail' ? (
        <TavernFloorPlanDetailOverlay
          stencilApplied={activeOverlay.stencilApplied}
          stencilOrientation={stencilOrientation}
          canApplyStencil={
            progressFlags.stencilFloorPlanDiscovered &&
            inventory.includes('brass-stencil')
          }
          onRotateLeft={() => onRotateFloorPlanStencil(-1)}
          onRotateRight={() => onRotateFloorPlanStencil(1)}
          onApplyStencil={onPlaceFloorPlanStencil}
          onRemoveStencil={onRemoveFloorPlanStencil}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'bookshelf-side-detail' ? (
        <BookshelfSideDetailOverlay
          mechanismDiscovered={progressFlags.tavernSymbolLockDiscovered}
          lockSolved={progressFlags.tavernSymbolLockSolved}
          wheels={tavernSymbolLockWheels}
          onRevealMechanism={onRevealTavernSymbolLock}
          onStepWheel={onStepTavernSymbolLock}
          onConfirmLock={onConfirmTavernSymbolLock}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'contact-plate-puzzle' ? (
        <ContactPlatePuzzleOverlay
          board={contactPlateBoard}
          solved={progressFlags.contactPlatePuzzleSolved}
          feedback={contactPlateFeedback}
          onClose={onCloseOverlay}
          onSwap={onSwapContactPlate}
          onRotate={onRotateContactPlate}
          onSubmit={onSubmitContactPlatePuzzle}
          celebrationReplayKey={contactPlateCelebrationReplayKey}
          onReadMessage={
            progressFlags.contactPlatePuzzleSolved
              ? onReadWinterheimMessage
              : null
          }
        />
      ) : null}

      {activeOverlay?.type === 'clock-offset-reconstruction' ? (
        <ClockOffsetOverlay
          offsets={clockOffsets}
          solved={progressFlags.clockOffsetPuzzleSolved}
          feedback={clockOffsetFeedback}
          discoveredDocumentIds={discoveredInvestigationDocuments}
          documentsExpanded={clockOffsetDocumentsExpanded}
          scrollTop={clockOffsetScrollTop}
          onClose={onCloseOverlay}
          onStepOffset={onStepClockOffset}
          onResetOffsets={onResetClockOffsets}
          onSubmit={onSubmitClockOffsetPuzzle}
          onOpenDocument={onOpenInvestigationDocumentFromClockOffset}
          onDocumentsExpandedChange={onClockOffsetDocumentsExpandedChange}
          onScrollTopChange={onClockOffsetScrollTopChange}
        />
      ) : null}

      {activeOverlay?.type === 'timeline-reconstruction' ? (
        <TimelineOverlay
          draft={timelineDraft}
          solved={progressFlags.timelinePuzzleSolved}
          feedback={timelineFeedback}
          discoveredEvents={getDiscoveredTimelineEvents(
            discoveredRawTimeRecords,
            investigationEvidence,
          )}
          allSourcesDiscovered={areAllTimelineSourcesDiscovered(
            discoveredRawTimeRecords,
            investigationEvidence,
          )}
          discoveredDocumentIds={discoveredInvestigationDocuments}
          witnessObservations={getInvestigationEvidenceDisplay(
            investigationEvidence,
          ).filter(
            (entry) =>
              entry.id === 'obs-tower-figure-0002' ||
              entry.id === 'obs-cafe-detective-departure',
          )}
          documentsExpanded={timelineDocumentsExpanded}
          scrollTop={timelineScrollTop}
          onClose={onCloseOverlay}
          onSelectTime={onSelectTimelineTime}
          onResetDraft={onResetTimelineDraft}
          onSubmit={onSubmitTimelinePuzzle}
          onOpenDocument={onOpenInvestigationDocumentFromTimeline}
          onDocumentsExpandedChange={onTimelineDocumentsExpandedChange}
          onScrollTopChange={onTimelineScrollTopChange}
        />
      ) : null}

      {activeOverlay?.type === 'technical-reconstruction' ? (
        <TechnicalReconstructionOverlay
          draft={technicalReconstructionDraft}
          solved={progressFlags.technicalReconstructionSolved}
          evidenceGranted={hasTechnicalReconstructionEvidence(
            investigationEvidence,
          )}
          feedback={technicalFeedback}
          observations={getDiscoveredTechnicalObservations(
            investigationEvidence,
          )}
          discoveredDocumentIds={discoveredInvestigationDocuments}
          documentsExpanded={technicalDocumentsExpanded}
          scrollTop={technicalScrollTop}
          onClose={onCloseOverlay}
          onSelectField={onSelectTechnicalReconstructionField}
          onToggleEvidence={onToggleTechnicalReconstructionEvidence}
          onResetDraft={onResetTechnicalReconstructionDraft}
          onSubmit={onSubmitTechnicalReconstructionPuzzle}
          onOpenDocument={onOpenInvestigationDocumentFromTechnical}
          onDocumentsExpandedChange={onTechnicalDocumentsExpandedChange}
          onScrollTopChange={onTechnicalScrollTopChange}
        />
      ) : null}

      {activeOverlay?.type === 'maintenance-box' ? (
        <MaintenanceBoxOverlay
          opened={progressFlags.maintenanceBoxOpened}
          selectedItemId={selectedItemId}
          feedback={maintenanceBoxFeedback}
          eventStripDiscovered={discoveredInvestigationDocuments.includes(
            'mechanical-event-strip',
          )}
          discoveredIndicatorIds={getDiscoveredMaintenanceIndicatorIds(
            investigationEvidence,
          )}
          fragmentPresent={
            progressFlags.investigationStarted &&
            !progressFlags.metalFragmentTaken
          }
          leftHeartHalfPresent={
            progressFlags.investigationStarted &&
            !progressFlags.leftHeartHalfTaken
          }
          emergencyReleaseAvailable={
            progressFlags.emergencyReleaseCrankTaken ||
            progressFlags.emergencyReleaseActivated ||
            progressFlags.emergencyReleaseSolved
          }
          emergencyReleaseActivated={progressFlags.emergencyReleaseActivated}
          emergencyReleaseSolved={progressFlags.emergencyReleaseSolved}
          scrollTop={maintenanceBoxScrollTop}
          onClose={onCloseOverlay}
          onCoverActivate={onActivateMaintenanceBoxCover}
          onInspectEventStrip={onInspectMaintenanceEventStrip}
          onInspectIndicator={onInspectMaintenanceIndicator}
          onInspectKeySocket={onInspectMaintenanceKeySocket}
          onTakeMetalFragment={onTakeMetalFragmentFromMaintenanceBox}
          onTakeLeftHeartHalf={onTakeLeftHeartHalfFromMaintenanceBox}
          onActivateEmergencyRelease={onActivateEmergencyReleaseMechanism}
          onScrollTopChange={onMaintenanceBoxScrollTopChange}
        />
      ) : null}

      {activeOverlay?.type === 'emergency-release' ? (
        <EmergencyReleaseOverlay
          wheels={emergencyReleaseWheels}
          solved={progressFlags.emergencyReleaseSolved}
          canUndo={
            !progressFlags.emergencyReleaseSolved &&
            emergencyReleaseHistoryLength > 0
          }
          feedback={emergencyReleaseFeedback}
          onClose={onCloseOverlay}
          onStepWheel={onStepEmergencyReleaseWheel}
          onUndo={onUndoEmergencyReleaseMove}
          onReset={onResetEmergencyReleasePuzzle}
          onSubmit={onSubmitEmergencyReleasePuzzle}
          onOpenInstructions={onOpenEmergencyReleaseInstructions}
        />
      ) : null}

      {activeOverlay?.type === 'christmas-clock' ? (
        <ChristmasClockOverlay
          installedMemories={installedMemories}
          inventory={inventory}
          selectedItemId={selectedItemId}
          feedback={christmasClockFeedback}
          rhythmMechanismAvailable={
            progressFlags.memorySocketDialogueCompleted
          }
          startTimeAvailable={
            progressFlags.fifthSocketRevelationCompleted &&
            !progressFlags.midnightReached
          }
          clockTime={clockTime}
          socketVLabel={socketVLabel}
          socketVCaption={socketVCaption}
          onClose={onCloseOverlay}
          onToggleInventoryItem={onToggleInventoryItem}
          onSocketActivate={onActivateChristmasClockSocket}
          onInspectRhythmMechanism={onOpenRhythmMechanism}
          onStartTime={onStartChristmasClockTime}
        />
      ) : null}

      {activeOverlay?.type === 'rhythm-mechanism' ? (
        <RhythmMechanismOverlay
          starts={rhythmStarts}
          solved={progressFlags.rhythmPuzzleSolved}
          selectedGeneratorId={selectedRhythmGeneratorId}
          feedback={rhythmFeedback}
          canMoveLeft={canMoveRhythmLeft}
          canMoveRight={canMoveRhythmRight}
          onClose={onCloseOverlay}
          onSelectGenerator={onSelectRhythmGenerator}
          onMove={onMoveRhythmGenerator}
          onReset={onResetRhythmMechanism}
          onSubmit={onSubmitRhythmMechanism}
        />
      ) : null}

      {activeOverlay?.type === 'fifth-socket' ? (
        <FifthSocketOverlay
          leverPosition={fifthSocketLever}
          confirmed={progressFlags.fifthSocketFreilaufConfirmed}
          feedback={fifthSocketFeedback}
          discoveredNoteIds={discoveredClockTowerNotes}
          onClose={onCloseOverlay}
          onSetLever={onSetFifthSocketLeverPosition}
          onSubmit={onSubmitFifthSocketLever}
          onOpenNote={onOpenClockTowerNoteFromFifthSocket}
        />
      ) : null}

      {activeOverlay?.type === 'fracture-comparison' ? (
        <FractureComparisonOverlay
          variant={activeOverlay.variant}
          onClose={onCloseOverlay}
        />
      ) : null}

      {activeOverlay?.type === 'chapter-transition' && activeOverlay.playTowerOpening ? (
        <TowerOpening onContinue={onCompleteChapterTransition} />
      ) : activeOverlay?.type === 'chapter-transition' ? (
        <ChapterTransitionOverlay
          content={
            activeOverlay.variant === 'chapter4'
              ? CHAPTER_4_TO_5_CONTENT
              : activeOverlay.variant === 'chapter3'
                ? CHAPTER_3_TO_4_CONTENT
                : activeOverlay.variant === 'chapter2'
                  ? CHAPTER_2_TO_3_CONTENT
                  : CHAPTER_1_TO_2_CONTENT
          }
          onContinue={onCompleteChapterTransition}
        />
      ) : null}

      <DevPanel
        open={devPanelOpen}
        debugHotspots={debugHotspots}
        onClose={() => setDevPanelOpen(false)}
        onToggleHotspots={() => setDebugHotspots((current) => !current)}
        onGrantSampleItems={onGrantDevSampleItems}
        onResetProgress={onResetProgress}
        onReplayStorySequence={onReplayStorySequence}
        onEvaluateTheoryConfrontation={onEvaluateTheoryConfrontation}
        contactPlatePuzzleSolved={progressFlags.contactPlatePuzzleSolved}
        onReplayContactPlateSuccess={() => {
          onOpenContactPlatePuzzleForDevReplay();
          setContactPlateCelebrationReplayKey((current) => current + 1);
        }}
      />
    </div>
  );
}
