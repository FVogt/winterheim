import {
  isDeductionCaseId,
  isDeductionSuspectId,
  isEvidenceLetter,
  type DeductionDraft,
  type EvidenceLetter,
} from '../data/deduction';
import type { DialogueTopicId } from '../data/dialogues';
import { createChapter4TestProgress, isChapter4TestTab } from './devChapter4Test';
import {
  normalizeDiscoveredInvestigationDocuments,
  normalizeDiscoveredRawTimeRecords,
} from '../data/investigationDocuments';
import {
  normalizeDiscoveredInvestigationEvidence,
} from '../data/investigationEvidence';
import {
  isDevItemId,
  isItemId,
  isPersistedItemId,
  type ItemId,
} from '../data/items';
import {
  createEmptyPickupAssignments,
  createEmptyPickupScratchpad,
  PICKUP_PEOPLE,
  PICKUP_SLOTS,
  type PickupPersonId,
  type ScratchMark,
} from '../data/pickupLedger';
import {
  createInitialRouteDraft,
  normalizeRouteDraft,
  type RouteNodeId,
} from '../data/routeReconstruction';
import { isSceneId } from '../data/scenes';
import {
  isStencilOrientation,
  type StencilOrientation,
} from '../data/brassStencil';
import {
  createInitialTavernSymbolLockWheels,
  normalizeTavernSymbolLockWheels,
} from '../data/tavernSymbolLock';
import {
  createInitialContactPlatePuzzle,
  normalizeContactPlatePuzzle,
} from '../data/contactPlatePuzzle';
import {
  createInitialClockOffsets,
  normalizeClockOffsets,
} from '../data/clockOffsetPuzzle';
import {
  createInitialTimelineDraft,
  normalizeTimelineDraft,
} from '../data/timelineReconstruction';
import {
  createInitialTechnicalReconstructionDraft,
  migrateTechnicalReconstructionForEvidenceRules,
  normalizeTechnicalReconstructionDraft,
} from '../data/technicalReconstruction';
import {
  createEmptySuspectTheories,
  normalizeSuspectTheories,
} from '../data/suspectTheories';
import {
  createInitialEmergencyReleaseHistory,
  createInitialEmergencyReleaseWheels,
  EMERGENCY_RELEASE_TARGET,
  normalizeEmergencyReleaseHistory,
  normalizeEmergencyReleaseWheels,
  type EmergencyReleaseWheels,
} from '../data/emergencyRelease';
import {
  createEmptyInstalledMemories,
  normalizeInstalledMemories,
} from '../data/christmasClock';
import {
  createInitialRhythmStarts,
  isRhythmConfigurationValid,
  normalizeRhythmStarts,
  RHYTHM_SOLVED_STARTS,
} from '../data/rhythmPuzzle';
import { normalizeDiscoveredClockTowerNotes } from '../data/clockTowerNotes';
import {
  createInitialFifthSocketLever,
  normalizeFifthSocketLever,
} from '../data/fifthSocket';
import { recoverChapter4ClosingState } from './chapterProgress';
import {
  applyChapter4DerivedEvidence,
  recoverEmergencyReleaseInstructions,
} from './investigationDiscovery';
import type { GameProgress, ProgressFlags } from './types';

export const SAVE_STORAGE_KEY = 'winterheim.save';
export const SAVE_VERSION = 1;

const TOPIC_IDS: DialogueTopicId[] = [
  'where-am-i',
  'clock-wrong',
  'missing-boyfriend',
  'kristallweizen',
  'mama-paw-prints',
  'mama-blocked-passage',
  'mama-dog-treat',
  'mama-tavern-deliveries',
  'papa-christmas-clock',
  'papa-missing-gear',
  'papa-package-at-post',
  'papa-package-with-detective',
  'papa-anything-unusual',
  'papa-tavern-floor-plan',
  'schwester-post-office',
  'schwester-missing-package',
  'schwester-pickup-records',
  'schwester-unusual-events',
  'schwester-mysterious-photo',
  'schwester-secret-meetings',
  'schwester-winterheim-truth',
  'schwester-tower-figure',
  'schwester-confidential-message',
  'schwester-where-during-flash',
  'mama-last-delivery',
  'mama-confront-theory',
  'papa-clock-work',
  'papa-damaged-tool',
  'papa-confront-theory',
  'papa-emergency-release',
  'schwester-confront-theory',
  'detective-agency',
  'detective-current-case',
  'detective-missing-package',
  'detective-present-theory',
  'detective-torn-message',
  'detective-torn-message-open',
  'detective-square-observations',
  'detective-light-flash',
  'detective-confront-theory',
  'bruder-gym',
  'bruder-unusual-events',
  'bruder-square-observations',
  'bruder-ribbon-at-gym',
  'bruder-package-theft',
  'bruder-secret-meetings',
  'bruder-maintenance-key',
  'bruder-key-return',
  'bruder-confront-theory',
  'wirt-tavern',
  'wirt-secret-meetings',
  'wirt-mysterious-flash',
  'wirt-strange-discovery',
  'wirt-agency-room',
  'wirt-after-flash',
  'wirt-confront-theory',
  'koechin-cooking',
  'koechin-secret-meetings',
  'koechin-mysterious-flash',
  'koechin-herbs-and-potions',
  'koechin-kitchen-clock',
  'koechin-confront-theory',
  'best-friend-cafe',
  'best-friend-strange-behavior',
  'best-friend-secret-meetings',
  'best-friend-missing-boyfriend',
  'best-friend-master-detective',
  'best-friend-last-guests',
  'best-friend-new-agency',
  'beste-freundin-confront-theory',
  'freund-winterheim-creation',
  'freund-tower-accident',
  'freund-who-is-responsible',
  'freund-how-clock-works',
];

const PICKUP_PERSON_IDS: readonly PickupPersonId[] = PICKUP_PEOPLE.map(
  (person) => person.id,
);

const SCRATCH_MARKS: readonly ScratchMark[] = [
  'unknown',
  'excluded',
  'confirmed',
];

const DEFAULT_FLAGS: ProgressFlags = {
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
  workshopUnlocked: false,
  papaIntroCompleted: false,
  screwdriverTaken: false,
  workshopMagnetTaken: false,
  readBlueprint: false,
  readNotebook: false,
  readCancellation: false,
  observedBrassNotMagnetic: false,
  observedSteelMagnetic: false,
  gearOrderSolved: false,
  learnedPackageAtPostOffice: false,
  postOfficeUnlocked: false,
  schwesterIntroCompleted: false,
  packageStringTaken: false,
  letterHalfTaken: false,
  readCookNote: false,
  readCafePickupNote: false,
  readLeftoverNote: false,
  readShippingRecord: false,
  learnedMamaBeforeBrother: false,
  learnedWirtTwoBeforeDetective: false,
  pickupListSolved: false,
  learnedW17CollectedByDetective: false,
  detectiveOfficeUnlocked: false,
  gymUnlocked: false,
  detectiveIntroCompleted: false,
  bruderIntroCompleted: false,
  wirtIntroCompleted: false,
  koechinIntroCompleted: false,
  besteFreundinIntroCompleted: false,
  magnifyingGlassTaken: false,
  pocketMirrorTaken: false,
  dogLeashTaken: false,
  discoveredPackageWrapping: false,
  discoveredBiteMarks: false,
  discoveredHumanFootprint: false,
  discoveredBlackFeather: false,
  learnedGangTheory: false,
  learnedBruderWitness: false,
  observedShoeProfile: false,
  learnedMissingPackageStory: false,
  discoveredTrailPawPrints: false,
  observedBakeryPawPrints: false,
  discoveredDogReferencePrints: false,
  packageDeductionSolved: false,
  dogIdentifiedAsSuspect: false,
  learnedPostToFountainDirection: false,
  learnedBlockedBakeryHolzweg: false,
  learnedRibbonSeenAtGym: false,
  learnedRibbonEndAtFountain: false,
  discoveredHolzwegFragment: false,
  confirmedHolzwegFragment: false,
  routeReconstructionSolved: false,
  discoveredHolzlagerDestination: false,
  enteredWoodStorage: false,
  dogDistracted: false,
  dogDistractedWithTreat: false,
  dogDistractedWithToy: false,
  dogDistractedWithLeash: false,
  dogTreatTaken: false,
  dogToyTaken: false,
  gearW17Taken: false,
  familyPhotoTaken: false,
  hideoutKeyTaken: false,
  recoveredMissingPackage: false,
  gearHandedToPapa: false,
  learnedClockNotJustMissingGear: false,
  discoveredPhotoEngraving: false,
  familyMemoryRecognized: false,
  photoShownToPapa: false,
  chapter2TransitionPending: false,
  chapter2TransitionSeen: false,
  photoShownToSchwester: false,
  filingCabinetUnlocked: false,
  secondLetterHalfTaken: false,
  brassStencilTaken: false,
  learnedMessageInFilingCabinet: false,
  assembledLetterCreated: false,
  assembledLetterInspected: false,
  secretLetterDecoded: false,
  learnedBruderTavernSightings: false,
  learnedPapaTavernRemodel: false,
  learnedBakeryDeliveryNote: false,
  glassSlideTaken: false,
  friendshipMemoryTaken: false,
  discoveredFriendshipEngraving: false,
  learnedTavernBookshelfMechanism: false,
  tavernDeliveryListTaken: false,
  tavernFloorPlanTaken: false,
  stencilFloorPlanDiscovered: false,
  tavernSymbolLockDiscovered: false,
  tavernSymbolLockSolved: false,
  preparationRoomEntered: false,
  opticalViewerSlideInserted: false,
  contactPlatePuzzleSolved: false,
  experienceMemoryTaken: false,
  discoveredExperienceEngraving: false,
  winterheimRevelationCompleted: false,
  chapter3TransitionPending: false,
  chapter3TransitionSeen: false,
  investigationStarted: false,
  clockOffsetPuzzleSolved: false,
  maintenanceBoxOpened: false,
  timelinePuzzleSolved: false,
  technicalReconstructionSolved: false,
  metalFragmentTaken: false,
  maintenanceKeyW03Taken: false,
  discoveredMetalFragmentFracture: false,
  confessionCompleted: false,
  leftHeartHalfTaken: false,
  rightHeartHalfTaken: false,
  woodenHeartAssembled: false,
  discoveredLoveEngraving: false,
  emergencyReleaseCrankTaken: false,
  emergencyReleaseActivated: false,
  emergencyReleaseSolved: false,
  chapter4ClosingPending: false,
  chapter4ClosingReturnVariant: false,
  chapter4TransitionPending: false,
  chapter4TransitionSeen: false,
  clockTowerEntered: false,
  clockTowerReunionCompleted: false,
  memorySocketDialogueCompleted: false,
  rhythmPuzzleSolved: false,
  rhythmDialogueCompleted: false,
  fifthSocketFreilaufConfirmed: false,
  fifthSocketRevelationCompleted: false,
  midnightReached: false,
  midnightSequenceCompleted: false,
  farewellCompleted: false,
  departureStarted: false,
  gameCompleted: false,
};

export function createInitialProgress(): GameProgress {
  return {
    version: SAVE_VERSION,
    sceneId: 'start-cabin',
    chapter: 1,
    inventory: [],
    discussedDialogueTopics: [],
    investigationEvidence: [],
    discoveredInvestigationDocuments: [],
    discoveredRawTimeRecords: [],
    flags: { ...DEFAULT_FLAGS },
    pickupAssignments: createEmptyPickupAssignments(),
    pickupScratchpad: createEmptyPickupScratchpad(),
    deductionDraft: null,
    routeDraft: createInitialRouteDraft(),
    stencilOrientation: 'east',
    tavernSymbolLockWheels: createInitialTavernSymbolLockWheels(),
    contactPlatePuzzle: createInitialContactPlatePuzzle(),
    clockOffsets: createInitialClockOffsets(),
    timelineDraft: createInitialTimelineDraft(),
    technicalReconstructionDraft: createInitialTechnicalReconstructionDraft(),
    suspectTheories: createEmptySuspectTheories(),
    emergencyReleaseWheels: createInitialEmergencyReleaseWheels(),
    emergencyReleaseHistory: createInitialEmergencyReleaseHistory(),
    installedMemories: createEmptyInstalledMemories(),
    rhythmStarts: createInitialRhythmStarts(),
    discoveredClockTowerNotes: [],
    fifthSocketLever: createInitialFifthSocketLever(),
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

function isDialogueTopicId(value: unknown): value is DialogueTopicId {
  return typeof value === 'string' && TOPIC_IDS.includes(value as DialogueTopicId);
}

function isPickupPersonId(value: unknown): value is PickupPersonId {
  return (
    typeof value === 'string' &&
    (PICKUP_PERSON_IDS as readonly string[]).includes(value)
  );
}

function isScratchMark(value: unknown): value is ScratchMark {
  return (
    typeof value === 'string' &&
    (SCRATCH_MARKS as readonly string[]).includes(value)
  );
}

/**
 * Keep unique, currently valid item IDs.
 * Unknown entries are dropped so older/newer saves stay compatible.
 * Development-only sample items never survive outside DEV builds.
 */
function normalizeInventory(value: unknown): ItemId[] | null {
  if (!Array.isArray(value)) {
    return null;
  }

  const next: ItemId[] = [];
  const seen = new Set<ItemId>();

  for (const entry of value) {
    if (typeof entry !== 'string') {
      continue;
    }

    if (!import.meta.env.DEV && isDevItemId(entry)) {
      continue;
    }

    if (!isItemId(entry) || seen.has(entry)) {
      continue;
    }

    seen.add(entry);
    next.push(entry);
  }

  return next;
}

/** Never persist development-only sample items into saved progress. */
function inventoryForPersistence(inventory: ItemId[]): ItemId[] {
  return inventory.filter(isPersistedItemId);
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

function readBooleanFlag(
  flags: Record<string, unknown>,
  key: string,
  fallback = false,
): boolean {
  return typeof flags[key] === 'boolean' ? flags[key] === true : fallback;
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
  const cabinCompleted = readBooleanFlag(flags, 'cabinCompleted');
  const chapter1TransitionSeen = readBooleanFlag(
    flags,
    'chapter1TransitionSeen',
    chapter >= 2,
  );
  const workshopUnlocked = readBooleanFlag(
    flags,
    'workshopUnlocked',
    chapter1TransitionSeen || chapter >= 2,
  );
  const postOfficeUnlocked = readBooleanFlag(
    flags,
    'postOfficeUnlocked',
    workshopUnlocked || chapter1TransitionSeen || chapter >= 2,
  );
  const detectiveOfficeUnlocked = readBooleanFlag(
    flags,
    'detectiveOfficeUnlocked',
    chapter1TransitionSeen || chapter >= 2,
  );
  const gymUnlocked = readBooleanFlag(
    flags,
    'gymUnlocked',
    chapter1TransitionSeen || chapter >= 2,
  );

  return {
    gameStarted,
    introCompleted,
    brassKeyTaken: flags.brassKeyTaken,
    deskUnlocked: flags.deskUnlocked,
    chestSolved: readBooleanFlag(flags, 'chestSolved'),
    crankTaken: readBooleanFlag(flags, 'crankTaken'),
    villageActivated: readBooleanFlag(flags, 'villageActivated'),
    doorUnlocked: readBooleanFlag(flags, 'doorUnlocked'),
    cabinCompleted,
    villageIntroCompleted: readBooleanFlag(flags, 'villageIntroCompleted'),
    bakeryUnlocked: readBooleanFlag(flags, 'bakeryUnlocked', cabinCompleted),
    mamaIntroCompleted: readBooleanFlag(flags, 'mamaIntroCompleted'),
    learnedMysteriousFlash: readBooleanFlag(flags, 'learnedMysteriousFlash'),
    learnedFatherInvestigatesClock: readBooleanFlag(
      flags,
      'learnedFatherInvestigatesClock',
    ),
    learnedMissingBoyfriendAtTower: readBooleanFlag(
      flags,
      'learnedMissingBoyfriendAtTower',
    ),
    chapter1TransitionSeen,
    workshopUnlocked,
    papaIntroCompleted: readBooleanFlag(flags, 'papaIntroCompleted'),
    screwdriverTaken: readBooleanFlag(flags, 'screwdriverTaken'),
    workshopMagnetTaken: readBooleanFlag(flags, 'workshopMagnetTaken'),
    readBlueprint: readBooleanFlag(flags, 'readBlueprint'),
    readNotebook: readBooleanFlag(flags, 'readNotebook'),
    readCancellation: readBooleanFlag(flags, 'readCancellation'),
    observedBrassNotMagnetic: readBooleanFlag(flags, 'observedBrassNotMagnetic'),
    observedSteelMagnetic: readBooleanFlag(flags, 'observedSteelMagnetic'),
    gearOrderSolved: readBooleanFlag(flags, 'gearOrderSolved'),
    learnedPackageAtPostOffice: readBooleanFlag(
      flags,
      'learnedPackageAtPostOffice',
    ),
    postOfficeUnlocked,
    schwesterIntroCompleted: readBooleanFlag(flags, 'schwesterIntroCompleted'),
    packageStringTaken: readBooleanFlag(flags, 'packageStringTaken'),
    letterHalfTaken: readBooleanFlag(flags, 'letterHalfTaken'),
    readCookNote: readBooleanFlag(flags, 'readCookNote'),
    readCafePickupNote: readBooleanFlag(flags, 'readCafePickupNote'),
    readLeftoverNote: readBooleanFlag(flags, 'readLeftoverNote'),
    readShippingRecord: readBooleanFlag(flags, 'readShippingRecord'),
    learnedMamaBeforeBrother: readBooleanFlag(flags, 'learnedMamaBeforeBrother'),
    learnedWirtTwoBeforeDetective: readBooleanFlag(
      flags,
      'learnedWirtTwoBeforeDetective',
    ),
    pickupListSolved: readBooleanFlag(flags, 'pickupListSolved'),
    learnedW17CollectedByDetective: readBooleanFlag(
      flags,
      'learnedW17CollectedByDetective',
    ),
    detectiveOfficeUnlocked,
    gymUnlocked,
    detectiveIntroCompleted: readBooleanFlag(flags, 'detectiveIntroCompleted'),
    bruderIntroCompleted: readBooleanFlag(flags, 'bruderIntroCompleted'),
    wirtIntroCompleted: readBooleanFlag(flags, 'wirtIntroCompleted'),
    koechinIntroCompleted: readBooleanFlag(flags, 'koechinIntroCompleted'),
    besteFreundinIntroCompleted: readBooleanFlag(
      flags,
      'besteFreundinIntroCompleted',
    ),
    magnifyingGlassTaken: readBooleanFlag(flags, 'magnifyingGlassTaken'),
    pocketMirrorTaken: readBooleanFlag(flags, 'pocketMirrorTaken'),
    dogLeashTaken: readBooleanFlag(flags, 'dogLeashTaken'),
    discoveredPackageWrapping: readBooleanFlag(
      flags,
      'discoveredPackageWrapping',
    ),
    discoveredBiteMarks: readBooleanFlag(flags, 'discoveredBiteMarks'),
    discoveredHumanFootprint: readBooleanFlag(
      flags,
      'discoveredHumanFootprint',
    ),
    discoveredBlackFeather: readBooleanFlag(flags, 'discoveredBlackFeather'),
    learnedGangTheory: readBooleanFlag(flags, 'learnedGangTheory'),
    learnedBruderWitness: readBooleanFlag(flags, 'learnedBruderWitness'),
    observedShoeProfile: readBooleanFlag(flags, 'observedShoeProfile'),
    learnedMissingPackageStory: readBooleanFlag(
      flags,
      'learnedMissingPackageStory',
    ),
    discoveredTrailPawPrints: readBooleanFlag(
      flags,
      'discoveredTrailPawPrints',
    ),
    observedBakeryPawPrints: readBooleanFlag(flags, 'observedBakeryPawPrints'),
    discoveredDogReferencePrints: readBooleanFlag(
      flags,
      'discoveredDogReferencePrints',
    ),
    packageDeductionSolved: readBooleanFlag(flags, 'packageDeductionSolved'),
    dogIdentifiedAsSuspect: readBooleanFlag(flags, 'dogIdentifiedAsSuspect'),
    learnedPostToFountainDirection: readBooleanFlag(
      flags,
      'learnedPostToFountainDirection',
    ),
    learnedBlockedBakeryHolzweg: readBooleanFlag(
      flags,
      'learnedBlockedBakeryHolzweg',
    ),
    learnedRibbonSeenAtGym: readBooleanFlag(flags, 'learnedRibbonSeenAtGym'),
    learnedRibbonEndAtFountain: readBooleanFlag(
      flags,
      'learnedRibbonEndAtFountain',
    ),
    discoveredHolzwegFragment: readBooleanFlag(
      flags,
      'discoveredHolzwegFragment',
    ),
    confirmedHolzwegFragment: readBooleanFlag(
      flags,
      'confirmedHolzwegFragment',
    ),
    routeReconstructionSolved: readBooleanFlag(
      flags,
      'routeReconstructionSolved',
    ),
    discoveredHolzlagerDestination: readBooleanFlag(
      flags,
      'discoveredHolzlagerDestination',
    ),
    enteredWoodStorage: readBooleanFlag(flags, 'enteredWoodStorage'),
    dogDistracted: readBooleanFlag(flags, 'dogDistracted'),
    dogDistractedWithTreat: readBooleanFlag(flags, 'dogDistractedWithTreat'),
    dogDistractedWithToy: readBooleanFlag(flags, 'dogDistractedWithToy'),
    dogDistractedWithLeash: readBooleanFlag(flags, 'dogDistractedWithLeash'),
    dogTreatTaken: readBooleanFlag(flags, 'dogTreatTaken'),
    dogToyTaken: readBooleanFlag(flags, 'dogToyTaken'),
    gearW17Taken: readBooleanFlag(flags, 'gearW17Taken'),
    familyPhotoTaken: readBooleanFlag(flags, 'familyPhotoTaken'),
    hideoutKeyTaken: readBooleanFlag(flags, 'hideoutKeyTaken'),
    recoveredMissingPackage: readBooleanFlag(flags, 'recoveredMissingPackage'),
    gearHandedToPapa: readBooleanFlag(flags, 'gearHandedToPapa'),
    learnedClockNotJustMissingGear: readBooleanFlag(
      flags,
      'learnedClockNotJustMissingGear',
    ),
    discoveredPhotoEngraving: readBooleanFlag(
      flags,
      'discoveredPhotoEngraving',
    ),
    familyMemoryRecognized: readBooleanFlag(flags, 'familyMemoryRecognized'),
    photoShownToPapa: readBooleanFlag(flags, 'photoShownToPapa'),
    chapter2TransitionPending: readBooleanFlag(
      flags,
      'chapter2TransitionPending',
    ),
    chapter2TransitionSeen: readBooleanFlag(flags, 'chapter2TransitionSeen'),
    photoShownToSchwester: readBooleanFlag(flags, 'photoShownToSchwester'),
    filingCabinetUnlocked: readBooleanFlag(flags, 'filingCabinetUnlocked'),
    secondLetterHalfTaken: readBooleanFlag(flags, 'secondLetterHalfTaken'),
    brassStencilTaken: readBooleanFlag(flags, 'brassStencilTaken'),
    learnedMessageInFilingCabinet: readBooleanFlag(
      flags,
      'learnedMessageInFilingCabinet',
    ),
    assembledLetterCreated: readBooleanFlag(flags, 'assembledLetterCreated'),
    assembledLetterInspected: readBooleanFlag(
      flags,
      'assembledLetterInspected',
    ),
    secretLetterDecoded: readBooleanFlag(flags, 'secretLetterDecoded'),
    learnedBruderTavernSightings: readBooleanFlag(
      flags,
      'learnedBruderTavernSightings',
    ),
    learnedPapaTavernRemodel: readBooleanFlag(
      flags,
      'learnedPapaTavernRemodel',
    ),
    learnedBakeryDeliveryNote: readBooleanFlag(
      flags,
      'learnedBakeryDeliveryNote',
    ),
    glassSlideTaken: readBooleanFlag(flags, 'glassSlideTaken'),
    friendshipMemoryTaken: readBooleanFlag(flags, 'friendshipMemoryTaken'),
    discoveredFriendshipEngraving: readBooleanFlag(
      flags,
      'discoveredFriendshipEngraving',
    ),
    learnedTavernBookshelfMechanism: readBooleanFlag(
      flags,
      'learnedTavernBookshelfMechanism',
    ),
    tavernDeliveryListTaken: readBooleanFlag(flags, 'tavernDeliveryListTaken'),
    tavernFloorPlanTaken: readBooleanFlag(flags, 'tavernFloorPlanTaken'),
    stencilFloorPlanDiscovered: readBooleanFlag(
      flags,
      'stencilFloorPlanDiscovered',
    ),
    tavernSymbolLockDiscovered: readBooleanFlag(
      flags,
      'tavernSymbolLockDiscovered',
    ),
    tavernSymbolLockSolved: readBooleanFlag(flags, 'tavernSymbolLockSolved'),
    preparationRoomEntered: readBooleanFlag(flags, 'preparationRoomEntered'),
    opticalViewerSlideInserted: readBooleanFlag(
      flags,
      'opticalViewerSlideInserted',
    ),
    contactPlatePuzzleSolved: readBooleanFlag(
      flags,
      'contactPlatePuzzleSolved',
    ),
    experienceMemoryTaken: readBooleanFlag(flags, 'experienceMemoryTaken'),
    discoveredExperienceEngraving: readBooleanFlag(
      flags,
      'discoveredExperienceEngraving',
    ),
    winterheimRevelationCompleted: readBooleanFlag(
      flags,
      'winterheimRevelationCompleted',
    ),
    chapter3TransitionPending: readBooleanFlag(
      flags,
      'chapter3TransitionPending',
    ),
    chapter3TransitionSeen: readBooleanFlag(flags, 'chapter3TransitionSeen'),
    investigationStarted: readBooleanFlag(flags, 'investigationStarted'),
    clockOffsetPuzzleSolved: readBooleanFlag(flags, 'clockOffsetPuzzleSolved'),
    maintenanceBoxOpened: readBooleanFlag(flags, 'maintenanceBoxOpened'),
    timelinePuzzleSolved: readBooleanFlag(flags, 'timelinePuzzleSolved'),
    technicalReconstructionSolved: readBooleanFlag(
      flags,
      'technicalReconstructionSolved',
    ),
    metalFragmentTaken: readBooleanFlag(flags, 'metalFragmentTaken'),
    maintenanceKeyW03Taken: readBooleanFlag(flags, 'maintenanceKeyW03Taken'),
    discoveredMetalFragmentFracture: readBooleanFlag(
      flags,
      'discoveredMetalFragmentFracture',
    ),
    confessionCompleted: readBooleanFlag(flags, 'confessionCompleted'),
    leftHeartHalfTaken: readBooleanFlag(flags, 'leftHeartHalfTaken'),
    rightHeartHalfTaken: readBooleanFlag(flags, 'rightHeartHalfTaken'),
    woodenHeartAssembled: readBooleanFlag(flags, 'woodenHeartAssembled'),
    discoveredLoveEngraving: readBooleanFlag(flags, 'discoveredLoveEngraving'),
    emergencyReleaseCrankTaken: readBooleanFlag(
      flags,
      'emergencyReleaseCrankTaken',
    ),
    emergencyReleaseActivated: readBooleanFlag(
      flags,
      'emergencyReleaseActivated',
    ),
    emergencyReleaseSolved: readBooleanFlag(flags, 'emergencyReleaseSolved'),
    chapter4ClosingPending: readBooleanFlag(flags, 'chapter4ClosingPending'),
    chapter4ClosingReturnVariant: readBooleanFlag(
      flags,
      'chapter4ClosingReturnVariant',
    ),
    chapter4TransitionPending: readBooleanFlag(
      flags,
      'chapter4TransitionPending',
    ),
    chapter4TransitionSeen: readBooleanFlag(flags, 'chapter4TransitionSeen'),
    clockTowerEntered: readBooleanFlag(flags, 'clockTowerEntered'),
    clockTowerReunionCompleted: readBooleanFlag(
      flags,
      'clockTowerReunionCompleted',
    ),
    memorySocketDialogueCompleted: readBooleanFlag(
      flags,
      'memorySocketDialogueCompleted',
    ),
    rhythmPuzzleSolved: readBooleanFlag(flags, 'rhythmPuzzleSolved'),
    rhythmDialogueCompleted: readBooleanFlag(flags, 'rhythmDialogueCompleted'),
    fifthSocketFreilaufConfirmed: readBooleanFlag(
      flags,
      'fifthSocketFreilaufConfirmed',
    ),
    fifthSocketRevelationCompleted: readBooleanFlag(
      flags,
      'fifthSocketRevelationCompleted',
    ),
    midnightReached: readBooleanFlag(flags, 'midnightReached'),
    midnightSequenceCompleted: readBooleanFlag(
      flags,
      'midnightSequenceCompleted',
    ),
    farewellCompleted: readBooleanFlag(flags, 'farewellCompleted'),
    departureStarted: readBooleanFlag(flags, 'departureStarted'),
    gameCompleted: readBooleanFlag(flags, 'gameCompleted'),
  };
}

function normalizeStencilOrientation(value: unknown): StencilOrientation {
  return isStencilOrientation(value) ? value : 'east';
}

function normalizeDeductionDraft(value: unknown): DeductionDraft | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const draft = value as Record<string, unknown>;
  if (!isDeductionCaseId(draft.caseId)) {
    return null;
  }

  const evidenceIds: EvidenceLetter[] = Array.isArray(draft.evidenceIds)
    ? draft.evidenceIds.filter(isEvidenceLetter).slice(0, 4)
    : [];

  const unique = [...new Set(evidenceIds)];

  return {
    caseId: draft.caseId,
    suspectId: isDeductionSuspectId(draft.suspectId) ? draft.suspectId : null,
    evidenceIds: unique,
  };
}

function normalizePickupAssignments(
  value: unknown,
): Array<PickupPersonId | null> {
  const empty = createEmptyPickupAssignments();
  if (!Array.isArray(value)) {
    return empty;
  }

  const used = new Set<PickupPersonId>();
  return PICKUP_SLOTS.map((_, index) => {
    const entry = value[index];
    if (entry === null) {
      return null;
    }

    if (!isPickupPersonId(entry) || used.has(entry)) {
      return null;
    }

    used.add(entry);
    return entry;
  });
}

function normalizePickupScratchpad(value: unknown): ScratchMark[][] {
  const empty = createEmptyPickupScratchpad();
  if (!Array.isArray(value)) {
    return empty;
  }

  return PICKUP_PEOPLE.map((_, personIndex) => {
    const row = value[personIndex];
    if (!Array.isArray(row)) {
      return empty[personIndex];
    }

    return PICKUP_SLOTS.map((_, slotIndex) => {
      const mark = row[slotIndex];
      return isScratchMark(mark) ? mark : 'unknown';
    });
  });
}

function normalizeSceneId(sceneId: string, flags: ProgressFlags): string {
  if (sceneId === 'clockmaker-workshop' && !flags.workshopUnlocked) {
    return flags.cabinCompleted ? 'village-square' : 'start-cabin';
  }

  if (sceneId === 'post-office' && !flags.postOfficeUnlocked) {
    return flags.cabinCompleted ? 'village-square' : 'start-cabin';
  }

  if (sceneId === 'detective-office' && !flags.detectiveOfficeUnlocked) {
    return flags.cabinCompleted ? 'village-square' : 'start-cabin';
  }

  if (sceneId === 'gym' && !flags.gymUnlocked) {
    return flags.cabinCompleted ? 'village-square' : 'start-cabin';
  }

  if (
    sceneId === 'wood-storage' &&
    !(flags.routeReconstructionSolved || flags.discoveredHolzlagerDestination)
  ) {
    return flags.cabinCompleted ? 'village-square' : 'start-cabin';
  }

  if (
    (sceneId === 'tavern' || sceneId === 'cafe') &&
    !(flags.photoShownToSchwester || flags.assembledLetterInspected)
  ) {
    return flags.cabinCompleted ? 'village-square' : 'start-cabin';
  }

  if (sceneId === 'preparation-room' && !flags.tavernSymbolLockSolved) {
    return flags.photoShownToSchwester || flags.assembledLetterInspected
      ? 'tavern'
      : flags.cabinCompleted
        ? 'village-square'
        : 'start-cabin';
  }

  if (
    sceneId === 'clock-tower' &&
    !(flags.chapter4TransitionSeen && flags.clockTowerEntered)
  ) {
    return flags.cabinCompleted ? 'village-square' : 'start-cabin';
  }

  if (isSceneId(sceneId)) {
    return sceneId;
  }

  return flags.cabinCompleted ? 'village-square' : 'start-cabin';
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

  const inventory = normalizeInventory(save.inventory);
  if (!inventory) {
    return null;
  }

  const flags = normalizeFlags(save.flags, inventory, save.chapter);
  if (!flags) {
    return null;
  }

  const discussedDialogueTopics = Array.isArray(save.discussedDialogueTopics)
    ? save.discussedDialogueTopics.filter(isDialogueTopicId)
    : [];

  const normalized: GameProgress = {
    version: SAVE_VERSION,
    sceneId: normalizeSceneId(save.sceneId, flags),
    chapter: save.chapter,
    inventory,
    flags,
    discussedDialogueTopics,
    investigationEvidence: normalizeDiscoveredInvestigationEvidence(
      save.investigationEvidence,
    ),
    discoveredInvestigationDocuments: normalizeDiscoveredInvestigationDocuments(
      save.discoveredInvestigationDocuments,
    ),
    discoveredRawTimeRecords: normalizeDiscoveredRawTimeRecords(
      save.discoveredRawTimeRecords,
    ),
    pickupAssignments: normalizePickupAssignments(save.pickupAssignments),
    pickupScratchpad: normalizePickupScratchpad(save.pickupScratchpad),
    deductionDraft: normalizeDeductionDraft(save.deductionDraft),
    routeDraft: normalizeRouteDraft(save.routeDraft) as RouteNodeId[],
    stencilOrientation: normalizeStencilOrientation(save.stencilOrientation),
    tavernSymbolLockWheels: normalizeTavernSymbolLockWheels(
      save.tavernSymbolLockWheels,
    ),
    contactPlatePuzzle: normalizeContactPlatePuzzle(save.contactPlatePuzzle),
    clockOffsets: normalizeClockOffsets(save.clockOffsets),
    timelineDraft: normalizeTimelineDraft(save.timelineDraft),
    technicalReconstructionDraft: normalizeTechnicalReconstructionDraft(
      save.technicalReconstructionDraft,
    ),
    suspectTheories: normalizeSuspectTheories(save.suspectTheories),
    emergencyReleaseWheels: normalizeEmergencyReleaseWheels(
      save.emergencyReleaseWheels,
    ),
    emergencyReleaseHistory: normalizeEmergencyReleaseHistory(
      save.emergencyReleaseHistory,
    ),
    installedMemories: createEmptyInstalledMemories(),
    rhythmStarts: createInitialRhythmStarts(),
    discoveredClockTowerNotes: [],
    fifthSocketLever: createInitialFifthSocketLever(),
  };

  const migratedTechnical = migrateTechnicalReconstructionForEvidenceRules({
    draft: normalized.technicalReconstructionDraft,
    technicalReconstructionSolved:
      normalized.flags.technicalReconstructionSolved,
    investigationEvidence: normalized.investigationEvidence,
  });

  const emergencyReleaseSolved = normalized.flags.emergencyReleaseSolved;
  const emergencyReleaseWheels = emergencyReleaseSolved
    ? ([...EMERGENCY_RELEASE_TARGET] as EmergencyReleaseWheels)
    : normalized.emergencyReleaseWheels;
  const emergencyReleaseHistory = emergencyReleaseSolved
    ? []
    : normalized.emergencyReleaseHistory;

  const { installedMemories, inventory: inventoryWithoutInstalled } =
    normalizeInstalledMemories(save.installedMemories, normalized.inventory);

  const rhythmPuzzleSolved = normalized.flags.rhythmPuzzleSolved;
  let rhythmStarts = normalizeRhythmStarts(save.rhythmStarts);
  if (rhythmPuzzleSolved) {
    if (!isRhythmConfigurationValid(rhythmStarts)) {
      rhythmStarts = { ...RHYTHM_SOLVED_STARTS };
    }
  }

  const discoveredClockTowerNotes = normalizeDiscoveredClockTowerNotes(
    save.discoveredClockTowerNotes,
  );

  const fifthSocketFreilaufConfirmed =
    normalized.flags.fifthSocketFreilaufConfirmed;
  let fifthSocketLever = normalizeFifthSocketLever(save.fifthSocketLever);
  if (fifthSocketFreilaufConfirmed) {
    fifthSocketLever = 'freilauf';
  }

  return recoverChapter4ClosingState(
    recoverEmergencyReleaseInstructions(
      applyChapter4DerivedEvidence({
        ...normalized,
        inventory: inventoryWithoutInstalled,
        installedMemories,
        rhythmStarts,
        discoveredClockTowerNotes,
        fifthSocketLever,
        technicalReconstructionDraft: migratedTechnical.draft,
        emergencyReleaseWheels,
        emergencyReleaseHistory,
        flags: {
          ...normalized.flags,
          technicalReconstructionSolved:
            migratedTechnical.technicalReconstructionSolved,
          emergencyReleaseSolved,
          rhythmPuzzleSolved,
          fifthSocketFreilaufConfirmed,
        },
      }),
    ),
  );
}

function getSaveStorage(): Storage {
  return isChapter4TestTab() ? window.sessionStorage : window.localStorage;
}

export function loadProgress(): GameProgress {
  try {
    const raw = getSaveStorage().getItem(SAVE_STORAGE_KEY);
    if (raw) {
      const progress = normalizeProgress(JSON.parse(raw));
      if (progress) {
        return progress;
      }
    }
  } catch {
    // Fall back to the starting progress when storage is unavailable or invalid.
  }

  return isChapter4TestTab()
    ? createChapter4TestProgress(createStartedProgress())
    : createInitialProgress();
}

export function hasStartedSave(): boolean {
  return loadProgress().flags.gameStarted;
}

export function saveProgress(progress: GameProgress): void {
  if (!progress.flags.gameStarted) {
    return;
  }

  const persisted: GameProgress = {
    ...progress,
    inventory: inventoryForPersistence(progress.inventory),
  };

  try {
    getSaveStorage().setItem(SAVE_STORAGE_KEY, JSON.stringify(persisted));
  } catch {
    // Ignore quota / private-mode failures; gameplay can continue in-memory.
  }
}

export function clearSavedProgress(): void {
  try {
    getSaveStorage().removeItem(SAVE_STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
}
