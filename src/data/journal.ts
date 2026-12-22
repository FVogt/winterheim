import type { ProgressFlags } from '../game/types';
import {
  CLOCK_TOWER_NOTES,
  type ClockTowerNoteId,
} from './clockTowerNotes';
import { DOCUMENTS } from './documents';
import {
  INVESTIGATION_DOCUMENTS,
  type InvestigationDocumentId,
} from './investigationDocuments';
import {
  getInvestigationEvidenceDisplay,
  type DiscoveredInvestigationEvidence,
  type InvestigationEvidenceDisplay,
} from './investigationEvidence';

export type JournalClue = {
  id: string;
  text: string;
  /** Optional flag-aware wording; falls back to `text`. */
  getText?: (flags: ProgressFlags) => string;
  source: string;
  isAvailable: (flags: ProgressFlags) => boolean;
};

export type JournalQuestion = {
  id: string;
  text: string;
  isAvailable: (flags: ProgressFlags) => boolean;
};

export type InvestigationCaseSection = {
  id: string;
  title: string;
  emptyText: string;
};

export type InvestigationDocumentEntry = {
  id: InvestigationDocumentId;
  title: string;
  source: string;
  clockBasis: string | null;
  summary: string;
};

export type InvestigationCaseContent = {
  title: string;
  documents: InvestigationDocumentEntry[];
  observations: InvestigationEvidenceDisplay[];
  evidenceEntries: InvestigationEvidenceDisplay[];
  sections: InvestigationCaseSection[];
};

export type JournalContent = {
  chapter: number;
  chapterTitle: string;
  clues: Array<{ id: string; text: string; source: string }>;
  questions: Array<{ id: string; text: string }>;
  objective: string;
  /** Chapter 4 case file; available after the investigation intro. */
  investigationCase: InvestigationCaseContent | null;
  /** Development-only note; null in production builds. */
  developmentNote: string | null;
};

const LIGHT_FLASH_CASE_SECTIONS: InvestigationCaseSection[] = [
  {
    id: 'evidence',
    title: 'Beweismaterial',
    emptyText: 'Noch keine Beweise gesammelt.',
  },
  {
    id: 'timeline',
    title: 'Zeitliche Rekonstruktion',
    emptyText: 'Noch keine zeitlichen Aufzeichnungen rekonstruiert.',
  },
  {
    id: 'technical',
    title: 'Technische Rekonstruktion',
    emptyText: 'Noch keine technischen Hinweise erfasst.',
  },
  {
    id: 'suspects',
    title: 'Verdächtige',
    emptyText: 'Lege für jede Person eine eigene Theorie an.',
  },
];

export function buildLightFlashCase(
  discoveredEvidence: readonly DiscoveredInvestigationEvidence[],
  discoveredDocuments: readonly InvestigationDocumentId[] = [],
): InvestigationCaseContent {
  const displayEntries = getInvestigationEvidenceDisplay(discoveredEvidence);

  return {
    title: 'Der Fall des Lichtblitzes',
    documents: discoveredDocuments.map((id) => {
      const meta = INVESTIGATION_DOCUMENTS[id];
      return {
        id,
        title: meta.title,
        source: meta.source,
        clockBasis: meta.clockBasis,
        summary: meta.clockBasis
          ? `Aufzeichnung mit Zeitbasis ${meta.clockBasis}.`
          : 'Ermittlungsunterlage.',
      };
    }),
    observations: displayEntries.filter((entry) => entry.kind === 'observation'),
    evidenceEntries: displayEntries.filter((entry) => entry.kind === 'evidence'),
    sections: LIGHT_FLASH_CASE_SECTIONS,
  };
}

const CHAPTER_TITLES: Record<number, string> = {
  1: 'Eine fremde Welt',
  2: 'Der Fall der verschwundenen Teile',
  3: 'Jeder hat ein Geheimnis',
  4: 'Die Wahrheit hinter der letzten Minute',
  5: 'Was noch vor uns liegt',
};

export const JOURNAL_CLUES: JournalClue[] = [
  {
    id: 'clock-2359',
    text: 'Die Weihnachtsuhr steht bei 23:59 Uhr.',
    source: 'Dorfplatz',
    isAvailable: (flags) => flags.villageIntroCompleted,
  },
  {
    id: 'mysterious-flash',
    text: 'Seit einem seltsamen Lichtblitz steht die Weihnachtsuhr still.',
    source: 'Mama',
    isAvailable: (flags) => flags.learnedMysteriousFlash,
  },
  {
    id: 'father-investigates',
    text: 'Papa untersucht die stehen gebliebene Uhr.',
    source: 'Mama',
    isAvailable: (flags) => flags.learnedFatherInvestigatesClock,
  },
  {
    id: 'missing-boyfriend',
    text: 'Flo wollte noch etwas am Glockenturm erledigen. Seit dem Lichtblitz wurde er nicht mehr gesehen.',
    source: 'Mama',
    isAvailable: (flags) => flags.learnedMissingBoyfriendAtTower,
  },
  {
    id: 'blueprint-requirement',
    text: 'Bauplan: Bei acht Umdrehungen des Antriebsrads muss das letzte Zahnrad genau drei Umdrehungen ausführen. Das fehlende Zahnrad braucht eine quadratische Wellenöffnung.',
    source: 'Bauplan',
    isAvailable: (flags) => flags.readBlueprint,
  },
  {
    id: 'notebook-principles',
    text: 'Notizbuch: Greifende Zahnräder bewegen gleich viele Zähne; doppelte Zähnezahl bedeutet halbe Drehzahl; starr gekoppelte Zahnräder drehen gleich oft. Für den Prüfmechanismus darf nur ein Material verwendet werden, das nicht von einem Magneten angezogen wird.',
    source: 'Notizbuch',
    isAvailable: (flags) => flags.readNotebook,
  },
  {
    id: 'brass-not-magnetic',
    text: 'Messingprobe: Der Magnet zeigt keine Reaktion.',
    source: 'Messingprobe',
    isAvailable: (flags) => flags.observedBrassNotMagnetic,
  },
  {
    id: 'steel-magnetic',
    text: 'Stahlprobe: Der Magnet haftet sofort an der Probe.',
    source: 'Stahlprobe',
    isAvailable: (flags) => flags.observedSteelMagnetic,
  },
  {
    id: 'order-w31-cancelled',
    text: 'Bestellung W-31 wurde vor dem Versand storniert und wird nicht ausgeliefert.',
    source: 'Storno-Vermerk',
    isAvailable: (flags) => flags.readCancellation,
  },
  {
    id: 'order-w17',
    text: 'Die passende Bestellung ist W-17: 24 Zähne, quadratische Welle, Messing.',
    source: 'Papa',
    isAvailable: (flags) => flags.gearOrderSolved,
  },
  {
    id: 'package-at-post-office',
    text: 'Das Paket mit dem Zahnrad sollte im Postamt angekommen sein.',
    source: 'Papa',
    isAvailable: (flags) => flags.learnedPackageAtPostOffice,
  },
  {
    id: 'mama-before-brother',
    text: 'Mama war unmittelbar vor unserem Bruder da.',
    source: 'Schwester',
    isAvailable: (flags) => flags.learnedMamaBeforeBrother,
  },
  {
    id: 'wirt-two-before-detective',
    text: 'Zwischen dem Wirt und dem Meisterdetektiv waren genau zwei andere Personen dran. Der Wirt war früher da.',
    source: 'Schwester',
    isAvailable: (flags) => flags.learnedWirtTwoBeforeDetective,
  },
  {
    id: 'cook-wirt-not-adjacent',
    text: 'Die Köchin und der Wirt haben ihre Pakete nicht unmittelbar nacheinander abgeholt.',
    source: 'Briefablage',
    isAvailable: (flags) => flags.readCookNote,
  },
  {
    id: 'cafe-after-cook',
    text: 'Die Cafébesitzerin kam nach der Köchin.',
    source: 'Briefablage',
    isAvailable: (flags) => flags.readCafePickupNote,
  },
  {
    id: 'cafe-not-second',
    text: 'Die Cafébesitzerin war definitiv nicht die zweite Abholerin.',
    source: 'Aushangbrett',
    isAvailable: (flags) => flags.readLeftoverNote,
  },
  {
    id: 'shipping-ribbon',
    text: 'Bestellung W-17 wurde mit auffälligem rot-weiß gestreiftem Band verschnürt.',
    source: 'Sortierfächer',
    isAvailable: (flags) => flags.readShippingRecord,
  },
  {
    id: 'w17-collected-by-detective',
    text: 'Der Meisterdetektiv hat Paket W-17 abgeholt.',
    source: 'Abholliste',
    isAvailable: (flags) => flags.learnedW17CollectedByDetective,
  },
  {
    id: 'evidence-a-wrapping',
    text: 'Beschädigtes Verpackungspapier mit noch lesbarem Versandetikett W-17.',
    source: 'Meisterdetektei',
    isAvailable: (flags) => flags.discoveredPackageWrapping,
  },
  {
    id: 'evidence-b-bite-marks',
    text: 'Am Verpackungspapier sind kleine, paarweise angeordnete Einstiche zu sehen – wie Bissspuren.',
    source: 'Verpackungspapier',
    isAvailable: (flags) => flags.discoveredBiteMarks,
  },
  {
    id: 'evidence-g-footprint',
    text: 'Am Ermittlungsbrett hängt das Foto eines menschlichen Schuhabdrucks mit markantem Sohlenprofil.',
    source: 'Ermittlungsbrett',
    isAvailable: (flags) => flags.discoveredHumanFootprint,
  },
  {
    id: 'evidence-i-feather',
    text: 'Eine schwarze Feder wurde in der Nähe der Bank gefunden. Ihre Bedeutung ist unklar.',
    source: 'Meisterdetektei',
    isAvailable: (flags) => flags.discoveredBlackFeather,
  },
  {
    id: 'evidence-j-gang-theory',
    text: 'Der Meisterdetektiv vermutet eine organisierte Bande hinter dem Verschwinden des Pakets.',
    source: 'Meisterdetektiv',
    isAvailable: (flags) => flags.learnedGangTheory,
  },
  {
    id: 'evidence-e-witness',
    text: 'Bruder sah am Dorfplatz einen Hund mit auffälligem rot-weiß gestreiftem Band im Maul. Zuvor war der Meisterdetektiv mit einem Paket unterwegs.',
    source: 'Bruder',
    isAvailable: (flags) => flags.learnedBruderWitness,
  },
  {
    id: 'evidence-h-shoe-profile',
    text: 'Das Sohlenprofil des schmutzigen Schuhs im Fitnessstudio entspricht dem fotografierten Abdruck in der Detektei.',
    source: 'Fitnessstudio',
    isAvailable: (flags) => flags.observedShoeProfile,
  },
  {
    id: 'missing-package-story',
    text: 'Der Meisterdetektiv stellte Paket W-17 kurz auf einer Bank am Dorfplatz ab. Als er zurückkam, war es verschwunden. Bruder war irgendwo in der Nähe.',
    source: 'Meisterdetektiv',
    isAvailable: (flags) => flags.learnedMissingPackageStory,
  },
  {
    id: 'evidence-c-trail-prints',
    // Neutral until the package story is known; then restore Tatort wording.
    text: 'Am Dorfplatz führen Pfotenabdrücke vom Zaun weg.',
    getText: (flags) =>
      flags.learnedMissingPackageStory
        ? 'Vom vermutlichen Tatort am Dorfplatz führen Pfotenabdrücke weg.'
        : 'Am Dorfplatz führen Pfotenabdrücke vom Zaun weg.',
    source: 'Dorfplatz',
    isAvailable: (flags) => flags.discoveredTrailPawPrints,
  },
  {
    id: 'evidence-d-dog-prints',
    text: 'Die mehligen Pfotenabdrücke an der Bäckerei gehören Sammy.',
    source: 'Mama',
    isAvailable: (flags) => flags.discoveredDogReferencePrints,
  },
  {
    id: 'dog-supported-suspect',
    text: 'Die Hinweise stützen stark den Verdacht, dass der Hund das Paket genommen hat. Wohin er es gebracht hat, ist noch unklar.',
    source: 'Meisterdetektiv',
    isAvailable: (flags) =>
      flags.dogIdentifiedAsSuspect && !flags.routeReconstructionSolved,
  },
  {
    id: 'route-r1-direction',
    text: 'An der Postkreuzung ist die Laufrichtung eindeutig erkennbar: Der Hund lief von dort direkt in Richtung Brunnen.',
    source: 'Ermittlungsbrett',
    isAvailable: (flags) => flags.learnedPostToFountainDirection,
  },
  {
    id: 'route-r2-blocked',
    text: 'Der direkte Durchgang zwischen Bäckerei und Holzweg ist seit dem starken Schneefall vollständig versperrt.',
    source: 'Lieferhinweis',
    isAvailable: (flags) => flags.learnedBlockedBakeryHolzweg,
  },
  {
    id: 'route-r3-ribbon-gym',
    text: 'Als der Hund am Fitnessstudio vorbeikam, hatte er das lange rot-weiße Band noch im Maul.',
    source: 'Bruder',
    isAvailable: (flags) => flags.learnedRibbonSeenAtGym,
  },
  {
    id: 'route-r3-ribbon-fountain',
    text: 'Am Brunnen wurde ein abgerissenes Ende dieses rot-weißen Bandes gefunden.',
    source: 'Spurennotiz',
    isAvailable: (flags) => flags.learnedRibbonEndAtFountain,
  },
  {
    id: 'route-r4-holzweg',
    text: 'Ein Verpackungsfragment vom Holzweg gehört zu W-17. Die zugehörigen Pfotenabdrücke gleichen denen an der Bank.',
    source: 'Fundstück Holzweg',
    isAvailable: (flags) => flags.confirmedHolzwegFragment,
  },
  {
    id: 'route-no-revisit',
    text: 'Die gesicherten Abdrücke zeigen, dass keine markierte Stelle zweimal passiert wurde.',
    source: 'Spurennotiz',
    isAvailable: (flags) => flags.learnedRibbonEndAtFountain,
  },
  {
    id: 'route-leads-to-holzlager',
    text: 'Die rekonstruierte Spur führt zum Holzlager.',
    source: 'Meisterdetektiv',
    isAvailable: (flags) => flags.discoveredHolzlagerDestination,
  },
  {
    id: 'hideout-package-recovered',
    text: 'Im Holzlager lag Paket W-17 in der gesammelten Beute des Hundes. Der Verdacht gegen ihn bestätigt sich.',
    source: 'Holzlager',
    isAvailable: (flags) => flags.recoveredMissingPackage,
  },
  {
    id: 'hideout-family-photo',
    text: 'Im Holzlager lag ein gerahmtes Bild. Vorerst zeigt es nur eine winterliche Landschaft.',
    source: 'Holzlager',
    isAvailable: (flags) => flags.familyPhotoTaken,
  },
  {
    id: 'hideout-old-key',
    text: 'Im Holzlager fand sich ein alter, verzierter Schlüssel. Wozu er gehört, ist noch unklar.',
    source: 'Holzlager',
    isAvailable: (flags) => flags.hideoutKeyTaken,
  },
  {
    id: 'gear-tested-by-papa',
    text: 'Papa hat Zahnrad W-17 geprüft: Es passt. Wenn die Weihnachtsuhr trotzdem stillsteht, liegt das Problem woanders.',
    source: 'Papa',
    isAvailable: (flags) => flags.learnedClockNotJustMissingGear,
  },
  {
    id: 'photo-engraving',
    text: 'Auf der Rückseite des Bilderrahmens steht graviert: „Nicht alles, was verschwunden ist, ging verloren.“ – I · Familie',
    source: 'Familienfoto',
    isAvailable: (flags) => flags.discoveredPhotoEngraving,
  },
  {
    id: 'family-memory-recognized',
    text: 'Das Foto aus dem Holzlager ist nicht irgendetwas – Papa nennt es ein Erinnerungsstück: Familie.',
    source: 'Papa',
    isAvailable: (flags) => flags.familyMemoryRecognized,
  },
  {
    id: 'secret-tavern-meetings',
    text: 'Einige Dorfbewohner haben sich heimlich im Gasthaus getroffen.',
    source: 'Schwester',
    isAvailable: (flags) => flags.photoShownToSchwester,
  },
  {
    id: 'torn-message-with-detective',
    text: 'Die Schwester hat von einer zerrissenen Nachricht erzählt. Der Meisterdetektiv besitzt einen Teil davon.',
    source: 'Schwester',
    isAvailable: (flags) => flags.photoShownToSchwester,
  },
  {
    id: 'message-in-filing-cabinet',
    text: 'Die konfiszierte Nachricht lagert im Aktenschrank der Meisterdetektei.',
    source: 'Meisterdetektiv',
    isAvailable: (flags) =>
      flags.learnedMessageInFilingCabinet && !flags.secondLetterHalfTaken,
  },
  {
    id: 'secret-meeting-room-hint',
    text: 'Die geheime Nachricht erwähnt einen Besprechungsraum im Gasthaus. Für den Zugang werden ein Bauplan, eine Schablone und Lieferkennzeichen benötigt.',
    source: 'Zusammengesetzter Brief',
    isAvailable: (flags) => flags.assembledLetterInspected,
  },
  {
    id: 'stencil-reading-order',
    text: 'Die Spitze der Messingschablone muss nach Norden zeigen. Die Öffnungen werden in dieser Reihenfolge gelesen: D – B – E – A – C.',
    source: 'Zusammengesetzter Brief',
    isAvailable: (flags) => flags.secretLetterDecoded,
  },
  {
    id: 'bruder-tavern-sightings',
    text: 'Der Bruder hat beobachtet, dass sich mehrere Dorfbewohner regelmäßig im Gasthaus getroffen haben.',
    source: 'Bruder',
    isAvailable: (flags) => flags.learnedBruderTavernSightings,
  },
  {
    id: 'papa-tavern-remodel',
    text: 'Papa hat für die geheimen Treffen etwas im Gasthaus umgebaut. Laut dem Wirt existiert wahrscheinlich noch ein Bauplan.',
    source: 'Wirt',
    isAvailable: (flags) => flags.learnedPapaTavernRemodel,
  },
  {
    id: 'tavern-floor-plan',
    text: 'Papa hat mir einen alten Bauplan des Gasthauses gegeben. Darauf sind die verschiedenen Ablageorte eingezeichnet. Ein Kompass zeigt die Ausrichtung des Plans.',
    source: 'Papa',
    isAvailable: (flags) => flags.tavernFloorPlanTaken,
  },
  {
    id: 'stencil-floor-plan',
    text: 'Die Messingschablone passt genau auf den Bauplan des Gasthauses. Durch ihre fünf Öffnungen sind verschiedene Ablageorte zu erkennen.',
    source: 'Bauplan',
    isAvailable: (flags) => flags.stencilFloorPlanDiscovered,
  },
  {
    id: 'bakery-delivery-note',
    text: 'Für die geheimen Treffen gab es besondere Lieferungen aus der Bäckerei. Mama führte dafür einen eigenen Lieferzettel.',
    source: 'Köchin',
    isAvailable: (flags) => flags.learnedBakeryDeliveryNote,
  },
  {
    id: 'tavern-delivery-list',
    text: 'Mama hat mir ihren alten Lieferzettel gegeben. Darauf sind acht Ablageorte im Gasthaus mit ihren jeweiligen Symbolen verzeichnet.',
    source: 'Mama',
    isAvailable: (flags) => flags.tavernDeliveryListTaken,
  },
  {
    id: 'tavern-glass-slide',
    text: 'Aus einer Bodenspalte im Gasthaus habe ich eine Glasbildplatte mit Stahlrahmen geborgen. Darauf sind schwach einige Gebäude zu erkennen.',
    source: 'Gasthaus',
    isAvailable: (flags) => flags.glassSlideTaken,
  },
  {
    id: 'friendship-memory-engraving',
    text: 'Die beiden kleinen Weizengläser tragen die Gravur: „Manche der schönsten Abende beginnen mit nur einem Glas.“ Darunter steht „II · Freundschaft“. Es handelt sich offenbar um ein weiteres Erinnerungsstück.',
    source: 'Weizengläser',
    isAvailable: (flags) => flags.discoveredFriendshipEngraving,
  },
  {
    id: 'tavern-bookshelf-mechanism',
    text: 'Die beste Freundin hat beobachtet, wie der Wirt eine kleine Messingverzierung an der Seitenwand des Bücherregals gedreht hat. Dahinter verbirgt sich offenbar ein geheimer Mechanismus.',
    source: 'Beste Freundin',
    isAvailable: (flags) => flags.learnedTavernBookshelfMechanism,
  },
  {
    id: 'tavern-symbol-lock',
    text: 'Hinter einer Holzabdeckung an der Seitenwand des Bücherregals befindet sich ein verborgenes Schloss mit fünf Symbolrädern.',
    source: 'Gasthaus',
    isAvailable: (flags) => flags.tavernSymbolLockDiscovered,
  },
  {
    id: 'tavern-secret-passage',
    text: 'Ich habe das Symbolschloss am Bücherregal geöffnet. Dahinter befindet sich ein geheimer Durchgang.',
    source: 'Gasthaus',
    isAvailable: (flags) => flags.tavernSymbolLockSolved,
  },
  {
    id: 'preparation-room',
    text: 'Hinter dem Bücherregal im Gasthaus befindet sich ein versteckter Raum voller Entwürfe, Geschenke und merkwürdiger Geräte. Offenbar wurde hier etwas Größeres vorbereitet.',
    source: 'Vorbereitungsraum',
    isAvailable: (flags) => flags.preparationRoomEntered,
  },
  {
    id: 'optical-viewer-slide',
    text: 'Die Glasbildplatte aus dem Gasthaus passt in den Bildbetrachter. Das Gerät zeigt neun einzelne Bildfelder, die offenbar noch richtig angeordnet werden müssen.',
    source: 'Bildbetrachter',
    isAvailable: (flags) => flags.opticalViewerSlideInserted,
  },
  {
    id: 'contact-plates',
    text: 'Ich habe die neun Bildplatten im magischen Bildbetrachter richtig angeordnet. Das Gerät hat daraufhin eine verborgene Nachricht sichtbar gemacht.',
    source: 'Die Kontaktplatten',
    isAvailable: (flags) => flags.contactPlatePuzzleSolved,
  },
  {
    id: 'winterheim-revelation',
    text: 'Winterheim wurde von meinem Freund mithilfe einer magischen Schneekugel als Weihnachtsüberraschung für mich erschaffen. Die geheimen Treffen dienten den gemeinsamen Vorbereitungen. Doch irgendetwas muss schiefgelaufen sein.',
    source: 'Die Wahrheit über Winterheim',
    isAvailable: (flags) => flags.winterheimRevelationCompleted,
  },
  {
    id: 'experience-memory-engraving',
    text: 'Das kleine Abenteuerbuch trägt die Gravur: „Es kommt nicht darauf an, wohin wir gehen. Sondern darauf, dass wir gemeinsam unterwegs sind.“ Darunter steht „III · Erlebnisse“. Es ist das dritte Erinnerungsstück.',
    source: 'Erinnerungsstück III – Erlebnisse',
    isAvailable: (flags) => flags.discoveredExperienceEngraving,
  },
  {
    id: 'love-memory-engraving',
    text: 'Das zusammengesetzte Holzherz trägt die Gravur: „Nicht jeder Tag muss vollkommen sein. Solange wir ihn zusammen verbringen.“ Darunter steht „IV · Liebe“. Es ist das vierte Erinnerungsstück.',
    source: 'Erinnerungsstück IV – Liebe',
    isAvailable: (flags) => flags.discoveredLoveEngraving,
  },
  {
    id: 'accident-investigation-start',
    text: 'Unfallermittlung: Kurz vor dem Lichtblitz sah die Schwester eine unbekannte Gestalt am Glockenturm. Der Aufenthaltsort deines Freundes ist weiterhin unklar.',
    source: 'Schwester',
    isAvailable: (flags) => flags.investigationStarted,
  },
  {
    id: 'confession-accident-cause',
    text: 'Der Lichtblitz entstand, weil der Meisterdetektiv den äußeren Startmechanismus betätigte, während die Uhr noch im Wartungsbetrieb war. Er wollte nur helfen und hat den Unfall nicht absichtlich verursacht.',
    source: 'Geständnis',
    isAvailable: (flags) => flags.confessionCompleted,
  },
];

/** Clue IDs useful while solving the pickup-list puzzle. */
export const PICKUP_PUZZLE_CLUE_IDS = [
  'mama-before-brother',
  'wirt-two-before-detective',
  'cook-wirt-not-adjacent',
  'cafe-after-cook',
  'cafe-not-second',
] as const;

/** Clue IDs useful while reconstructing the dog route (R1–R4 + track rule). */
export const ROUTE_PUZZLE_CLUE_IDS = [
  'route-r1-direction',
  'route-r2-blocked',
  'route-r3-ribbon-gym',
  'route-r3-ribbon-fountain',
  'route-r4-holzweg',
  'route-no-revisit',
] as const;

export const JOURNAL_QUESTIONS: JournalQuestion[] = [
  {
    id: 'how-arrived',
    text: 'Wie bin ich nach Winterheim gekommen?',
    isAvailable: () => true,
  },
  {
    id: 'why-clock-stopped',
    text: 'Warum steht die Weihnachtsuhr still?',
    isAvailable: () => true,
  },
  {
    id: 'where-is-friend',
    text: 'Wo ist mein Freund?',
    isAvailable: (flags) => flags.learnedMissingBoyfriendAtTower,
  },
  {
    id: 'which-gear-order',
    text: 'Welche Zahnrad-Bestellung braucht Papa?',
    isAvailable: (flags) =>
      flags.postOfficeUnlocked && !flags.gearOrderSolved,
  },
  {
    id: 'where-is-package',
    text: 'Wo ist das Paket mit dem Zahnrad?',
    isAvailable: (flags) =>
      flags.learnedPackageAtPostOffice && !flags.pickupListSolved,
  },
  {
    id: 'who-has-package',
    text: 'Wer hat Paket W-17 abgeholt?',
    isAvailable: (flags) =>
      flags.postOfficeUnlocked && !flags.pickupListSolved,
  },
  {
    id: 'find-detective',
    text: 'Wo finde ich den Meisterdetektiv?',
    isAvailable: (flags) =>
      flags.learnedW17CollectedByDetective && !flags.learnedMissingPackageStory,
  },
  {
    id: 'what-happened-to-package',
    text: 'Was ist mit Paket W-17 passiert?',
    isAvailable: (flags) =>
      flags.learnedMissingPackageStory && !flags.discoveredBiteMarks,
  },
  {
    id: 'gather-more-evidence',
    text: 'Welche Hinweise bringen mich dem verschwundenen Paket näher?',
    isAvailable: (flags) =>
      flags.learnedMissingPackageStory && !flags.packageDeductionSolved,
  },
  {
    id: 'where-did-dog-go',
    text: 'Wohin hat der Hund das verschwundene Paket gebracht?',
    isAvailable: (flags) =>
      flags.packageDeductionSolved && !flags.routeReconstructionSolved,
  },
  {
    id: 'investigate-holzlager',
    text: 'Was findet sich im Holzlager?',
    isAvailable: (flags) =>
      flags.discoveredHolzlagerDestination &&
      !(
        flags.gearW17Taken &&
        flags.familyPhotoTaken &&
        flags.hideoutKeyTaken
      ),
  },
  {
    id: 'bring-gear-to-papa',
    text: 'Wie bringe ich das Zahnrad zu Papa?',
    isAvailable: (flags) =>
      flags.gearW17Taken && !flags.gearHandedToPapa,
  },
  {
    id: 'examine-family-photo',
    text: 'Was verbirgt das gefundene Foto?',
    isAvailable: (flags) =>
      flags.familyPhotoTaken &&
      flags.gearHandedToPapa &&
      !flags.discoveredPhotoEngraving,
  },
  {
    id: 'show-photo-to-papa',
    text: 'Was sagt Papa zu dem Foto?',
    isAvailable: (flags) =>
      flags.discoveredPhotoEngraving && !flags.photoShownToPapa,
  },
  {
    id: 'ask-schwester-about-photo',
    text: 'Was weiß meine Schwester über das geheimnisvolle Foto?',
    isAvailable: (flags) =>
      flags.chapter2TransitionSeen && !flags.photoShownToSchwester,
  },
  {
    id: 'investigate-secret-plan',
    text: 'Was haben die Dorfbewohner heimlich geplant?',
    isAvailable: (flags) => flags.photoShownToSchwester,
  },
];

export function hasCompletedChapter1MamaTopics(flags: ProgressFlags): boolean {
  return (
    flags.learnedMysteriousFlash &&
    flags.learnedFatherInvestigatesClock &&
    flags.learnedMissingBoyfriendAtTower
  );
}

export function getJournalObjective(flags: ProgressFlags): string {
  if (!hasCompletedChapter1MamaTopics(flags)) {
    if (!flags.mamaIntroCompleted) {
      return 'Besuche Mama in der Weihnachtsbäckerei.';
    }

    return 'Sprich mit Mama über die Weihnachtsuhr und das Verschwinden von Flo.';
  }

  if (!flags.workshopUnlocked) {
    return 'Besuche Papa in seiner Uhrmacherwerkstatt.';
  }

  if (!flags.postOfficeUnlocked) {
    return 'Sprich mit Papa über die Weihnachtsuhr und das fehlende Zahnrad.';
  }

  if (flags.gearOrderSolved && flags.pickupListSolved) {
    if (flags.chapter2TransitionSeen) {
      if (flags.chapter3TransitionSeen) {
        if (flags.chapter4TransitionSeen) {
          if (flags.gameCompleted) {
            return '';
          }

          if (flags.farewellCompleted) {
            return 'Verlasse Winterheim gemeinsam mit deinem Schatz.';
          }

          if (flags.midnightSequenceCompleted || flags.midnightReached) {
            return 'Bleib im Glockenturm.';
          }

          if (flags.fifthSocketRevelationCompleted) {
            return 'Lass die Zeit weiterlaufen.';
          }

          if (flags.rhythmDialogueCompleted) {
            return 'Finde heraus, welche Aufgabe die fünfte Fassung hat.';
          }

          if (flags.memorySocketDialogueCompleted) {
            return 'Synchronisiere das Taktwerk.';
          }

          if (flags.clockTowerReunionCompleted) {
            return 'Untersuche das Uhrwerk und setze die vier Erinnerungsstücke ein.';
          }

          return 'Betritt den Glockenturm.';
        }

        if (flags.investigationStarted) {
          if (flags.confessionCompleted) {
            if (
              flags.chapter4ClosingPending ||
              flags.chapter4TransitionPending
            ) {
              return 'Kehre zum Glockenturm zurück.';
            }

            if (
              flags.emergencyReleaseSolved &&
              !flags.discoveredLoveEngraving
            ) {
              if (flags.woodenHeartAssembled) {
                return 'Untersuche die Gravur des Holzherzens genauer.';
              }

              if (flags.leftHeartHalfTaken && flags.rightHeartHalfTaken) {
                return 'Setze die beiden Holzhälften zusammen.';
              }

              return 'Finde die fehlenden Teile des Holzherzens.';
            }

            if (flags.emergencyReleaseSolved) {
              return 'Kehre zum Glockenturm zurück.';
            }

            if (flags.emergencyReleaseCrankTaken) {
              return 'Entriegle den Glockenturm.';
            }

            return 'Besprich mit Papa, wie sich die Sicherheitsabschaltung rückgängig machen lässt.';
          }

          return 'Untersuche den Lichtblitz. Sammle Hinweise und überprüfe die Aussagen der Dorfbewohner.';
        }

        return 'Sprich mit deiner Schwester über die Wahrheit hinter Winterheim.';
      }

      if (flags.winterheimRevelationCompleted) {
        if (!flags.discoveredFriendshipEngraving) {
          if (flags.friendshipMemoryTaken) {
            return 'Untersuche die Gravur der Weizengläser genauer.';
          }

          return 'Suche nach dem zweiten Erinnerungsstück. Vielleicht ist dem Wirt nach dem Lichtblitz etwas aufgefallen.';
        }

        if (!flags.experienceMemoryTaken) {
          return 'Untersuche den Schubladenschrank im geheimen Vorbereitungsraum.';
        }

        if (!flags.discoveredExperienceEngraving) {
          return 'Untersuche die Gravur des kleinen Abenteuerbuchs.';
        }

        return 'Finde heraus, was die Dorfbewohner heimlich geplant haben.';
      }

      if (flags.contactPlatePuzzleSolved) {
        return 'Lies die verborgene Nachricht im magischen Bildbetrachter.';
      }

      if (flags.photoShownToSchwester) {
        return 'Finde heraus, was die Dorfbewohner heimlich geplant haben.';
      }

      return 'Sprich mit deiner Schwester über das geheimnisvolle Foto.';
    }

    if (flags.discoveredPhotoEngraving && !flags.photoShownToPapa) {
      return 'Zeige Papa das Foto.';
    }

    if (flags.gearHandedToPapa) {
      if (
        !flags.gearW17Taken ||
        !flags.familyPhotoTaken ||
        !flags.hideoutKeyTaken
      ) {
        return 'Finde die übrigen Fundstücke im Holzlager.';
      }

      return 'Untersuche das gefundene Foto genauer.';
    }

    if (
      flags.gearW17Taken &&
      flags.familyPhotoTaken &&
      flags.hideoutKeyTaken
    ) {
      return 'Bringe das Zahnrad zu Papa.';
    }

    if (flags.dogDistracted) {
      return 'Untersuche die Fundstücke im Holzlager.';
    }

    if (flags.enteredWoodStorage) {
      return 'Lenke den Hund ab, um an seine gesammelten Schätze zu gelangen.';
    }

    if (flags.routeReconstructionSolved) {
      return 'Untersuche das Holzlager.';
    }

    if (flags.packageDeductionSolved) {
      return 'Tippe in der Meisterdetektei auf die Dorfkarte auf dem Schreibtisch, um die Spur zu rekonstruieren.';
    }

    if (flags.learnedMissingPackageStory) {
      return 'Untersuche das verschwundene Paket und sammle Hinweise.';
    }

    return 'Sprich mit dem Meisterdetektiv über Paket W-17.';
  }

  if (!flags.gearOrderSolved && !flags.pickupListSolved) {
    return 'Finde die passende Zahnrad-Bestellung und kläre die Abholliste im Postamt.';
  }

  if (!flags.gearOrderSolved) {
    return 'Finde die passende Zahnrad-Bestellung für Papas Diagnosemechanismus.';
  }

  return 'Kläre im Postamt, wer Paket W-17 abgeholt hat.';
}

export function getPickupPuzzleClues(
  flags: ProgressFlags,
): Array<{ id: string; text: string; source: string }> {
  return JOURNAL_CLUES.filter(
    (clue) =>
      (PICKUP_PUZZLE_CLUE_IDS as readonly string[]).includes(clue.id) &&
      clue.isAvailable(flags),
  ).map((clue) => ({
    id: clue.id,
    text: clue.getText?.(flags) ?? clue.text,
    source: clue.source,
  }));
}

export function getRoutePuzzleClues(
  flags: ProgressFlags,
): Array<{ id: string; text: string; source: string }> {
  return JOURNAL_CLUES.filter(
    (clue) =>
      (ROUTE_PUZZLE_CLUE_IDS as readonly string[]).includes(clue.id) &&
      clue.isAvailable(flags),
  ).map((clue) => ({
    id: clue.id,
    text: clue.getText?.(flags) ?? clue.text,
    source: clue.source,
  }));
}

function buildClockTowerNoteClues(
  discoveredNotes: readonly ClockTowerNoteId[],
): Array<{ id: string; text: string; source: string }> {
  return discoveredNotes.map((noteId) => {
    const meta = CLOCK_TOWER_NOTES[noteId];
    const document = DOCUMENTS[meta.documentId];
    return {
      id: noteId,
      text: `${meta.title}\n\n${document.body}`,
      source: meta.source,
    };
  });
}

export function getJournalContent(
  chapter: number,
  flags: ProgressFlags,
  discoveredEvidence: readonly DiscoveredInvestigationEvidence[] = [],
  discoveredDocuments: readonly InvestigationDocumentId[] = [],
  discoveredClockTowerNotes: readonly ClockTowerNoteId[] = [],
): JournalContent {
  const safeChapter = chapter >= 2 ? chapter : 1;

  const clues = [
    ...JOURNAL_CLUES.filter((clue) => clue.isAvailable(flags)).map((clue) => ({
      id: clue.id,
      text: clue.getText?.(flags) ?? clue.text,
      source: clue.source,
    })),
    ...buildClockTowerNoteClues(discoveredClockTowerNotes),
  ];

  return {
    chapter: safeChapter,
    chapterTitle: CHAPTER_TITLES[safeChapter] ?? `Kapitel ${safeChapter}`,
    clues,
    questions: JOURNAL_QUESTIONS.filter((question) =>
      question.isAvailable(flags),
    ).map((question) => ({
      id: question.id,
      text: question.text,
    })),
    objective: getJournalObjective(flags),
    investigationCase: flags.investigationStarted
      ? buildLightFlashCase(discoveredEvidence, discoveredDocuments)
      : null,
    developmentNote:
      import.meta.env.DEV && flags.investigationStarted
        ? 'Entwicklungsstand: D2.2 – Ermittlungsdokumente und Rohdaten.'
        : import.meta.env.DEV && flags.chapter3TransitionSeen
          ? 'Entwicklungsstand: Kapitel 4 – Schwester über Winterheim sprechen.'
          : import.meta.env.DEV && flags.photoShownToSchwester
            ? 'Entwicklungsstand: C1.1 – Aktenschrank / Briefhälften.'
            : import.meta.env.DEV && flags.chapter2TransitionSeen
              ? 'Entwicklungsstand: Kapitel 3 – Schwester über das Foto sprechen.'
              : import.meta.env.DEV && flags.photoShownToPapa
                ? 'Entwicklungsstand: Kapitel-2-Übergang ausstehend.'
                : import.meta.env.DEV && flags.gearHandedToPapa
                  ? 'Entwicklungsstand: Foto-Gravur / Papa-Gespräch.'
                  : import.meta.env.DEV &&
                      flags.gearW17Taken &&
                      flags.familyPhotoTaken &&
                      flags.hideoutKeyTaken
                    ? 'Entwicklungsstand: Zahnrad an Papa übergeben.'
                    : import.meta.env.DEV && flags.enteredWoodStorage
                      ? 'Entwicklungsstand: Holzlager aktiv.'
                      : import.meta.env.DEV && flags.routeReconstructionSolved
                        ? 'Entwicklungsstand: Holzlager freigeschaltet.'
                        : import.meta.env.DEV && flags.packageDeductionSolved
                          ? 'Entwicklungsstand: Routenrekonstruktion aktiv.'
                          : import.meta.env.DEV &&
                              flags.learnedMissingPackageStory
                            ? 'Entwicklungsstand: Deduktion aktiv; Hideout folgt später.'
                            : null,
  };
}
