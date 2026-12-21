import type {
  DeductionCaseId,
  DeductionDraft,
} from '../data/deduction';
import type { DialogueTopicId } from '../data/dialogues';
import type { DocumentId } from '../data/documents';
import type {
  InvestigationDocumentId,
  InvestigationFolderId,
  RawTimeRecordId,
} from '../data/investigationDocuments';
import type { DiscoveredInvestigationEvidence } from '../data/investigationEvidence';
import type { ItemId } from '../data/items';
import type {
  PickupPersonId,
  ScratchMark,
} from '../data/pickupLedger';
import type { RouteNodeId } from '../data/routeReconstruction';
import type { StencilOrientation } from '../data/brassStencil';
import type { TavernSymbolLockWheels } from '../data/tavernSymbolLock';
import type { ContactPlatePuzzleState } from '../data/contactPlatePuzzle';
import type { ClockOffsetState } from '../data/clockOffsetPuzzle';
import type { TimelineDraft } from '../data/timelineReconstruction';
import type { TechnicalReconstructionDraft } from '../data/technicalReconstruction';
import type {
  InvestigationSuspectId,
  SuspectTheories,
} from '../data/suspectTheories';
import type {
  StorySequence,
  StorySequenceId,
} from '../data/storySequences';
import type { EmergencyReleaseWheels } from '../data/emergencyRelease';
import type { InstalledMemories } from '../data/christmasClock';
import type { ClockTowerNoteId } from '../data/clockTowerNotes';
import type { FifthSocketLeverPosition } from '../data/fifthSocket';
import type { RhythmStarts } from '../data/rhythmPuzzle';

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
  workshopUnlocked: boolean;
  papaIntroCompleted: boolean;
  screwdriverTaken: boolean;
  workshopMagnetTaken: boolean;
  readBlueprint: boolean;
  readNotebook: boolean;
  readCancellation: boolean;
  observedBrassNotMagnetic: boolean;
  observedSteelMagnetic: boolean;
  gearOrderSolved: boolean;
  learnedPackageAtPostOffice: boolean;
  postOfficeUnlocked: boolean;
  schwesterIntroCompleted: boolean;
  packageStringTaken: boolean;
  letterHalfTaken: boolean;
  readCookNote: boolean;
  readCafePickupNote: boolean;
  readLeftoverNote: boolean;
  readShippingRecord: boolean;
  learnedMamaBeforeBrother: boolean;
  learnedWirtTwoBeforeDetective: boolean;
  pickupListSolved: boolean;
  learnedW17CollectedByDetective: boolean;
  detectiveOfficeUnlocked: boolean;
  gymUnlocked: boolean;
  detectiveIntroCompleted: boolean;
  bruderIntroCompleted: boolean;
  wirtIntroCompleted: boolean;
  koechinIntroCompleted: boolean;
  besteFreundinIntroCompleted: boolean;
  magnifyingGlassTaken: boolean;
  pocketMirrorTaken: boolean;
  dogLeashTaken: boolean;
  /** Evidence A — torn W-17 wrapping. */
  discoveredPackageWrapping: boolean;
  /** Evidence B — bite marks via magnifying glass on wrapping. */
  discoveredBiteMarks: boolean;
  /** Evidence G — photographed human footprint. */
  discoveredHumanFootprint: boolean;
  /** Evidence I — black feather. */
  discoveredBlackFeather: boolean;
  /** Evidence J — detective's gang speculation (statement, not fact). */
  learnedGangTheory: boolean;
  /** Evidence E — Bruder's witness statement. */
  learnedBruderWitness: boolean;
  /** Evidence H — observed shoe sole profile. */
  observedShoeProfile: boolean;
  /** Detective explained the missing package after both prior puzzles. */
  learnedMissingPackageStory: boolean;
  /** Evidence C — paw prints leading away from the theft area. */
  discoveredTrailPawPrints: boolean;
  /** Saw bakery reference prints; D is only set after Mama attributes them. */
  observedBakeryPawPrints: boolean;
  /** Evidence D — bakery prints attributed to the known dog. */
  discoveredDogReferencePrints: boolean;
  /** Chapter 2 who-dunnit deduction completed. */
  packageDeductionSolved: boolean;
  /** Dog is the strongly supported suspect after a valid deduction. */
  dogIdentifiedAsSuspect: boolean;
  /** R1 — directed transition D→G from evidence board. */
  learnedPostToFountainDirection: boolean;
  /** R2 — bakery–Holzweg passage blocked (post notice and/or Mama). */
  learnedBlockedBakeryHolzweg: boolean;
  /** R3a — Bruder saw ribbon still in mouth at the gym. */
  learnedRibbonSeenAtGym: boolean;
  /** R3b — ribbon end found at the fountain (detective records). */
  learnedRibbonEndAtFountain: boolean;
  /** R4 — Holzweg packaging fragment noticed in records. */
  discoveredHolzwegFragment: boolean;
  /** R4 — fragment confirmed as W-17 via magnifying glass. */
  confirmedHolzwegFragment: boolean;
  /** Route reconstruction completed; destination is Holzlager. */
  routeReconstructionSolved: boolean;
  /** Persisted destination after successful route reconstruction. */
  discoveredHolzlagerDestination: boolean;
  /** Player has entered Holzlager at least once. */
  enteredWoodStorage: boolean;
  /** Dog moved away from the guarded stash. */
  dogDistracted: boolean;
  dogDistractedWithTreat: boolean;
  dogDistractedWithToy: boolean;
  dogDistractedWithLeash: boolean;
  dogTreatTaken: boolean;
  dogToyTaken: boolean;
  gearW17Taken: boolean;
  familyPhotoTaken: boolean;
  hideoutKeyTaken: boolean;
  /** Package recovered from the hideout; dog suspicion confirmed. */
  recoveredMissingPackage: boolean;
  /** Zahnrad W-17 delivered to Papa. */
  gearHandedToPapa: boolean;
  /** Clock standstill is not explained by the missing gear alone. */
  learnedClockNotJustMissingGear: boolean;
  /** Magnified engraving on the family photograph back. */
  discoveredPhotoEngraving: boolean;
  /** Papa recognized the photo as the first memory object (Familie). */
  familyMemoryRecognized: boolean;
  /** Final photograph conversation with Papa completed. */
  photoShownToPapa: boolean;
  /** Chapter 2 → 3 transition waiting for acknowledgement. */
  chapter2TransitionPending: boolean;
  /** Chapter 2 → 3 transition acknowledged. */
  chapter2TransitionSeen: boolean;
  /** Sister story dialogue about the mysterious photo completed. */
  photoShownToSchwester: boolean;
  /** Detective filing cabinet unlocked with the old hideout key. */
  filingCabinetUnlocked: boolean;
  /** Second letter fragment taken from the filing cabinet. */
  secondLetterHalfTaken: boolean;
  /** Brass stencil taken from the filing cabinet. */
  brassStencilTaken: boolean;
  /** Detective mentioned the confiscated message is in his cabinet. */
  learnedMessageInFilingCabinet: boolean;
  /** Both letter halves were combined into the assembled letter. */
  assembledLetterCreated: boolean;
  /** Player opened the assembled letter detail at least once. */
  assembledLetterInspected: boolean;
  /** Mirrored letter section decoded via the pocket mirror. */
  secretLetterDecoded: boolean;
  /** Brother mentioned regular tavern gatherings. */
  learnedBruderTavernSightings: boolean;
  /** Wirt: Papa remodeled something in the tavern for the secret meetings. */
  learnedPapaTavernRemodel: boolean;
  /** Cook: Mama kept a special bakery delivery note for the meetings. */
  learnedBakeryDeliveryNote: boolean;
  /** Glass slide retrieved from the tavern floor gap. */
  glassSlideTaken: boolean;
  /** Friendship keepsake received from the innkeeper. */
  friendshipMemoryTaken: boolean;
  /** Magnified engraving on the friendship keepsake (also recognizes II · Freundschaft). */
  discoveredFriendshipEngraving: boolean;
  /** Best friend saw the innkeeper operate a brass ornament on the tavern bookshelf. */
  learnedTavernBookshelfMechanism: boolean;
  /** Mama's bakery delivery list received for the tavern symbol clues. */
  tavernDeliveryListTaken: boolean;
  /** Papa's tavern floor plan received for the stencil puzzle. */
  tavernFloorPlanTaken: boolean;
  /** Player has applied the brass stencil to the tavern floor plan at least once. */
  stencilFloorPlanDiscovered: boolean;
  /** Player revealed the tavern bookshelf symbol lock by rotating the brass ornament. */
  tavernSymbolLockDiscovered: boolean;
  /** Player submitted the correct tavern symbol lock combination. */
  tavernSymbolLockSolved: boolean;
  /** Player has entered the hidden preparation room at least once. */
  preparationRoomEntered: boolean;
  /** Glass slide permanently installed in the preparation-room optical viewer. */
  opticalViewerSlideInserted: boolean;
  /** Contact-plate puzzle inside the optical viewer solved. */
  contactPlatePuzzleSolved: boolean;
  /** Adventure book taken from the preparation-room drawer cabinet. */
  experienceMemoryTaken: boolean;
  /** Experience-memory engraving discovered via magnifying glass. */
  discoveredExperienceEngraving: boolean;
  /** Winterheim revelation story sequence completed (first time). */
  winterheimRevelationCompleted: boolean;
  /** Chapter 3 completion overlay pending. */
  chapter3TransitionPending: boolean;
  /** Chapter 3 → 4 transition confirmed. */
  chapter3TransitionSeen: boolean;
  /** Chapter 4 investigation case unlocked after the sister intro dialogue. */
  investigationStarted: boolean;
  /** Clock-offset reconstruction (D3.1) solved. */
  clockOffsetPuzzleSolved: boolean;
  /** External maintenance box cover permanently opened with the screwdriver. */
  maintenanceBoxOpened: boolean;
  /** Timeline reconstruction (D3.2) solved. */
  timelinePuzzleSolved: boolean;
  /** Technical accident reconstruction (D4.2) combination solved. */
  technicalReconstructionSolved: boolean;
  /** Metal fragment taken from the external maintenance key socket. */
  metalFragmentTaken: boolean;
  /** Damaged maintenance key W-03 taken from the gym locker. */
  maintenanceKeyW03Taken: boolean;
  /** Magnifying glass revealed the fragment fracture detail. */
  discoveredMetalFragmentFracture: boolean;
  /** Chapter 4 confession sequence completed (D5.3). */
  confessionCompleted: boolean;
  /** Left wooden heart half taken from the maintenance box lower compartment (D6). */
  leftHeartHalfTaken: boolean;
  /** Right wooden heart half taken from the post-office lost-property box (D6). */
  rightHeartHalfTaken: boolean;
  /** Both heart halves combined into the assembled wooden heart. */
  woodenHeartAssembled: boolean;
  /** Memory IV engraving discovered via magnifying glass on the assembled heart. */
  discoveredLoveEngraving: boolean;
  /** Papa granted the emergency release crank after confession dialogue (D7.1). */
  emergencyReleaseCrankTaken: boolean;
  /** Emergency release mechanism activated at least once with the crank. */
  emergencyReleaseActivated: boolean;
  /** Coupled Stellräder puzzle solved; bell tower permanently unlocked. */
  emergencyReleaseSolved: boolean;
  /** Chapter 4 closing sequence pending at the bell tower (D7.2). */
  chapter4ClosingPending: boolean;
  /**
   * Closing sequence uses the return-to-tower first line because the door was
   * already unlocked before the remaining conditions were met.
   */
  chapter4ClosingReturnVariant: boolean;
  /** Chapter 4 transition overlay pending after the closing sequence. */
  chapter4TransitionPending: boolean;
  /** Chapter 4 → 5 transition confirmed. */
  chapter4TransitionSeen: boolean;
  /** Player has entered the clock tower interior at least once (E1.1). */
  clockTowerEntered: boolean;
  /** Clock tower reunion story sequence completed (E1.2). */
  clockTowerReunionCompleted: boolean;
  /** Four-memory socket completion dialogue finished (E2.2). */
  memorySocketDialogueCompleted: boolean;
  /** Rhythm mechanism puzzle solved (E3). */
  rhythmPuzzleSolved: boolean;
  /** Rhythm success dialogue finished (E3). */
  rhythmDialogueCompleted: boolean;
  /** Fifth-socket Freilauf confirmed (E4.2). */
  fifthSocketFreilaufConfirmed: boolean;
  /** Fifth-socket revelation dialogue finished (E4.2). */
  fifthSocketRevelationCompleted: boolean;
  /** Permanent midnight / 00:00 clock state (E5). */
  midnightReached: boolean;
  /** Midnight restoration story sequence completed (E5). */
  midnightSequenceCompleted: boolean;
  /** Shared clock-tower farewell sequence completed (E6). */
  farewellCompleted: boolean;
  /** Departure dialogue started via snow globe (E7); resume if incomplete. */
  departureStarted: boolean;
  /** Permanent game completion after final departure confirmation (E7). */
  gameCompleted: boolean;
};

/** Persistent progression only — no temporary UI fields. */
export type GameProgress = {
  version: number;
  sceneId: string;
  chapter: number;
  inventory: ItemId[];
  flags: ProgressFlags;
  discussedDialogueTopics: DialogueTopicId[];
  /** Chapter 4 investigation evidence discovered so far. */
  investigationEvidence: DiscoveredInvestigationEvidence[];
  /** Chapter 4 investigation documents read at least once. */
  discoveredInvestigationDocuments: InvestigationDocumentId[];
  /** Raw time records A–E unlocked by reading their source documents. */
  discoveredRawTimeRecords: RawTimeRecordId[];
  pickupAssignments: Array<PickupPersonId | null>;
  pickupScratchpad: ScratchMark[][];
  /** Unfinished deduction selections, preserved across open/close. */
  deductionDraft: DeductionDraft | null;
  /** Unfinished dog-route reconstruction, preserved across open/close. */
  routeDraft: RouteNodeId[];
  /**
   * Last brass-stencil tip orientation on the tavern floor plan.
   * Defaults to east; updated by player rotation after discovery.
   */
  stencilOrientation: StencilOrientation;
  /** Current five symbols on the tavern bookshelf lock wheels. */
  tavernSymbolLockWheels: TavernSymbolLockWheels;
  /** Optical-viewer contact-plate board and rotations. */
  contactPlatePuzzle: ContactPlatePuzzleState;
  /** Draft/solved clock offsets for temporal reconstruction (D3.1). */
  clockOffsets: ClockOffsetState;
  /** Draft/solved corrected times for timeline reconstruction (D3.2). */
  timelineDraft: TimelineDraft;
  /** Draft/solved technical reconstruction selections (D4.2). */
  technicalReconstructionDraft: TechnicalReconstructionDraft;
  /** Independent Chapter 4 theories per suspect (D5.1). */
  suspectTheories: SuspectTheories;
  /** Coupled Stellräder positions for the emergency release (D7.1). */
  emergencyReleaseWheels: EmergencyReleaseWheels;
  /** Undo snapshots of wheel states before each rotation (D7.1). */
  emergencyReleaseHistory: EmergencyReleaseWheels[];
  /** Memories installed in Christmas clock sockets I–IV (E2.1). */
  installedMemories: InstalledMemories;
  /** Rhythm mechanism generator start positions (E3). */
  rhythmStarts: RhythmStarts;
  /**
   * Chapter 5 workbench notes opened at least once (E4.1).
   * Independent of the Chapter 4 investigation case file.
   */
  discoveredClockTowerNotes: ClockTowerNoteId[];
  /** Fifth-socket lever position before/after confirmation (E4.2). */
  fifthSocketLever: FifthSocketLeverPosition;
};

export type ActiveOverlay =
  | { type: 'document'; documentId: DocumentId }
  | { type: 'investigation-folder'; folderId: InvestigationFolderId }
  | { type: 'chest-lock' }
  | { type: 'village-detail' }
  | { type: 'door-lock' }
  | { type: 'village-intro' }
  | { type: 'hints' }
  | { type: 'map' }
  | { type: 'dialogue'; npcId: string }
  | { type: 'journal' }
  | {
      type: 'investigation';
      /** Open directly on this suspect's theory (confrontation / Fallakte). */
      focusSuspectId?: InvestigationSuspectId;
      /** Return to this NPC dialogue after closing confrontation theory. */
      returnToNpcId?: string;
      /** Show submission controls for NPC confrontation. */
      confrontationActive?: boolean;
    }
  | { type: 'inventory' }
  | { type: 'blueprint' }
  | { type: 'order-archive' }
  | { type: 'pickup-ledger' }
  | { type: 'letter-tray' }
  | { type: 'footprint-detail' }
  | { type: 'shoe-sole-detail' }
  | { type: 'paw-trail-detail' }
  | { type: 'paw-reference-detail' }
  | { type: 'deduction'; caseId: DeductionCaseId }
  | { type: 'route-reconstruction' }
  | { type: 'photo-frame-detail' }
  | { type: 'friendship-memory-detail' }
  | { type: 'filing-cabinet-detail' }
  | { type: 'assembled-letter-detail' }
  | { type: 'tavern-delivery-list-detail' }
  | { type: 'tavern-floor-plan-detail'; stencilApplied: boolean }
  | { type: 'bookshelf-side-detail' }
  | { type: 'contact-plate-puzzle' }
  | { type: 'clock-offset-reconstruction' }
  | { type: 'timeline-reconstruction' }
  | { type: 'technical-reconstruction' }
  | { type: 'maintenance-box' }
  | { type: 'emergency-release' }
  | { type: 'fracture-comparison'; variant: 'match' | 'mismatch' }
  | {
      type: 'story-sequence';
      sequenceId: StorySequenceId;
      /** DEV presentation-only replay: no progress/inventory side effects. */
      replay?: boolean;
      /**
       * Topic-launched sequences return to this NPC's topic list after completion
       * unless a higher-priority overlay (e.g. chapter transition) takes over.
       */
      returnToNpcId?: string;
      /**
       * When set, apply that topic's unlockFlags / grantItem / discussed tracking
       * on successful non-replay completion.
       */
      sourceTopicId?: DialogueTopicId;
      /** Dynamically built confrontation lines (D5.3). */
      runtimeSequence?: StorySequence;
      /** Marks confession completion when this non-replay sequence finishes. */
      completesConfession?: boolean;
    }
  | {
      type: 'chapter-transition';
      variant?: 'chapter1' | 'chapter2' | 'chapter3' | 'chapter4';
      playTowerOpening?: boolean;
    }
  | { type: 'experience-memory-detail' }
  | { type: 'love-memory-detail' }
  | { type: 'christmas-clock' }
  | { type: 'rhythm-mechanism' }
  | { type: 'clock-tower-notes' }
  | { type: 'fifth-socket' };
