import {
  formatEvidenceChainLabel,
  getDeductionCase,
  getPreferredValidChain,
} from './deduction';
import type { ProgressFlags } from '../game/types';
import type { DiscoveredInvestigationEvidence } from './investigationEvidence';
import type { RawTimeRecordId } from './investigationDocuments';
import { buildTimelineSolutionHint } from './timelineReconstruction';
import { buildTechnicalReconstructionHints } from './technicalReconstruction';
import {
  areAllMemoriesInstalled,
  type InstalledMemories,
} from './christmasClock';

export type HintGroupId =
  | 'find-key'
  | 'unlock-drawer'
  | 'solve-symbol-lock'
  | 'activate-village'
  | 'solve-door-lock'
  | 'leave-cabin'
  | 'visit-mama'
  | 'visit-papa'
  | 'identify-gear-order'
  | 'solve-pickup-list'
  | 'talk-to-detective'
  | 'investigate-evidence'
  | 'ask-bruder'
  | 'present-package-theory'
  | 'reconstruct-dog-route'
  | 'distract-hideout-dog'
  | 'collect-hideout-finds'
  | 'bring-gear-to-papa'
  | 'examine-family-photo'
  | 'show-photo-to-papa'
  | 'talk-to-schwester-photo'
  | 'retrieve-glass-slide'
  | 'apply-brass-stencil'
  | 'solve-tavern-symbol-lock'
  | 'solve-contact-plate-puzzle'
  | 'read-winterheim-message'
  | 'collect-friendship-memory'
  | 'examine-friendship-engraving'
  | 'collect-experience-memory'
  | 'examine-experience-engraving'
  | 'reconstruct-clock-offsets'
  | 'reconstruct-timeline'
  | 'reconstruct-technical'
  | 'solve-light-flash-case'
  | 'solve-emergency-release'
  | 'install-memory-sockets'
  | 'complete-memory-socket-dialogue'
  | 'examine-rhythm-mechanism'
  | 'complete-rhythm-dialogue'
  | 'solve-fifth-socket'
  | 'complete-fifth-socket-revelation'
  | 'start-clock-time'
  | 'complete-midnight-sequence'
  | 'remain-in-clock-tower'
  | 'complete-farewell-sequence'
  | 'leave-winterheim-with-partner';

export type HintGroup = {
  id: HintGroupId;
  title: string;
  hints: [string, string, string];
};

export const HINT_GROUPS: Record<HintGroupId, HintGroup> = {
  'find-key': {
    id: 'find-key',
    title: 'Finde den Schlüssel',
    hints: [
      'Vielleicht hat dir jemand eine Nachricht hinterlassen.',
      'Auf dem Tisch liegt ein Brief. Darin findest du einen Hinweis.',
      'Untersuche die Winterjacke und nimm den Schlüssel aus der Tasche.',
    ],
  },
  'unlock-drawer': {
    id: 'unlock-drawer',
    title: 'Öffne die Schublade',
    hints: [
      'Der Schlüssel ist vermutlich für ein kleineres Schloss gedacht.',
      'Schau dir den Schreibtisch genauer an.',
      'Wähle den Schlüssel aus und tippe auf den Schreibtisch.',
    ],
  },
  'solve-symbol-lock': {
    id: 'solve-symbol-lock',
    title: 'Löse das Symbolschloss',
    hints: [
      'Der Rätselzettel in der Schublade hilft dir bei der Holztruhe.',
      'Tanne und Stern müssen nebeneinanderstehen. Die Kerze darf nicht außen stehen.',
      'Die Reihenfolge lautet: Tanne, Stern, Kerze, Glocke.',
    ],
  },
  'activate-village': {
    id: 'activate-village',
    title: 'Aktiviere das Miniaturdorf',
    hints: [
      'In der geöffneten Truhe liegt noch etwas Nützliches.',
      'Die Kurbel könnte zu einer mechanischen Vorrichtung passen.',
      'Nimm die Kurbel auf und benutze sie am Miniaturdorf.',
    ],
  },
  'solve-door-lock': {
    id: 'solve-door-lock',
    title: 'Öffne die Tür',
    hints: [
      'Hast du die Wegbeschreibung aus der Truhe gelesen?',
      'Beginne bei der Starthütte. Folge dem Weg über Bäckerei, Postamt und Glockenturm.',
      'Der Türcode lautet 472.',
    ],
  },
  'leave-cabin': {
    id: 'leave-cabin',
    title: 'Verlasse die Hütte',
    hints: [
      'Das Zahlenschloss ist bereits geöffnet.',
      'Untersuche noch einmal die Eingangstür.',
      'Wähle „Hütte verlassen“.',
    ],
  },
  'visit-mama': {
    id: 'visit-mama',
    title: 'Sprich mit Mama',
    hints: [
      'Jemand in der Bäckerei könnte mehr über Winterheim wissen.',
      'Sprich mit Mama über die Uhr und über deinen Freund.',
      'Betritt die Weihnachtsbäckerei und frage Mama nach der Uhr und deinem Freund.',
    ],
  },
  'visit-papa': {
    id: 'visit-papa',
    title: 'Finde Papa',
    hints: [
      'Mama hat erwähnt, dass Papa die Uhr untersucht.',
      'In der Werkstatt erklärt Papa die stehen gebliebene Uhr und das fehlende Zahnrad.',
      'Geh in die Uhrmacherwerkstatt und sprich mit Papa über die Weihnachtsuhr und das fehlende Zahnrad.',
    ],
  },
  'identify-gear-order': {
    id: 'identify-gear-order',
    title: 'Finde die richtige Bestellung',
    hints: [
      'Schau dir an, wie die Zahnräder miteinander verbunden sind. Nicht jedes Zahnrad treibt das nächste direkt an.',
      'Die gemeinsame Welle dreht sich viermal. Das 18er-Zahnrad bewegt dabei 72 Zähne. Achte auf das Material und den Storno-Vermerk.',
      '72 Zähne bei drei Umdrehungen ergeben 24 Zähne. Quadratische Welle, Messing, nicht storniert: Bestellung W-17.',
    ],
  },
  'solve-pickup-list': {
    id: 'solve-pickup-list',
    title: 'Ordne die Abholliste',
    hints: [
      'Sammle Aussagen und Notizen im Postamt. Das optionale Raster hilft dir, Möglichkeiten auszuschließen.',
      'Mama und Bruder stehen direkt hintereinander. Zwischen Wirt und Meisterdetektiv liegen genau zwei Personen – der Wirt war früher da.',
      'Die Reihenfolge lautet: Wirt, Mama, Bruder, Meisterdetektiv, Köchin, Cafébesitzerin. Paket W-17 holte der Meisterdetektiv ab.',
    ],
  },
  'talk-to-detective': {
    id: 'talk-to-detective',
    title: 'Sprich mit dem Meisterdetektiv',
    hints: [
      'Wer W-17 abgeholt hat, könnte wissen, wo das Paket jetzt ist.',
      'Die Meisterdetektei ist auf der Karte freigeschaltet.',
      'Geh in die Meisterdetektei und frage den Meisterdetektiv nach Paket W-17.',
    ],
  },
  'investigate-evidence': {
    id: 'investigate-evidence',
    title: 'Untersuche die Spuren',
    hints: [
      'In der Detektei liegen physische Hinweise bereit. Manche Details braucht man genauer.',
      'Nimm die Lupe mit und schau dir das Verpackungspapier noch einmal an. Am Ermittlungsbrett hängen Fotos.',
      'Wähle die Lupe im Inventar und tippe auf das Verpackungspapier. Schau dir außerdem den Schuhabdruck am Brett an.',
    ],
  },
  'ask-bruder': {
    id: 'ask-bruder',
    title: 'Frag deinen Bruder',
    hints: [
      'Jemand war in der Nähe des Dorfplatzes, als das Paket verschwand.',
      'Dein Bruder trainiert im Fitnessstudio und beobachtet gern nebenbei.',
      'Geh ins Fitnessstudio und frage ihn, was er am Dorfplatz gesehen hat.',
    ],
  },
  'present-package-theory': {
    id: 'present-package-theory',
    title: 'Präsentiere eine Theorie',
    hints: [
      'Nicht jeder Hinweis ist gleich wichtig. Trenne greifbare Spuren von bloßer Spekulation.',
      'Verbinde das Paket entweder mit den tierischen Spuren – oder mit dem beobachteten Band.',
      // Level 3 filled dynamically in getActiveHintGroup.
      'Der Hund. Eine gültige Beweiskette reicht.',
    ],
  },
  'reconstruct-dog-route': {
    id: 'reconstruct-dog-route',
    title: 'Rekonstruiere die Spur',
    hints: [
      'Nicht nur die besuchten Orte sind wichtig, sondern auch die Reihenfolge, in der der Hund diese passiert hat. Außerdem ist nicht jeder eingezeichnete Weg passierbar.',
      'Das Fitnessstudio muss vor dem Brunnen besucht worden sein. Berücksichtige außerdem die Laufrichtung an der Postkreuzung.',
      'Die korrekte Route lautet: Bank → Laternengasse → Fitnessstudio → Postkreuzung → Brunnen → Holzweg → Holzlager.',
    ],
  },
  'distract-hideout-dog': {
    id: 'distract-hideout-dog',
    title: 'Lenke den Hund ab',
    hints: [
      'Der Hund lässt seine Schätze nicht einfach so. Vielleicht hilft etwas, das er noch mehr mag.',
      'Ein Leckerli von Mama, sein Spielzeug am Dorfplatz oder die Leine aus dem Fitnessstudio könnten ihn ablenken.',
      'Wähle Leckerli, Spielzeug oder Leine aus und tippe auf den Hund.',
    ],
  },
  'collect-hideout-finds': {
    id: 'collect-hideout-finds',
    title: 'Untersuche die Fundstücke',
    hints: [
      'Die Decke des Hundes birgt mehr als nur Komfort.',
      'Paket, Bilderrahmen und Schlüssel lassen sich einzeln mitnehmen.',
      'Nimm Zahnrad W-17, das Familienfoto und den alten Schlüssel aus dem Holzlager.',
    ],
  },
  'bring-gear-to-papa': {
    id: 'bring-gear-to-papa',
    title: 'Bringe das Zahnrad zu Papa',
    hints: [
      'Das Zahnrad gehört in Papas Werkstatt, nicht in deine Tasche.',
      'Papa prüft Teile am liebsten selbst – und zwar persönlich.',
      'Wähle Zahnrad W-17 aus und tippe auf Papa in der Uhrmacherwerkstatt.',
    ],
  },
  'examine-family-photo': {
    id: 'examine-family-photo',
    title: 'Untersuche das Foto genauer',
    hints: [
      'Am Rahmen gibt es mehr zu sehen als nur die Vorderseite.',
      'Eine winzige Gravur lässt sich mit bloßem Auge kaum lesen.',
      'Kombiniere die Lupe mit dem Familienfoto im Inventar – oder betrachte den Rahmen und setze die Lupe ein.',
    ],
  },
  'show-photo-to-papa': {
    id: 'show-photo-to-papa',
    title: 'Zeige Papa das Foto',
    hints: [
      'Papa reagiert merkwürdig auf Dinge, die „eigentlich nicht dort sein“ sollten.',
      'Das gravierte Foto gehört in seine Hände – zumindest kurz.',
      'Wähle das Familienfoto aus und tippe auf Papa in der Werkstatt.',
    ],
  },
  'talk-to-schwester-photo': {
    id: 'talk-to-schwester-photo',
    title: 'Sprich mit deiner Schwester',
    hints: [
      'Papa hat dich nicht ohne Grund zur Schwester geschickt.',
      'Diesmal geht es nicht um Pakete.',
      'Weitere Gespräche folgen in Kapitel 3.',
    ],
  },
  'retrieve-glass-slide': {
    id: 'retrieve-glass-slide',
    title: 'Die Bodenspalte',
    hints: [
      'Der Rahmen der Glasbildplatte besteht aus Metall. Vielleicht hilft dir diese Eigenschaft weiter.',
      'Ein Magnet könnte den Rahmen anziehen. Allerdings musst du damit tief genug in die Spalte gelangen.',
      'Kombiniere den Magneten mit der Schnur und benutze den Magneten an der Schnur auf der Bodenspalte. Den Magneten findest du in der Uhrmacherwerkstatt, die Schnur im Postamt.',
    ],
  },
  'apply-brass-stencil': {
    id: 'apply-brass-stencil',
    title: 'Schablone und Bauplan',
    hints: [
      'Die Messingschablone und der Bauplan scheinen dieselbe Form zu haben.',
      'Lege die Schablone auf den Bauplan. Der entschlüsselte Brief verrät dir, wie du sie ausrichten musst.',
      'Richte die Spitze der Schablone nach Norden aus. Lies die Ablageorte in der Reihenfolge aus dem Brief ab und suche ihre Symbole auf dem Lieferzettel.',
    ],
  },
  'solve-tavern-symbol-lock': {
    id: 'solve-tavern-symbol-lock',
    title: 'Symbolschloss im Gasthaus',
    hints: [
      'Für die fünf Symbolräder brauchst du eine bestimmte Reihenfolge. Vielleicht helfen dir die Unterlagen der geheimen Treffen.',
      'Der Bauplan, die Messingschablone und der Lieferzettel gehören zusammen. Der entschlüsselte Brief erklärt, wie du sie verwenden musst.',
      'Richte die Spitze der Schablone auf dem Bauplan nach Norden aus. Lies die Ablageorte in der Reihenfolge D – B – E – A – C ab und übersetze sie mithilfe des Lieferzettels in Symbole.',
    ],
  },
  'solve-contact-plate-puzzle': {
    id: 'solve-contact-plate-puzzle',
    title: 'Kontaktplatten im Bildbetrachter',
    hints: [
      'Achte auf die Kontaktsymbole an den Kanten der Bildplatten. Benachbarte Platten benötigen dasselbe Symbol.',
      'Beginne mit den Eckplatten. Sie besitzen zwei leere Außenkanten. Die vier Randplatten haben jeweils eine leere Außenkante.',
      'Das Fenster gehört nach oben links, das Haus direkt daneben. Nutze diese beiden Positionen als Ausgangspunkt und ergänze die passenden Randplatten.',
    ],
  },
  'read-winterheim-message': {
    id: 'read-winterheim-message',
    title: 'Verborgene Nachricht',
    hints: [
      'Im Bildbetrachter ist etwas Neues sichtbar geworden.',
      'Untersuche den Bildbetrachter und lies die verborgene Nachricht.',
      'Wähle „Nachricht lesen“ und tippe danach auf „Weiter“.',
    ],
  },
  'collect-friendship-memory': {
    id: 'collect-friendship-memory',
    title: 'Zweites Erinnerungsstück',
    hints: [
      'Jemand im Gasthaus könnte nach dem Lichtblitz etwas Besonderes gefunden haben.',
      'Sprich mit dem Wirt über den merkwürdigen Fund.',
      'Nimm die beiden kleinen Weizengläser vom Wirt entgegen.',
    ],
  },
  'examine-friendship-engraving': {
    id: 'examine-friendship-engraving',
    title: 'Gravur der Weizengläser',
    hints: [
      'Am Holzsockel der Weizengläser ist eine winzige Schrift zu erahnen.',
      'Die Lupe hilft bei Gravuren, die mit bloßem Auge kaum lesbar sind.',
      'Wähle die Lupe und untersuche die Weizengläser.',
    ],
  },
  'collect-experience-memory': {
    id: 'collect-experience-memory',
    title: 'Schubladenschrank',
    hints: [
      'Im geheimen Vorbereitungsraum steht noch ein Schrank mit vielen Schubladen.',
      'Eine der Schubladen steht ein kleines Stück offen.',
      'Öffne die Schublade und nimm das kleine Abenteuerbuch mit.',
    ],
  },
  'examine-experience-engraving': {
    id: 'examine-experience-engraving',
    title: 'Gravur des Abenteuerbuchs',
    hints: [
      'Auf dem Einband des Abenteuerbuchs ist eine winzige Gravur zu erkennen.',
      'Die Lupe hilft bei Gravuren, die mit bloßem Auge kaum lesbar sind.',
      'Wähle die Lupe und untersuche das kleine Abenteuerbuch.',
    ],
  },
  'reconstruct-clock-offsets': {
    id: 'reconstruct-clock-offsets',
    title: 'Uhrabweichungen rekonstruieren',
    hints: [
      'Vergleiche Ereignisse, die an zwei Orten gleichzeitig dokumentiert wurden.',
      'Die Postuhr geht vier Minuten vor. Vergleiche danach das Telefonat mit dem Café und die Reservierung.',
      'Postamt +4, Café −2, Fitnessstudio +1 Minute.',
    ],
  },
  'reconstruct-timeline': {
    id: 'reconstruct-timeline',
    title: 'Zeitleiste rekonstruieren',
    hints: [
      'Ziehe die Abweichung der jeweiligen Uhr von der notierten Uhrzeit ab.',
      'Eine vorgehende Postuhr kann schon Mitternacht anzeigen, obwohl es noch davor ist. 00:02 minus vier Minuten ergibt 23:58.',
      'Ordne den entdeckten Ereignissen die korrigierten Referenzzeiten zu.',
    ],
  },
  'reconstruct-technical': {
    id: 'reconstruct-technical',
    title: 'Technische Rekonstruktion',
    hints: [
      'Welche Impulsart kann überhaupt eine Sicherheitsabschaltung auslösen?',
      'Vergleiche die neutrale Lastanzeige mit den Regeln für die Sperrklinke. Betrachte anschließend H und K gemeinsam.',
      'Wartungsbetrieb, äußerer Wartungskasten, Startimpuls, frei bewegliches Hauptgetriebe.',
    ],
  },
  'solve-light-flash-case': {
    id: 'solve-light-flash-case',
    title: 'Der Fall des Lichtblitzes',
    hints: [
      'Weißt du bereits, was genau den Lichtblitz ausgelöst hat?',
      'Der Besitzer eines Gegenstands muss nicht zwangsläufig derjenige sein, der ihn benutzt hat. Lassen sich die Bruchstellen vergleichen?',
      // Level 3 filled dynamically on explicit request.
      'Vergleiche Gelegenheit, Schlüsselzugang und die physischen Spuren.',
    ],
  },
  'solve-emergency-release': {
    id: 'solve-emergency-release',
    title: 'Notentriegelung',
    hints: [
      'Die Auswirkungen mehrerer Drehungen lassen sich addieren. Eine vollständige Umdrehung mit sechs Schritten verändert die Endpositionen nicht.',
      'Vom Ausgangszustand aus: D einmal links und C einmal links. Überlege dann, welche zwei Räder noch gedreht werden müssen. Wenn du bereits gedreht hast, kannst du freiwillig auf den Ausgangszustand zurücksetzen.',
      'Ab Ausgangszustand: D einmal links, C einmal links, B dreimal links, A dreimal links.',
    ],
  },
  'install-memory-sockets': {
    id: 'install-memory-sockets',
    title: 'Erinnerungsfassungen',
    hints: [
      'Die Gravuren verbinden die Gegenstände mit den Fassungen.',
      'Die römischen Zahlen auf den Erinnerungsstücken entsprechen den Zahlen an der Uhr.',
      'Familienfoto: I. Zwei kleine Weizengläser: II. Kleines Abenteuerbuch: III. Holzherz: IV.',
    ],
  },
  'complete-memory-socket-dialogue': {
    id: 'complete-memory-socket-dialogue',
    title: 'Zurück zum Uhrwerk',
    hints: [
      'Die vier Erinnerungen sitzen fest. Kehre zum großen Uhrwerk zurück.',
      'Im Glockenturm wartet noch etwas am Mechanismus der Weihnachtsuhr.',
      'Tippe erneut auf das große Uhrwerk im Glockenturm.',
    ],
  },
  'examine-rhythm-mechanism': {
    id: 'examine-rhythm-mechanism',
    title: 'Taktwerk',
    hints: [
      'Beginne mit Freundschaft. Der längste Impulsabstand lässt nur wenige Positionen zu, wenn Familie bereits Takt 1 und 3 belegt.',
      'Freundschaft muss auf Takt 4 und Takt 8 liegen.',
      'Familie: 1; Freundschaft: 4; Erlebnisse: 2; Liebe: 6.',
    ],
  },
  'complete-rhythm-dialogue': {
    id: 'complete-rhythm-dialogue',
    title: 'Zurück zum Uhrwerk',
    hints: [
      'Das Taktwerk ist synchronisiert. Kehre zum Glockenturm zurück.',
      'Im Glockenturm wartet noch etwas am Mechanismus.',
      'Tippe erneut auf das große Uhrwerk im Glockenturm.',
    ],
  },
  'solve-fifth-socket': {
    id: 'solve-fifth-socket',
    title: 'Fünfte Fassung',
    hints: [
      'Die fünfte Fassung ist anders aufgebaut als die ersten vier.',
      'Was noch nicht geschehen ist, kann nicht als Erinnerung gespeichert werden. Der Freilauf führt die Energie weiter, statt sie zurückzuführen.',
      'Lass Fassung V leer, stelle den Hebel auf Freilauf und überprüfe die Einstellung.',
    ],
  },
  'complete-fifth-socket-revelation': {
    id: 'complete-fifth-socket-revelation',
    title: 'Zurück zum Uhrwerk',
    hints: [
      'Die Einstellung am Freilauf ist bestätigt. Kehre zum Glockenturm zurück.',
      'Im Glockenturm wartet noch ein Gespräch am Mechanismus.',
      'Tippe erneut auf das große Uhrwerk oder die fünfte Fassung.',
    ],
  },
  'start-clock-time': {
    id: 'start-clock-time',
    title: 'Zeit weiterlaufen lassen',
    hints: [
      'Die fünfte Fassung bleibt leer. Die Uhr ist bereit.',
      'Öffne die Weihnachtsuhr und lass die Zeit weiterlaufen.',
      'Tippe in der Weihnachtsuhr auf „Die Zeit weiterlaufen lassen“.',
    ],
  },
  'complete-midnight-sequence': {
    id: 'complete-midnight-sequence',
    title: 'Mitternacht',
    hints: [
      'Die Uhr hat Mitternacht erreicht. Bleib im Glockenturm.',
      'Im Glockenturm wartet noch der Moment der Mitternacht.',
      'Tippe erneut auf das große Uhrwerk, falls die Sequenz unterbrochen wurde.',
    ],
  },
  'remain-in-clock-tower': {
    id: 'remain-in-clock-tower',
    title: 'Im Glockenturm bleiben',
    hints: [
      'Die Zeit läuft wieder. Bleib im Glockenturm.',
      'Untersuche das restaurierte Uhrwerk und warte auf das, was als Nächstes kommt.',
      'Verlasse den Glockenturm noch nicht.',
    ],
  },
  'complete-farewell-sequence': {
    id: 'complete-farewell-sequence',
    title: 'Abschied im Glockenturm',
    hints: [
      'Mitternacht ist da. Im Glockenturm versammeln sich alle zum Abschied.',
      'Der Abschied läuft im Glockenturm weiter. Tippe auf Weiter.',
      'Tippe erneut auf das große Uhrwerk, falls die Sequenz unterbrochen wurde.',
    ],
  },
  'leave-winterheim-with-partner': {
    id: 'leave-winterheim-with-partner',
    title: 'Winterheim verlassen',
    hints: [
      'Die Schneekugel verbindet Winterheim mit der Welt außerhalb.',
      'Auf dem Arbeitstisch im Glockenturm steht die Schneekugel.',
      'Untersuche die Schneekugel und wähle „Winterheim verlassen“.',
    ],
  },
};

function buildLightFlashCaseHints(flags: ProgressFlags): [string, string, string] {
  const unfinishedReconstruction =
    !flags.clockOffsetPuzzleSolved ||
    !flags.timelinePuzzleSolved ||
    !flags.technicalReconstructionSolved;

  const stage1 = unfinishedReconstruction
    ? 'Schließe zuerst die zeitliche und technische Rekonstruktion ab. Weißt du bereits, was genau den Lichtblitz ausgelöst hat?'
    : 'Weißt du bereits, was genau den Lichtblitz ausgelöst hat? Überprüfe Gelegenheit, Zugang und physische Spuren gemeinsam.';

  const stage2 =
    'Der Besitzer eines Gegenstands muss nicht zwangsläufig derjenige sein, der ihn benutzt hat. Lassen sich die Bruchstellen vergleichen? Überprüfe auch, wo die Person zum tatsächlichen Unfallzeitpunkt war.';

  return [stage1, stage2, buildLightFlashSolutionHint()];
}

function buildLightFlashSolutionHint(): string {
  return [
    'Der Meisterdetektiv hat den äußeren Startmechanismus betätigt, während die Uhr im Wartungsbetrieb war.',
    'Eine gültige Argumentation verbindet zum Beispiel: seinen Caféabgang und die Gestalt am Wartungskasten (Gelegenheit),',
    'die Ausleihe von W-03 (Zugang), die technische Unfallursache (äußerer Startimpuls),',
    'sowie den passenden Bruchvergleich und die beschädigte Rückgabe (Verbindung).',
    'Quellen findest du unter anderem im Café, am Wartungskasten, im Ausleihbuch und in der technischen Rekonstruktion.',
  ].join(' ');
}

function buildPackageTheoryHints(flags: ProgressFlags): [string, string, string] {
  const caseDef = getDeductionCase('missing-package');
  const chain = getPreferredValidChain(caseDef, flags);
  const chainLabel = formatEvidenceChainLabel(caseDef, chain);

  return [
    'Nicht jeder Hinweis ist gleich wichtig. Trenne greifbare Spuren von bloßer Spekulation.',
    'Verbinde das Paket entweder mit den tierischen Spuren – oder mit dem beobachteten Band.',
    `Der Hund. Eine vollständige Kette lautet: ${chainLabel}.`,
  ];
}

/**
 * Earliest incomplete step. After chapter 1, workshop and post-office puzzles
 * are independent; scene context prefers the matching hint group.
 */
export function getActiveHintGroupId(
  flags: ProgressFlags,
  sceneId?: string,
  options?: {
    investigationEvidence?: readonly DiscoveredInvestigationEvidence[];
    installedMemories?: InstalledMemories;
  },
): HintGroupId | null {
  if (!flags.cabinCompleted) {
    if (!flags.brassKeyTaken) {
      return 'find-key';
    }

    if (!flags.deskUnlocked) {
      return 'unlock-drawer';
    }

    if (!flags.chestSolved) {
      return 'solve-symbol-lock';
    }

    if (!flags.villageActivated) {
      return 'activate-village';
    }

    if (!flags.doorUnlocked) {
      return 'solve-door-lock';
    }

    return 'leave-cabin';
  }

  const mamaTopicsDone =
    flags.learnedMysteriousFlash &&
    flags.learnedFatherInvestigatesClock &&
    flags.learnedMissingBoyfriendAtTower;

  if (!mamaTopicsDone) {
    return 'visit-mama';
  }

  if (
    !flags.workshopUnlocked ||
    !flags.papaIntroCompleted ||
    !flags.postOfficeUnlocked
  ) {
    return 'visit-papa';
  }

  const needGear = !flags.gearOrderSolved;
  const needPickup = !flags.pickupListSolved;

  if (needGear && needPickup) {
    if (sceneId === 'post-office') {
      return 'solve-pickup-list';
    }

    return 'identify-gear-order';
  }

  if (needGear) {
    return 'identify-gear-order';
  }

  if (needPickup) {
    return 'solve-pickup-list';
  }

  if (!flags.learnedMissingPackageStory) {
    return 'talk-to-detective';
  }

  if (!flags.packageDeductionSolved) {
    if (sceneId === 'gym' && !flags.learnedBruderWitness) {
      return 'ask-bruder';
    }

    if (
      sceneId === 'detective-office' &&
      (!flags.discoveredBiteMarks || !flags.discoveredHumanFootprint)
    ) {
      return 'investigate-evidence';
    }

    if (sceneId === 'village-square' && !flags.discoveredTrailPawPrints) {
      return 'investigate-evidence';
    }

    if (
      sceneId === 'bakery' &&
      !flags.discoveredDogReferencePrints
    ) {
      return 'investigate-evidence';
    }

    return 'present-package-theory';
  }

  if (!flags.routeReconstructionSolved) {
    return 'reconstruct-dog-route';
  }

  if (!flags.dogDistracted) {
    return 'distract-hideout-dog';
  }

  if (
    (!flags.gearW17Taken ||
      !flags.familyPhotoTaken ||
      !flags.hideoutKeyTaken) &&
    !flags.gearHandedToPapa
  ) {
    return 'collect-hideout-finds';
  }

  if (
    flags.gearHandedToPapa &&
    (!flags.gearW17Taken ||
      !flags.familyPhotoTaken ||
      !flags.hideoutKeyTaken)
  ) {
    return 'collect-hideout-finds';
  }

  if (!flags.gearHandedToPapa) {
    return 'bring-gear-to-papa';
  }

  if (!flags.discoveredPhotoEngraving) {
    return 'examine-family-photo';
  }

  if (!flags.photoShownToPapa) {
    return 'show-photo-to-papa';
  }

  if (flags.chapter2TransitionSeen) {
    // Optional tavern exploration: contextual only while standing in the tavern.
    if (sceneId === 'tavern' && !flags.glassSlideTaken) {
      return 'retrieve-glass-slide';
    }

    if (
      flags.tavernSymbolLockDiscovered &&
      !flags.tavernSymbolLockSolved
    ) {
      return 'solve-tavern-symbol-lock';
    }

    if (
      flags.tavernFloorPlanTaken &&
      flags.brassStencilTaken &&
      !flags.stencilFloorPlanDiscovered
    ) {
      return 'apply-brass-stencil';
    }

    if (
      flags.opticalViewerSlideInserted &&
      !flags.contactPlatePuzzleSolved
    ) {
      return 'solve-contact-plate-puzzle';
    }

    if (
      flags.contactPlatePuzzleSolved &&
      !flags.winterheimRevelationCompleted
    ) {
      return 'read-winterheim-message';
    }

    if (flags.winterheimRevelationCompleted) {
      if (!flags.discoveredFriendshipEngraving) {
        return flags.friendshipMemoryTaken
          ? 'examine-friendship-engraving'
          : 'collect-friendship-memory';
      }

      if (!flags.experienceMemoryTaken) {
        return 'collect-experience-memory';
      }

      if (!flags.discoveredExperienceEngraving) {
        return 'examine-experience-engraving';
      }
    }

    if (flags.chapter3TransitionSeen) {
      if (flags.investigationStarted && !flags.clockOffsetPuzzleSolved) {
        return 'reconstruct-clock-offsets';
      }

      if (
        flags.investigationStarted &&
        flags.clockOffsetPuzzleSolved &&
        !flags.timelinePuzzleSolved
      ) {
        return 'reconstruct-timeline';
      }

      if (
        flags.investigationStarted &&
        !flags.technicalReconstructionSolved
      ) {
        return 'reconstruct-technical';
      }

      if (flags.investigationStarted && !flags.confessionCompleted) {
        return 'solve-light-flash-case';
      }

      if (
        flags.confessionCompleted &&
        flags.emergencyReleaseCrankTaken &&
        !flags.emergencyReleaseSolved
      ) {
        return 'solve-emergency-release';
      }

      if (flags.chapter4TransitionSeen && flags.clockTowerReunionCompleted) {
        const installed = options?.installedMemories ?? {};
        if (!areAllMemoriesInstalled(installed)) {
          return 'install-memory-sockets';
        }

        if (!flags.memorySocketDialogueCompleted) {
          return 'complete-memory-socket-dialogue';
        }

        if (!flags.rhythmPuzzleSolved) {
          return 'examine-rhythm-mechanism';
        }

        if (!flags.rhythmDialogueCompleted) {
          return 'complete-rhythm-dialogue';
        }

        if (!flags.fifthSocketFreilaufConfirmed) {
          return 'solve-fifth-socket';
        }

        if (!flags.fifthSocketRevelationCompleted) {
          return 'complete-fifth-socket-revelation';
        }

        if (!flags.midnightReached) {
          return 'start-clock-time';
        }

        if (!flags.midnightSequenceCompleted) {
          return 'complete-midnight-sequence';
        }

        if (!flags.farewellCompleted) {
          return 'complete-farewell-sequence';
        }

        if (flags.gameCompleted) {
          return null;
        }

        return 'leave-winterheim-with-partner';
      }

      return null;
    }

    return 'talk-to-schwester-photo';
  }

  return null;
}

export function getActiveHintGroup(
  flags: ProgressFlags,
  sceneId?: string,
  options?: {
    discoveredRawTimeRecords?: readonly RawTimeRecordId[];
    investigationEvidence?: readonly DiscoveredInvestigationEvidence[];
    installedMemories?: InstalledMemories;
  },
): HintGroup | null {
  const id = getActiveHintGroupId(flags, sceneId, options);
  if (!id) {
    return null;
  }

  if (id === 'present-package-theory') {
    return {
      ...HINT_GROUPS[id],
      hints: buildPackageTheoryHints(flags),
    };
  }

  if (id === 'reconstruct-timeline') {
    return {
      ...HINT_GROUPS[id],
      hints: [
        HINT_GROUPS[id].hints[0],
        HINT_GROUPS[id].hints[1],
        buildTimelineSolutionHint(
          options?.discoveredRawTimeRecords ?? [],
          options?.investigationEvidence ?? [],
        ),
      ],
    };
  }

  if (id === 'reconstruct-technical') {
    return {
      ...HINT_GROUPS[id],
      hints: buildTechnicalReconstructionHints(
        options?.investigationEvidence ?? [],
      ),
    };
  }

  if (id === 'solve-light-flash-case') {
    const base = HINT_GROUPS[id];
    return {
      ...base,
      hints: buildLightFlashCaseHints(flags),
    };
  }

  return HINT_GROUPS[id];
}
