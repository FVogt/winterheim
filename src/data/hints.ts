import type { ProgressFlags } from '../game/types';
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
      'Achte im Brief auf den Tipp für den Moment, bevor du nach draußen gehst. Was würdest du bei der Kälte zuerst tun?',
    ],
  },
  'unlock-drawer': {
    id: 'unlock-drawer',
    title: 'Öffne die Schublade',
    hints: [
      'Der Schlüssel ist vermutlich für ein kleineres Schloss gedacht.',
      'Schau dir den Schreibtisch genauer an.',
      'Vergleiche das kleine Schloss mit der Größe des Schlüssels. Wie kannst du einen Gegenstand aus deinem Inventar hier ausprobieren?',
    ],
  },
  'solve-symbol-lock': {
    id: 'solve-symbol-lock',
    title: 'Löse das Symbolschloss',
    hints: [
      'Der Rätselzettel in der Schublade hilft dir bei der Holztruhe.',
      'Tanne und Stern müssen nebeneinanderstehen. Die Kerze darf nicht außen stehen.',
      'Nimm das benachbarte Paar als Block. Prüfe, an welchen Stellen es stehen kann, ohne die restlichen Regeln auf dem Zettel zu verletzen.',
    ],
  },
  'activate-village': {
    id: 'activate-village',
    title: 'Aktiviere das Miniaturdorf',
    hints: [
      'In der geöffneten Truhe liegt noch etwas Nützliches.',
      'Die Kurbel könnte zu einer mechanischen Vorrichtung passen.',
      'Suche nach einer Öffnung, in der sich die Kurbel drehen ließe. Was könnte sie dort in Bewegung setzen?',
    ],
  },
  'solve-door-lock': {
    id: 'solve-door-lock',
    title: 'Öffne die Tür',
    hints: [
      'Hast du die Wegbeschreibung aus der Truhe gelesen?',
      'Beginne an der Starthütte. Lies die Richtungen auf dem Zettel nacheinander.',
      'Die Starthütte ist nur der Startpunkt. Notiere die Zahl erst, wenn du nach einem Schritt bei einem anderen Gebäude angekommen bist.',
    ],
  },
  'leave-cabin': {
    id: 'leave-cabin',
    title: 'Verlasse die Hütte',
    hints: [
      'Das Zahlenschloss ist bereits geöffnet.',
      'Untersuche noch einmal die Eingangstür.',
      'Das Schloss hält dich nicht mehr auf. Was kannst du an der Tür jetzt tun, was vorher nicht möglich war?',
    ],
  },
  'visit-mama': {
    id: 'visit-mama',
    title: 'Sprich mit Mama',
    hints: [
      'Jemand in der Bäckerei könnte mehr über Winterheim wissen.',
      'Mama kennt das Dorf besser als du und hat mitbekommen, dass heute etwas Ungewöhnliches passiert ist.',
      'Überlege, welche deiner Fragen den Zustand des Dorfs betreffen und welche die Person, die du suchst. Könnte beides zusammenhängen?',
    ],
  },
  'visit-papa': {
    id: 'visit-papa',
    title: 'Finde Papa',
    hints: [
      'Mama hat erwähnt, dass Papa die Uhr untersucht.',
      'Wo im Dorf würde jemand arbeiten, der sich mit Zahnrädern auskennt?',
      'Was müsste jemand untersuchen können, um zu erklären, warum eine Uhr stehen bleibt?',
    ],
  },
  'identify-gear-order': {
    id: 'identify-gear-order',
    title: 'Finde die richtige Bestellung',
    hints: [
      'Schau dir an, wie die Zahnräder miteinander verbunden sind. Nicht jedes Zahnrad treibt das nächste direkt an.',
      'Zahnräder auf derselben Welle machen gleich viele Umdrehungen. Leite zuerst aus den Zähnezahlen ab, wie oft sich die Zwischenwelle dreht.',
      'Berechne, wie viele Zähne das Zwischenrad in der zweiten Ebene bewegt. Verteile sie auf die geforderten Umdrehungen des letzten Rads und gleiche das Ergebnis mit den Proben, der Wellenform und dem Storno ab.',
    ],
  },
  'solve-pickup-list': {
    id: 'solve-pickup-list',
    title: 'Ordne die Abholliste',
    hints: [
      'Sammle Aussagen und Notizen im Postamt. Das optionale Raster hilft dir, Möglichkeiten auszuschließen.',
      'Mama und Bruder stehen direkt hintereinander. Zwischen Wirt und Meisterdetektiv liegen genau zwei Personen – der Wirt war früher da.',
      'Teste im Notizraster eine mögliche Position für den Wirt. Prüfe, wo dann der Meisterdetektiv und das benachbarte Paar Platz finden. Wenn zwei Aussagen einander widersprechen, verwirf die Annahme.',
    ],
  },
  'talk-to-detective': {
    id: 'talk-to-detective',
    title: 'Sprich mit dem Meisterdetektiv',
    hints: [
      'Wer W-17 abgeholt hat, könnte wissen, wo das Paket jetzt ist.',
      'Die Meisterdetektei ist auf der Karte freigeschaltet.',
      'Welche Information auf der Abholliste hilft dir, gezielt nach diesem Paket zu fragen?',
    ],
  },
  'investigate-evidence': {
    id: 'investigate-evidence',
    title: 'Untersuche die Spuren',
    hints: [
      'In der Detektei liegen physische Hinweise bereit. Manche Details braucht man genauer.',
      'Auf dem Papier sind Details, die auf den ersten Blick leicht untergehen. Auf den Fotos findest du Vergleichsmaterial.',
      'Welche Spuren auf dem Papier kannst du aus der Nähe besser erkennen? Überlege, womit du ihre Form vergleichen könntest.',
    ],
  },
  'ask-bruder': {
    id: 'ask-bruder',
    title: 'Frag deinen Bruder',
    hints: [
      'Jemand war in der Nähe des Dorfplatzes, als das Paket verschwand.',
      'Dein Bruder trainiert im Fitnessstudio und beobachtet gern nebenbei.',
      'Welche Lücke lassen die Gegenstände und Fotos offen, die nur jemand schließen kann, der zur richtigen Zeit dort war?',
    ],
  },
  'present-package-theory': {
    id: 'present-package-theory',
    title: 'Präsentiere eine Theorie',
    hints: [
      'Nicht jeder Hinweis ist gleich wichtig. Trenne greifbare Spuren von bloßer Spekulation.',
      'Verbinde das Paket entweder mit den tierischen Spuren – oder mit dem beobachteten Band.',
      'Frag dich, welche Hinweise das Paket mit demselben Verdächtigen verbinden. Ein Hinweis, der nur zeigt, dass jemand vorbeigekommen ist, reicht dafür allein nicht.',
    ],
  },
  'reconstruct-dog-route': {
    id: 'reconstruct-dog-route',
    title: 'Rekonstruiere die Spur',
    hints: [
      'Nicht nur die besuchten Orte sind wichtig, sondern auch die Reihenfolge, in der der Hund diese passiert hat. Außerdem ist nicht jeder eingezeichnete Weg passierbar.',
      'Das Fitnessstudio muss vor dem Brunnen besucht worden sein. Berücksichtige außerdem die Laufrichtung an der Postkreuzung.',
      'Markiere zuerst die Orte, deren Reihenfolge du kennst. Prüfe an jeder Kreuzung, welcher nächste Schritt zu deinen Richtungsangaben passt und welche Wege gesperrt sind.',
    ],
  },
  'distract-hideout-dog': {
    id: 'distract-hideout-dog',
    title: 'Lenke den Hund ab',
    hints: [
      'Der Hund lässt seine Schätze nicht einfach so. Vielleicht hilft etwas, das er noch mehr mag.',
      'Denk an Dinge, auf die dieser Hund im Dorf schon aufmerksam geworden ist.',
      'Was würde ihn eher von seinem Versteck weglocken als der Versuch, ihm etwas wegzunehmen?',
    ],
  },
  'collect-hideout-finds': {
    id: 'collect-hideout-finds',
    title: 'Untersuche die Fundstücke',
    hints: [
      'Die Decke des Hundes birgt mehr als nur Komfort.',
      'Unter dem Stoff zeichnen sich mehrere unterschiedliche Formen ab.',
      'Unterscheide zwischen dem, was du gesucht hast, und den Dingen, die du hier zufällig entdeckt hast. Könnte beides später wichtig werden?',
    ],
  },
  'bring-gear-to-papa': {
    id: 'bring-gear-to-papa',
    title: 'Bringe das Zahnrad zu Papa',
    hints: [
      'Das Zahnrad gehört in Papas Werkstatt, nicht in deine Tasche.',
      'Papa prüft Teile am liebsten selbst – und zwar persönlich.',
      'Wer kann beurteilen, ob das gefundene Teil zur Uhr passt?',
    ],
  },
  'examine-family-photo': {
    id: 'examine-family-photo',
    title: 'Untersuche das Foto genauer',
    hints: [
      'Am Rahmen gibt es mehr zu sehen als nur die Vorderseite.',
      'Eine winzige Gravur lässt sich mit bloßem Auge kaum lesen.',
      'Betrachte die Rückseite des Rahmens. Welcher Gegenstand im Inventar hilft dir, winzige Schrift zu entziffern?',
    ],
  },
  'show-photo-to-papa': {
    id: 'show-photo-to-papa',
    title: 'Zeige Papa das Foto',
    hints: [
      'Papa reagiert merkwürdig auf Dinge, die „eigentlich nicht dort sein“ sollten.',
      'Papa könnte die Gravur anders verstehen als du.',
      'Was würdest du jemandem zeigen, der dir erklären soll, warum dieses Bild am falschen Ort lag?',
    ],
  },
  'talk-to-schwester-photo': {
    id: 'talk-to-schwester-photo',
    title: 'Sprich mit deiner Schwester',
    hints: [
      'Papa hat dich nicht ohne Grund zur Schwester geschickt.',
      'Diesmal geht es nicht um Pakete.',
      'Was könnte sie über das Foto wissen, das Papa dir bisher nicht erzählt hat?',
    ],
  },
  'retrieve-glass-slide': {
    id: 'retrieve-glass-slide',
    title: 'Die Bodenspalte',
    hints: [
      'Der Rahmen der Glasbildplatte besteht aus Metall. Vielleicht hilft dir diese Eigenschaft weiter.',
      'Ein Magnet könnte den Rahmen anziehen. Allerdings musst du damit tief genug in die Spalte gelangen.',
      'Überlege, wie du den Rahmen zugleich greifen und etwas bis in die Spalte hinablassen könntest. Im Inventar lassen sich passende Gegenstände kombinieren.',
    ],
  },
  'apply-brass-stencil': {
    id: 'apply-brass-stencil',
    title: 'Schablone und Bauplan',
    hints: [
      'Die Messingschablone und der Bauplan scheinen dieselbe Form zu haben.',
      'Im entschlüsselten Brief steht etwas zur Ausrichtung. Ohne diese Angabe lässt sich der Plan auf mehrere Arten lesen.',
      'Welche Form in der Schablone gibt eine Richtung vor? Überlege, was sich auf dem Plan ändert, wenn sie in die falsche Richtung zeigt.',
    ],
  },
  'solve-tavern-symbol-lock': {
    id: 'solve-tavern-symbol-lock',
    title: 'Symbolschloss im Gasthaus',
    hints: [
      'Für die fünf Symbolräder brauchst du eine bestimmte Reihenfolge. Vielleicht helfen dir die Unterlagen der geheimen Treffen.',
      'Der Bauplan, die Messingschablone und der Lieferzettel gehören zusammen. Der entschlüsselte Brief erklärt, wie du sie verwenden musst.',
      'Der Bauplan und der Lieferzettel enthalten unterschiedliche Angaben. Welche Unterlage verrät dir die Reihenfolge und welche hilft dir, sie in Symbole zu übersetzen?',
    ],
  },
  'solve-contact-plate-puzzle': {
    id: 'solve-contact-plate-puzzle',
    title: 'Kontaktplatten im Bildbetrachter',
    hints: [
      'Achte auf die Kontaktsymbole an den Kanten der Bildplatten. Benachbarte Platten benötigen dasselbe Symbol.',
      'Beginne mit den Eckplatten. Sie besitzen zwei leere Außenkanten. Die vier Randplatten haben jeweils eine leere Außenkante.',
      'Suche zwei Platten, die sowohl an den oberen Rand als auch zueinander passen. Wenn mehrere Paare infrage kommen, prüfe, welche Anschlusskanten sie für die nächste Platte übrig lassen.',
    ],
  },
  'read-winterheim-message': {
    id: 'read-winterheim-message',
    title: 'Verborgene Nachricht',
    hints: [
      'Im Bildbetrachter ist etwas Neues sichtbar geworden.',
      'Die Platten ergeben jetzt ein zusammenhängendes Bild. Was fällt dir daran auf?',
      'Was kannst du im fertigen Bild erkennen, das auf keiner einzelnen Platte lesbar war?',
    ],
  },
  'collect-friendship-memory': {
    id: 'collect-friendship-memory',
    title: 'Zweites Erinnerungsstück',
    hints: [
      'Jemand im Gasthaus könnte nach dem Lichtblitz etwas Besonderes gefunden haben.',
      'Wer im Gasthaus könnte wissen, was kurz nach dem Blitz liegen geblieben ist?',
      'Was könnte jemand für dich aufgehoben haben, obwohl es hier ganz alltäglich aussieht?',
    ],
  },
  'examine-friendship-engraving': {
    id: 'examine-friendship-engraving',
    title: 'Gravur der Weizengläser',
    hints: [
      'Am Holzsockel der Weizengläser ist eine winzige Schrift zu erahnen.',
      'Mit bloßem Auge kannst du die Linien sehen, aber kaum voneinander unterscheiden.',
      'Der Holzsockel ist mehr als eine Halterung. Wie könntest du die kleinen Linien deutlicher erkennen?',
    ],
  },
  'collect-experience-memory': {
    id: 'collect-experience-memory',
    title: 'Schubladenschrank',
    hints: [
      'Im geheimen Vorbereitungsraum steht noch ein Schrank mit vielen Schubladen.',
      'Eine der Schubladen steht ein kleines Stück offen.',
      'Woran erkennst du, welche Schublade zuletzt benutzt worden sein könnte?',
    ],
  },
  'examine-experience-engraving': {
    id: 'examine-experience-engraving',
    title: 'Gravur des Abenteuerbuchs',
    hints: [
      'Auf dem Einband des Abenteuerbuchs ist eine winzige Gravur zu erkennen.',
      'Die Linien auf dem Einband sind zu fein, um sie aus normalem Abstand zu lesen.',
      'Schau auf die Oberfläche des Einbands. Was könnte dir helfen, die winzigen Zeichen zu unterscheiden?',
    ],
  },
  'reconstruct-clock-offsets': {
    id: 'reconstruct-clock-offsets',
    title: 'Uhrabweichungen rekonstruieren',
    hints: [
      'Vergleiche Ereignisse, die an zwei Orten gleichzeitig dokumentiert wurden.',
      'Vergleiche zuerst die Einträge zum gleichen Ereignis auf Werkstatt- und Postuhr. Benutze diese Beziehung für die weiteren Vergleiche.',
      'Eine Uhr, die zu viel anzeigt, liegt vor der Referenzzeit. Achte bei jeder Differenz auch auf das Vorzeichen.',
    ],
  },
  'reconstruct-timeline': {
    id: 'reconstruct-timeline',
    title: 'Zeitleiste rekonstruieren',
    hints: [
      'Ziehe die Abweichung der jeweiligen Uhr von der notierten Uhrzeit ab.',
      'Eine vorgehende Uhr kann schon Mitternacht anzeigen, obwohl es nach der Referenzuhr noch davor ist.',
      'Lies bei jedem Ereignis zuerst die Zeitbasis. Rechne in Minuten und denke beim Übergang zwischen 00:00 und 23:59 an den Tageswechsel.',
    ],
  },
  'reconstruct-technical': {
    id: 'reconstruct-technical',
    title: 'Technische Rekonstruktion',
    hints: [
      'Sammle die Zustandsanzeigen am äußeren Wartungskasten. Jede Schlussfolgerung braucht die dazu passenden Beobachtungen.',
      'Vergleiche die neutrale Lastanzeige mit den Regeln für die Sperrklinke. Betrachte anschließend H und K gemeinsam.',
      'Prüfe für jede Antwort, welche Anzeigen die anderen Möglichkeiten ausschließen. Zwei Anzeigen können erst zusammen eindeutig sein.',
    ],
  },
  'solve-light-flash-case': {
    id: 'solve-light-flash-case',
    title: 'Der Fall des Lichtblitzes',
    hints: [
      'Weißt du bereits, was genau den Lichtblitz ausgelöst hat?',
      'Der Besitzer eines Gegenstands muss nicht zwangsläufig derjenige sein, der ihn benutzt hat. Lassen sich die Bruchstellen vergleichen?',
      'Prüfe, welche Spur den Zugang erklärt und welche die Person mit dem Unfall verbindet. Tragen deine Belege beide Schlüsse?',
    ],
  },
  'solve-emergency-release': {
    id: 'solve-emergency-release',
    title: 'Notentriegelung',
    hints: [
      'Die Auswirkungen mehrerer Drehungen lassen sich addieren. Eine vollständige Umdrehung mit sechs Schritten verändert die Endpositionen nicht.',
      'Schau nach, welche Räder sich gegenseitig bewegen. Dreh ein Rad probeweise und mach den Schritt rückgängig, um seine Wirkung getrennt zu beobachten.',
      'Suche in der Anleitung ein Rad, das ein anderes mitbewegt, aber selbst kaum beeinflusst wird. Stell zuerst die stärker gekoppelten Räder ein und prüfe danach, welche Restabweichungen übrig sind.',
    ],
  },
  'install-memory-sockets': {
    id: 'install-memory-sockets',
    title: 'Erinnerungsfassungen',
    hints: [
      'Die Gravuren verbinden die Gegenstände mit den Fassungen.',
      'Die römischen Zahlen auf den Erinnerungsstücken entsprechen den Zahlen an der Uhr.',
      'Wenn du eine Zuordnung nicht erkennst, lies die Gravur des Erinnerungsstücks noch einmal. Vergleiche ihre Zahl mit der Zahl an der Fassung.',
    ],
  },
  'complete-memory-socket-dialogue': {
    id: 'complete-memory-socket-dialogue',
    title: 'Zurück zum Uhrwerk',
    hints: [
      'Die vier Erinnerungen sitzen fest. Vielleicht hat der Mechanismus darauf reagiert.',
      'Im Glockenturm wartet noch etwas am Mechanismus der Weihnachtsuhr.',
      'Was hat sich am Uhrwerk verändert, seit die vier Stücke eingesetzt sind?',
    ],
  },
  'examine-rhythm-mechanism': {
    id: 'examine-rhythm-mechanism',
    title: 'Taktwerk',
    hints: [
      'Beginne mit Freundschaft. Der längste Impulsabstand lässt nur wenige Positionen zu, wenn Familie bereits Takt 1 und 3 belegt.',
      'Probier für Freundschaft nur Positionen, bei denen beide Impulse in die ersten acht Takte fallen und keinen festen Familienimpuls überdecken.',
      'Schau nach den noch leeren Takten. Welches der übrigen Impulspaare hat genau den Abstand, den diese Lücken erfordern? Der neunte Takt muss frei bleiben.',
    ],
  },
  'complete-rhythm-dialogue': {
    id: 'complete-rhythm-dialogue',
    title: 'Zurück zum Uhrwerk',
    hints: [
      'Das Taktwerk ist synchronisiert. Seine Impulse wirken auch außerhalb des Taktwerks.',
      'Im Glockenturm wartet noch etwas am Mechanismus.',
      'Woran könntest du erkennen, dass das wiederhergestellte Taktwerk auch den großen Mechanismus verändert hat?',
    ],
  },
  'solve-fifth-socket': {
    id: 'solve-fifth-socket',
    title: 'Fünfte Fassung',
    hints: [
      'Die fünfte Fassung ist anders aufgebaut als die ersten vier.',
      'Was noch nicht geschehen ist, kann nicht als Erinnerung gespeichert werden. Vergleiche die beiden Hebelstellungen mit den Aufzeichnungen.',
      'Frag dich, ob der Mechanismus die Zeit zurückführen oder weiterlaufen lassen soll. Welche Hebelstellung erfüllt genau diese Aufgabe?',
    ],
  },
  'complete-fifth-socket-revelation': {
    id: 'complete-fifth-socket-revelation',
    title: 'Zurück zum Uhrwerk',
    hints: [
      'Die Einstellung an der fünften Fassung ist bestätigt. Jetzt lässt sich erkennen, welche Rolle die leere Fassung spielt.',
      'Im Glockenturm wartet noch ein Gespräch am Mechanismus.',
      'Was bedeutet die neue Einstellung für die Fassung, die im Unterschied zu den anderen leer bleibt?',
    ],
  },
  'start-clock-time': {
    id: 'start-clock-time',
    title: 'Zeit weiterlaufen lassen',
    hints: [
      'Die fünfte Fassung bleibt leer. Die Uhr ist bereit.',
      'Die Vorbereitungen sind abgeschlossen. Was fehlt dem Mechanismus noch, um aus der letzten Minute herauszukommen?',
      'Welche Einstellung betrifft die Zeit selbst, nachdem die Arbeit an den Fassungen und am Taktwerk erledigt ist?',
    ],
  },
  'complete-midnight-sequence': {
    id: 'complete-midnight-sequence',
    title: 'Mitternacht',
    hints: [
      'Die Uhr hat Mitternacht erreicht. Im Turm verändert sich jetzt etwas.',
      'Im Glockenturm wartet noch der Moment der Mitternacht.',
      'Woran kannst du am Uhrwerk erkennen, dass die Zeit im Glockenturm weitergelaufen ist?',
    ],
  },
  'remain-in-clock-tower': {
    id: 'remain-in-clock-tower',
    title: 'Im Glockenturm bleiben',
    hints: [
      'Die Zeit läuft wieder. Was verändert sich zuerst in deiner Nähe?',
      'Das restaurierte Uhrwerk ist der erste Ort, an dem die Veränderung sichtbar wird.',
      'Wenn die Zeit wieder läuft, was könntest du als Erstes am restaurierten Mechanismus beobachten?',
    ],
  },
  'complete-farewell-sequence': {
    id: 'complete-farewell-sequence',
    title: 'Abschied im Glockenturm',
    hints: [
      'Mitternacht ist da. Im Glockenturm versammeln sich alle zum Abschied.',
      'Alle sind zum Abschied versammelt. Wer hat noch etwas zu sagen?',
      'Was fehlt noch, bevor ihr aufbrechen könnt? Denk daran, warum sich alle im Turm versammelt haben.',
    ],
  },
  'leave-winterheim-with-partner': {
    id: 'leave-winterheim-with-partner',
    title: 'Winterheim verlassen',
    hints: [
      'Die Schneekugel verbindet Winterheim mit der Welt außerhalb.',
      'Auf dem Arbeitstisch im Glockenturm steht die Schneekugel.',
      'Was unterscheidet die Schneekugel von den anderen Gegenständen im Turm? Denk daran, was sie mit der Welt außerhalb verbindet.',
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

  return [stage1, stage2, HINT_GROUPS['solve-light-flash-case'].hints[2]];
}

/**
 * Earliest incomplete step. After chapter 1, workshop and post-office puzzles
 * are independent; scene context prefers the matching hint group.
 */
export function getActiveHintGroupId(
  flags: ProgressFlags,
  sceneId?: string,
  options?: {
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
    installedMemories?: InstalledMemories;
  },
): HintGroup | null {
  const id = getActiveHintGroupId(flags, sceneId, options);
  if (!id) {
    return null;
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
