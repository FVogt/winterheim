import type { ProgressFlags } from '../game/types';
import type { InvestigationEvidenceDiscovery } from './investigationEvidence';
import type { InvestigationDocumentId } from './investigationDocuments';
import { isTavernUnlocked } from './map';
import type { ItemId } from './items';
import type { StorySequenceId } from './storySequences';

export type DialogueTopicId =
  | 'where-am-i'
  | 'clock-wrong'
  | 'missing-boyfriend'
  | 'kristallweizen'
  | 'mama-paw-prints'
  | 'mama-blocked-passage'
  | 'mama-dog-treat'
  | 'mama-tavern-deliveries'
  | 'mama-last-delivery'
  | 'mama-confront-theory'
  | 'papa-christmas-clock'
  | 'papa-missing-gear'
  | 'papa-package-at-post'
  | 'papa-package-with-detective'
  | 'papa-anything-unusual'
  | 'papa-tavern-floor-plan'
  | 'papa-clock-work'
  | 'papa-damaged-tool'
  | 'papa-confront-theory'
  | 'papa-emergency-release'
  | 'papa-end-conversation'
  | 'schwester-post-office'
  | 'schwester-missing-package'
  | 'schwester-pickup-records'
  | 'schwester-unusual-events'
  | 'schwester-mysterious-photo'
  | 'schwester-secret-meetings'
  | 'schwester-winterheim-truth'
  | 'schwester-tower-figure'
  | 'schwester-confidential-message'
  | 'schwester-where-during-flash'
  | 'schwester-confront-theory'
  | 'schwester-end-conversation'
  | 'detective-agency'
  | 'detective-current-case'
  | 'detective-missing-package'
  | 'detective-present-theory'
  | 'detective-torn-message'
  | 'detective-torn-message-open'
  | 'detective-square-observations'
  | 'detective-light-flash'
  | 'detective-confront-theory'
  | 'detective-end-conversation'
  | 'bruder-gym'
  | 'bruder-unusual-events'
  | 'bruder-square-observations'
  | 'bruder-ribbon-at-gym'
  | 'bruder-package-theft'
  | 'bruder-secret-meetings'
  | 'bruder-maintenance-key'
  | 'bruder-key-return'
  | 'bruder-confront-theory'
  | 'bruder-end-conversation'
  | 'wirt-tavern'
  | 'wirt-secret-meetings'
  | 'wirt-mysterious-flash'
  | 'wirt-strange-discovery'
  | 'wirt-agency-room'
  | 'wirt-after-flash'
  | 'wirt-confront-theory'
  | 'wirt-end-conversation'
  | 'koechin-cooking'
  | 'koechin-secret-meetings'
  | 'koechin-mysterious-flash'
  | 'koechin-herbs-and-potions'
  | 'koechin-kitchen-clock'
  | 'koechin-confront-theory'
  | 'koechin-end-conversation'
  | 'best-friend-cafe'
  | 'best-friend-strange-behavior'
  | 'best-friend-secret-meetings'
  | 'best-friend-missing-boyfriend'
  | 'best-friend-master-detective'
  | 'best-friend-last-guests'
  | 'best-friend-new-agency'
  | 'beste-freundin-confront-theory'
  | 'beste-freundin-end-conversation';

export type DialogueTopic = {
  id: DialogueTopicId;
  label: string;
  response: string;
  /** Flags set the first time this topic response is read. */
  unlockFlags?: Array<keyof ProgressFlags>;
  /** Investigation evidence discovered the first time this topic completes. */
  discoverEvidence?: InvestigationEvidenceDiscovery[];
  /** When true, selecting the topic ends the conversation. */
  closesDialogue?: boolean;
  /** Opens the reusable deduction overlay instead of showing response text. */
  opensDeduction?: 'missing-package';
  /** Opens a scripted story sequence via the shared dialogue presentation. */
  opensStorySequence?: StorySequenceId;
  /**
   * Optional dynamic sequence selection; overrides opensStorySequence when set.
   * Used for small opening-line variants without duplicating topics.
   */
  resolveOpensStorySequence?: (flags: ProgressFlags) => StorySequenceId;
  /**
   * Opens the investigation theory UI for this NPC (D5.3 confrontation).
   * Does not auto-submit or evaluate the theory.
   */
  opensConfrontationTheory?: boolean;
  /** Inventory item granted the first time this topic is discussed. */
  grantItem?: ItemId;
  /** Investigation document discovered once when the topic completes. */
  discoverInvestigationDocument?: InvestigationDocumentId;
  /** Optional gate; omitted topics are always available. */
  isAvailable?: (flags: ProgressFlags) => boolean;
};

const confrontTheoryAvailable = (flags: ProgressFlags) =>
  flags.investigationStarted && !flags.confessionCompleted;

export type DialogueDefinition = {
  /** Matches a character ID in `characters.ts`. */
  npcId: string;
  displayName: string;
  greeting: string;
  firstExchange: {
    player: string;
    npc: string;
  };
  topics: DialogueTopic[];
  /** Optional greeting override based on progression. */
  getGreeting?: (flags: ProgressFlags) => string;
};

export const MAMA_DIALOGUE: DialogueDefinition = {
  npcId: 'mama',
  displayName: 'Mama',
  greeting:
    'Ach, da bist du ja endlich! Ich hab mich schon gefragt, wann du aus der Hütte kommst.',
  firstExchange: {
    player: 'Mama?! Was machst du denn hier?',
    npc: 'Na, was wohl? Ich backe. Möchtest du erst mal ein Plätzchen?',
  },
  topics: [
    {
      id: 'where-am-i',
      label: 'Wo bin ich hier eigentlich?',
      response: '…',
      opensStorySequence: 'topic-where-am-i',
    },
    {
      id: 'clock-wrong',
      label: 'Was stimmt mit der Uhr nicht?',
      response: '…',
      opensStorySequence: 'topic-clock-wrong',
      unlockFlags: [
        'learnedMysteriousFlash',
        'learnedFatherInvestigatesClock',
      ],
    },
    {
      id: 'missing-boyfriend',
      label: 'Wo ist mein Freund?',
      response: '…',
      opensStorySequence: 'topic-missing-boyfriend',
      unlockFlags: ['learnedMissingBoyfriendAtTower'],
    },
    {
      id: 'kristallweizen',
      label: 'Hast du eigentlich ein Kristallweizen hier?',
      response: '…',
      opensStorySequence: 'topic-kristallweizen',
    },
    {
      id: 'mama-paw-prints',
      label: 'Die Pfotenabdrücke am Eingang?',
      response: '…',
      opensStorySequence: 'topic-mama-paw-prints',
      unlockFlags: ['discoveredDogReferencePrints'],
      isAvailable: (flags) => flags.observedBakeryPawPrints,
    },
    {
      id: 'mama-blocked-passage',
      label: 'Der Weg zum Holzweg?',
      response: '…',
      opensStorySequence: 'topic-mama-blocked-passage',
      unlockFlags: ['learnedBlockedBakeryHolzweg'],
      isAvailable: (flags) => flags.packageDeductionSolved,
    },
    {
      id: 'mama-dog-treat',
      label: 'Hast du vielleicht ein Leckerli für den Hund?',
      response: '…',
      opensStorySequence: 'topic-mama-dog-treat',
      unlockFlags: ['dogTreatTaken'],
      grantItem: 'dog-treat',
      isAvailable: (flags) =>
        (flags.routeReconstructionSolved ||
          flags.discoveredHolzlagerDestination) &&
        !flags.dogTreatTaken,
    },
    {
      id: 'mama-tavern-deliveries',
      label: 'Lieferungen für das Gasthaus',
      response: '…',
      opensStorySequence: 'topic-mama-tavern-deliveries',
      resolveOpensStorySequence: (flags) =>
        flags.learnedBakeryDeliveryNote
          ? 'topic-mama-tavern-deliveries-known'
          : 'topic-mama-tavern-deliveries',
      unlockFlags: ['tavernDeliveryListTaken'],
      grantItem: 'tavern-delivery-list',
      isAvailable: (flags) =>
        isTavernUnlocked(flags) && !flags.tavernDeliveryListTaken,
    },
    {
      id: 'mama-last-delivery',
      label: 'Die letzte Lieferung',
      response: '…',
      opensStorySequence: 'topic-mama-last-delivery',
      discoverEvidence: [{ id: 'e3', source: 'Mama' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'mama-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
  ],
};


export const PAPA_DIALOGUE: DialogueDefinition = {
  npcId: 'papa',
  displayName: 'Papa',
  greeting:
    'Willkommen in der Werkstatt. Schuhe abklopfen, Ordner nicht durcheinanderbringen.',
  getGreeting: (flags) => {
    if (flags.photoShownToPapa) {
      return 'Denk an deine Schwester. Und an das Foto. Mehr sage ich dazu jetzt nicht.';
    }

    if (flags.gearHandedToPapa && flags.discoveredPhotoEngraving) {
      return 'Das Zahnrad passt. Die Uhr trotzdem nicht. Und dieses Foto … zeig es mir ruhig noch einmal, wenn du willst.';
    }

    if (flags.gearHandedToPapa) {
      return 'Das Zahnrad sitzt. Trotzdem bleibt die Uhr stehen. Merkwürdig. Sehr merkwürdig.';
    }

    if (flags.gearOrderSolved && flags.pickupListSolved) {
      return 'W-17 ist bestätigt und das Paket war beim Meisterdetektiv. Gut. Halt die Unterlagen ordentlich.';
    }

    if (flags.gearOrderSolved) {
      return 'W-17 stimmt. Das Paket solltest du im Postamt finden – sofern es dort noch liegt.';
    }

    return 'Willkommen in der Werkstatt. Schuhe abklopfen, Ordner nicht durcheinanderbringen.';
  },
  firstExchange: {
    player: 'Papa? Du bist also auch hier?',
    npc: 'Natürlich. Jemand muss die Uhr im Blick behalten. Und die Unterlagen. Vor allem die Unterlagen.',
  },
  topics: [
    {
      id: 'papa-christmas-clock',
      label: 'Die Weihnachtsuhr',
      response: '…',
      opensStorySequence: 'topic-papa-christmas-clock',
    },
    {
      id: 'papa-missing-gear',
      label: 'Das fehlende Zahnrad',
      response: '…',
      opensStorySequence: 'topic-papa-missing-gear',
      isAvailable: (flags) => !flags.gearOrderSolved,
    },
    {
      id: 'papa-package-at-post',
      label: 'Das Paket mit dem Zahnrad',
      response: '…',
      opensStorySequence: 'topic-papa-package-at-post',
      isAvailable: (flags) =>
        flags.gearOrderSolved && !flags.pickupListSolved,
    },
    {
      id: 'papa-package-with-detective',
      label: 'Das Paket mit dem Zahnrad',
      response: '…',
      opensStorySequence: 'topic-papa-package-with-detective',
      isAvailable: (flags) =>
        flags.gearOrderSolved && flags.pickupListSolved,
    },
    {
      id: 'papa-anything-unusual',
      label: 'Hast du etwas Ungewöhnliches bemerkt?',
      response: '…',
      opensStorySequence: 'topic-papa-anything-unusual',
    },
    {
      id: 'papa-tavern-floor-plan',
      label: 'Der Umbau des Gasthauses',
      response: '…',
      opensStorySequence: 'topic-papa-tavern-floor-plan',
      unlockFlags: ['tavernFloorPlanTaken'],
      grantItem: 'tavern-floor-plan',
      isAvailable: (flags) =>
        isTavernUnlocked(flags) && !flags.tavernFloorPlanTaken,
    },
    {
      id: 'papa-clock-work',
      label: 'Die Arbeiten an der Uhr',
      response: '…',
      opensStorySequence: 'topic-papa-clock-work',
      discoverEvidence: [{ id: 'z3', source: 'Papa' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'papa-damaged-tool',
      label: 'Das beschädigte Werkzeug',
      response: '…',
      opensStorySequence: 'topic-papa-damaged-tool',
      discoverEvidence: [{ id: 'v4', source: 'Papa' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'papa-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
    {
      id: 'papa-emergency-release',
      label: 'Die Sicherheitsabschaltung',
      response: '…',
      opensStorySequence: 'topic-papa-emergency-release',
      unlockFlags: ['emergencyReleaseCrankTaken'],
      grantItem: 'emergency-release-crank',
      discoverInvestigationDocument: 'emergency-release-instructions-007',
      isAvailable: (flags) =>
        flags.confessionCompleted && !flags.emergencyReleaseCrankTaken,
    },
    {
      id: 'papa-end-conversation',
      label: 'Gespräch beenden',
      response: 'Gut. Wenn du die Bestellung hast, zeig sie mir.',
      closesDialogue: true,
    },
  ],
};


export const SCHWESTER_DIALOGUE: DialogueDefinition = {
  npcId: 'schwester',
  displayName: 'Schwester',
  greeting: 'Postamt Winterheim – heute geöffnet, morgen auch, und irgendwie immer.',
  getGreeting: (flags) => {
    if (flags.photoShownToSchwester) {
      return 'Falls du dem Meisterdetektiv begegnest: Frag ihn nach der zerrissenen Nachricht. Und tu so, als wäre ich unauffällig gewesen.';
    }

    if (flags.chapter2TransitionSeen) {
      return 'Du schaust mich an, als hättest du etwas ganz Bestimmtes auf dem Herzen. Nur zu.';
    }

    if (flags.pickupListSolved && flags.gearOrderSolved) {
      return 'Also: W-17 ging an den Meisterdetektiv. Wenn du das Paket brauchst, weißt du, wen du suchen musst.';
    }

    if (flags.pickupListSolved) {
      return 'Die Abholliste stimmt wieder. W-17 hat der Meisterdetektiv mitgenommen.';
    }

    return 'Postamt Winterheim – heute geöffnet, morgen auch, und irgendwie immer.';
  },
  firstExchange: {
    player: 'Du arbeitest hier im Postamt?',
    npc: 'Klar. Jemand muss die Pakete im Blick behalten – und die Klingel ertragen.',
  },
  topics: [
    {
      id: 'schwester-post-office',
      label: 'Das Postamt',
      response: '…',
      opensStorySequence: 'topic-schwester-post-office',
    },
    {
      id: 'schwester-missing-package',
      label: 'Paket W-17',
      response: '…',
      opensStorySequence: 'topic-schwester-missing-package',
      isAvailable: (flags) =>
        flags.learnedPackageAtPostOffice || flags.gearOrderSolved,
    },
    {
      id: 'schwester-pickup-records',
      label: 'Die Abholzettel',
      response: '…',
      opensStorySequence: 'topic-schwester-pickup-records',
      unlockFlags: [
        'learnedMamaBeforeBrother',
        'learnedWirtTwoBeforeDetective',
      ],
    },
    {
      id: 'schwester-unusual-events',
      label: 'Ungewöhnliche Ereignisse',
      response: '…',
      opensStorySequence: 'topic-schwester-unusual-events',
    },
    {
      id: 'schwester-mysterious-photo',
      label: 'Das geheimnisvolle Foto',
      response: '…',
      opensStorySequence: 'photo-to-schwester',
      isAvailable: (flags) =>
        flags.chapter2TransitionSeen && !flags.photoShownToSchwester,
    },
    {
      id: 'schwester-secret-meetings',
      label: 'Die geheimen Treffen',
      response: '…',
      opensStorySequence: 'topic-schwester-secret-meetings',
      isAvailable: (flags) => flags.photoShownToSchwester,
    },
    {
      id: 'schwester-winterheim-truth',
      label: 'Die Wahrheit hinter Winterheim',
      response: '…',
      opensStorySequence: 'topic-schwester-winterheim-truth',
      unlockFlags: ['investigationStarted'],
      isAvailable: (flags) => flags.chapter3TransitionSeen,
    },
    {
      id: 'schwester-tower-figure',
      label: 'Die Gestalt am Glockenturm',
      response: '…',
      opensStorySequence: 'topic-schwester-tower-figure',
      discoverEvidence: [{ id: 'obs-tower-figure-0002', source: 'Schwester' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'schwester-confidential-message',
      label: 'Die vertrauliche Nachricht',
      response: '…',
      opensStorySequence: 'topic-schwester-confidential-message',
      discoverEvidence: [{ id: 'z4', source: 'Schwester' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'schwester-where-during-flash',
      label: 'Wo warst du beim Lichtblitz?',
      response: '…',
      opensStorySequence: 'topic-schwester-where-during-flash',
      discoverEvidence: [{ id: 'e3', source: 'Schwester' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'schwester-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
    {
      id: 'schwester-end-conversation',
      label: 'Gespräch beenden',
      response: 'Komm wieder, wenn du die Liste sortiert hast – oder einfach so.',
      closesDialogue: true,
    },
  ],
};


export const DETECTIVE_DIALOGUE: DialogueDefinition = {
  npcId: 'detective',
  displayName: 'Meisterdetektiv',
  greeting:
    'Halt! Du betrittst offizielles Ermittlungsgebiet. Bitte keine Fußabdrücke auf meinen Fußabdrücken.',
  getGreeting: (flags) => {
    if (flags.photoShownToSchwester) {
      return 'Ah, die Schwester hat dich vorgeschickt. Typisch. Wichtige Beweismittel gehören natürlich in meine Obhut.';
    }

    if (flags.routeReconstructionSolved) {
      return 'Holzlager. Die Route steht. Ich hätte das Versteck natürlich auch allein gefunden. Fast.';
    }

    if (flags.packageDeductionSolved) {
      return 'Der Hund also. Stark gestützt. Jetzt fehlt nur noch: wohin mit dem Paket? Meine Dorfkarte auf dem Schreibtisch wartet.';
    }

    if (flags.learnedMissingPackageStory) {
      return 'Der Fall des verschwundenen Pakets! Endlich jemand, der meine Genialität ernst nimmt.';
    }

    if (flags.gearOrderSolved && flags.pickupListSolved) {
      return 'Ah! Du wirkst, als hättest du Fragen zu einem ganz bestimmten Paket. Gute Intuition.';
    }

    return 'Halt! Du betrittst offizielles Ermittlungsgebiet. Bitte keine Fußabdrücke auf meinen Fußabdrücken.';
  },
  firstExchange: {
    player: 'Du bist der Meisterdetektiv?',
    npc: 'Der Einzige. Selbst ernannt, selbst geprüft, selbst befördert. Willkommen in der Meisterdetektei.',
  },
  topics: [
    {
      id: 'detective-agency',
      label: 'Die Meisterdetektei',
      response: '…',
      opensStorySequence: 'topic-detective-agency',
    },
    {
      id: 'detective-current-case',
      label: 'Woran arbeitest du gerade?',
      response: '…',
      opensStorySequence: 'topic-detective-current-case',
      isAvailable: (flags) =>
        !(flags.gearOrderSolved && flags.pickupListSolved),
    },
    {
      id: 'detective-missing-package',
      label: 'Paket W-17',
      response: '…',
      opensStorySequence: 'topic-detective-missing-package',
      unlockFlags: ['learnedMissingPackageStory', 'learnedGangTheory'],
      isAvailable: (flags) =>
        flags.gearOrderSolved && flags.pickupListSolved,
    },
    {
      id: 'detective-present-theory',
      label: 'Ich habe eine Theorie.',
      response:
        'Nur zu. Ich bin bereit, beeindruckt zu sein – oder höflich enttäuscht.',
      opensDeduction: 'missing-package',
      isAvailable: (flags) =>
        flags.gearOrderSolved &&
        flags.pickupListSolved &&
        flags.learnedMissingPackageStory,
    },
    {
      id: 'detective-torn-message',
      label: 'Die zerrissene Nachricht',
      response: '…',
      opensStorySequence: 'torn-message',
      isAvailable: (flags) =>
        flags.photoShownToSchwester && !flags.filingCabinetUnlocked,
    },
    {
      id: 'detective-torn-message-open',
      label: 'Die zerrissene Nachricht',
      response: '…',
      opensStorySequence: 'torn-message-open',
      isAvailable: (flags) =>
        flags.photoShownToSchwester && flags.filingCabinetUnlocked,
    },
    {
      id: 'detective-square-observations',
      label: 'Der Dorfplatz',
      response: '…',
      opensStorySequence: 'topic-detective-square-observations',
    },
    {
      id: 'detective-light-flash',
      label: 'Was ist beim Lichtblitz passiert?',
      response: '…',
      opensStorySequence: 'topic-detective-light-flash',
      discoverEvidence: [{ id: 'a1', source: 'Meisterdetektiv' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'detective-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
    {
      id: 'detective-end-conversation',
      label: 'Gespräch beenden',
      response: 'Geh. Aber komm zurück, wenn du Beweise hast. Oder Applaus.',
      closesDialogue: true,
    },
  ],
};


export const BRUDER_DIALOGUE: DialogueDefinition = {
  npcId: 'bruder',
  displayName: 'Bruder',
  greeting:
    'Yo! Willkommen im Dorf-Fitnessstudio. Cardio steht noch offen – wie immer.',
  getGreeting: (flags) => {
    if (flags.chapter2TransitionSeen) {
      return 'Immer noch da. Cardio auch. Die Uhr auch. Überrasch mich.';
    }

    if (flags.learnedBruderWitness) {
      return 'Immer noch da. Und ja: Hund mit Band, Detektiv mit Paket. Mehr habe ich nicht verpasst.';
    }

    return 'Yo! Willkommen im Dorf-Fitnessstudio. Cardio steht noch offen – wie immer.';
  },
  firstExchange: {
    player: 'Du trainierst hier mitten in Winterheim?',
    npc: 'Klar. Wenn die Zeit stehen bleibt, kann man wenigstens die Beine nicht stehen lassen. Theoretisch.',
  },
  topics: [
    {
      id: 'bruder-gym',
      label: 'Das Fitnessstudio',
      response: '…',
      opensStorySequence: 'topic-bruder-gym',
    },
    {
      id: 'bruder-unusual-events',
      label: 'Ungewöhnliche Ereignisse',
      response: '…',
      opensStorySequence: 'topic-bruder-unusual-events',
    },
    {
      id: 'bruder-square-observations',
      label: 'Am Dorfplatz',
      response: '…',
      opensStorySequence: 'topic-bruder-square-observations',
      unlockFlags: ['learnedBruderWitness'],
    },
    {
      id: 'bruder-ribbon-at-gym',
      label: 'Der Hund am Fitnessstudio?',
      response: '…',
      opensStorySequence: 'topic-bruder-ribbon-at-gym',
      unlockFlags: ['learnedRibbonSeenAtGym'],
      isAvailable: (flags) => flags.packageDeductionSolved,
    },
    {
      id: 'bruder-package-theft',
      label: 'Der Paketdiebstahl',
      response: '…',
      opensStorySequence: 'bruder-package-theft',
      isAvailable: (flags) => flags.chapter2TransitionSeen,
    },
    {
      id: 'bruder-secret-meetings',
      label: 'Die geheimen Treffen',
      response: '…',
      opensStorySequence: 'bruder-secret-meetings',
      unlockFlags: ['learnedBruderTavernSightings'],
      isAvailable: (flags) =>
        flags.photoShownToSchwester || flags.assembledLetterInspected,
    },
    {
      id: 'bruder-maintenance-key',
      label: 'Der Wartungsschlüssel',
      response: '…',
      opensStorySequence: 'topic-bruder-maintenance-key',
      discoverEvidence: [{ id: 'z2', source: 'Bruder' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'bruder-key-return',
      label: 'Die Rückgabe des Schlüssels',
      response: '…',
      opensStorySequence: 'topic-bruder-key-return',
      discoverEvidence: [{ id: 'v3', source: 'Bruder' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'bruder-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
    {
      id: 'bruder-end-conversation',
      label: 'Gespräch beenden',
      response: 'Alles klar. Wenn du mich brauchst: Ich bin hier. Oder kurz nicht. Aber meistens hier.',
      closesDialogue: true,
    },
  ],
};


export const WIRT_DIALOGUE: DialogueDefinition = {
  npcId: 'wirt',
  displayName: 'Wirt',
  greeting: "Na, was gibt's?",
  firstExchange: {
    player: 'Du hast hier ein eigenes Gasthaus?',
    npc: 'Natürlich. Irgendjemand muss ja dafür sorgen, dass hier niemand verdurstet.',
  },
  topics: [
    {
      id: 'wirt-tavern',
      label: 'Das Gasthaus',
      response: '…',
      opensStorySequence: 'topic-wirt-tavern',
    },
    {
      id: 'wirt-secret-meetings',
      label: 'Die geheimen Treffen',
      response: '…',
      opensStorySequence: 'topic-wirt-secret-meetings',
      unlockFlags: ['learnedPapaTavernRemodel'],
    },
    {
      id: 'wirt-mysterious-flash',
      label: 'Der Lichtblitz',
      response: '…',
      opensStorySequence: 'topic-wirt-mysterious-flash',
    },
    {
      id: 'wirt-strange-discovery',
      label: 'Ein merkwürdiger Fund',
      response: '…',
      opensStorySequence: 'topic-wirt-strange-discovery',
      unlockFlags: ['friendshipMemoryTaken'],
      grantItem: 'friendship-memory',
      isAvailable: (flags) => !flags.friendshipMemoryTaken,
    },
    {
      id: 'wirt-agency-room',
      label: 'Der Raum der Detektei',
      response: '…',
      opensStorySequence: 'topic-wirt-agency-room',
      discoverEvidence: [{ id: 'a4', source: 'Wirt' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'wirt-after-flash',
      label: 'Nach dem Lichtblitz',
      response: '…',
      opensStorySequence: 'topic-wirt-after-flash',
      discoverEvidence: [
        { id: 'o3', source: 'Wirt' },
        { id: 'e5', source: 'Wirt' },
      ],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'wirt-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
    {
      id: 'wirt-end-conversation',
      label: 'Gespräch beenden',
      response: 'Komm wieder, wenn der Durst dich holt. Oder einfach so.',
      closesDialogue: true,
    },
  ],
};

export const KOECHIN_DIALOGUE: DialogueDefinition = {
  npcId: 'koechin',
  displayName: 'Köchin',
  greeting: "Na, mein Schatz. Was gibt's?",
  firstExchange: {
    player: 'Du bist ja auch hier!',
    npc: 'Natürlich, irgendjemand muss doch schauen, dass ihr alle etwas Vernünftiges esst.',
  },
  topics: [
    {
      id: 'koechin-cooking',
      label: 'Was gibt es zu essen?',
      response: '…',
      opensStorySequence: 'topic-koechin-cooking',
    },
    {
      id: 'koechin-secret-meetings',
      label: 'Die geheimen Treffen',
      response: '…',
      opensStorySequence: 'topic-koechin-secret-meetings',
      unlockFlags: ['learnedBakeryDeliveryNote'],
    },
    {
      id: 'koechin-mysterious-flash',
      label: 'Der Lichtblitz',
      response: '…',
      opensStorySequence: 'topic-koechin-mysterious-flash',
    },
    {
      id: 'koechin-herbs-and-potions',
      label: 'Die Kräuter und Tränke',
      response: '…',
      opensStorySequence: 'topic-koechin-herbs-and-potions',
    },
    {
      id: 'koechin-kitchen-clock',
      label: 'Die reparierte Küchenuhr',
      response: '…',
      opensStorySequence: 'topic-koechin-kitchen-clock',
      discoverEvidence: [{ id: 'e1', source: 'Köchin' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'koechin-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
    {
      id: 'koechin-end-conversation',
      label: 'Gespräch beenden',
      response: 'Iss nicht zu spät. Auch bei stillstehender Zeit.',
      closesDialogue: true,
    },
  ],
};

export const BESTE_FREUNDIN_DIALOGUE: DialogueDefinition = {
  npcId: 'beste-freundin',
  displayName: 'Beste Freundin',
  greeting: "Na, Queen? Was gibt's Neues?",
  firstExchange: {
    player: 'Du bist auch hier?!',
    npc: 'QUEEN! Endlich!',
  },
  topics: [
    {
      id: 'best-friend-cafe',
      label: 'Das Weihnachtscafé',
      response: '…',
      opensStorySequence: 'topic-best-friend-cafe',
    },
    {
      id: 'best-friend-strange-behavior',
      label: 'Was ist hier eigentlich los?',
      response: '…',
      opensStorySequence: 'topic-best-friend-strange-behavior',
    },
    {
      id: 'best-friend-secret-meetings',
      label: 'Die geheimen Treffen',
      response: '…',
      opensStorySequence: 'topic-best-friend-secret-meetings',
      unlockFlags: ['learnedTavernBookshelfMechanism'],
    },
    {
      id: 'best-friend-missing-boyfriend',
      label: 'Hast du meinen Freund gesehen?',
      response: '…',
      opensStorySequence: 'topic-best-friend-missing-boyfriend',
    },
    {
      id: 'best-friend-master-detective',
      label: 'Der Meisterdetektiv',
      response: '…',
      opensStorySequence: 'topic-best-friend-master-detective',
    },
    {
      id: 'best-friend-last-guests',
      label: 'Die letzten Gäste',
      response: '…',
      opensStorySequence: 'topic-best-friend-last-guests',
      discoverEvidence: [
        { id: 'e2', source: 'Beste Freundin' },
        { id: 'obs-cafe-detective-departure', source: 'Beste Freundin' },
      ],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'best-friend-new-agency',
      label: 'Die neue Detektei',
      response: '…',
      opensStorySequence: 'topic-best-friend-new-agency',
      discoverEvidence: [{ id: 'a5', source: 'Beste Freundin' }],
      isAvailable: (flags) => flags.investigationStarted,
    },
    {
      id: 'beste-freundin-confront-theory',
      label: 'Ich möchte mit dir über meine Theorie sprechen.',
      response: '…',
      opensConfrontationTheory: true,
      isAvailable: confrontTheoryAvailable,
    },
    {
      id: 'beste-freundin-end-conversation',
      label: 'Gespräch beenden',
      response: 'Komm bald wieder, Queen. Der Kaffee wartet.',
      closesDialogue: true,
    },
  ],
};

export const DIALOGUES: Record<string, DialogueDefinition> = {
  mama: MAMA_DIALOGUE,
  papa: PAPA_DIALOGUE,
  schwester: SCHWESTER_DIALOGUE,
  detective: DETECTIVE_DIALOGUE,
  bruder: BRUDER_DIALOGUE,
  wirt: WIRT_DIALOGUE,
  koechin: KOECHIN_DIALOGUE,
  'beste-freundin': BESTE_FREUNDIN_DIALOGUE,
};

export function getAvailableDialogueTopics(
  dialogue: DialogueDefinition,
  flags: ProgressFlags,
): DialogueTopic[] {
  return dialogue.topics.filter((topic) => topic.isAvailable?.(flags) ?? true);
}

export function getDialogueGreeting(
  dialogue: DialogueDefinition,
  flags: ProgressFlags,
): string {
  return dialogue.getGreeting?.(flags) ?? dialogue.greeting;
}
