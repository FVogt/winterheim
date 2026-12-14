export type DocumentId =
  | 'letter'
  | 'puzzle-note'
  | 'route-note'
  | 'clockmaker-notebook'
  | 'cancellation-document'
  | 'cook-note'
  | 'cafe-pickup-note'
  | 'leftover-note'
  | 'shipping-record'
  | 'detective-notebook'
  | 'detective-village-map'
  | 'delivery-blockage-notice'
  | 'fountain-ribbon-note'
  | 'holzweg-fragment-note'
  | 'winterheim-draft-message'
  | 'maintenance-log'
  | 'pickup-confirmation-018'
  | 'clock-operating-manual-005'
  | 'clock-control-schematic-006'
  | 'post-day-log'
  | 'diploma-sign-order'
  | 'confidential-message-copy'
  | 'cafe-evening-records'
  | 'gym-notes-loans'
  | 'mechanical-event-strip'
  | 'emergency-release-instructions-007';

export type GameDocument = {
  id: DocumentId;
  title: string | null;
  body: string;
  /** Optional label for the recorded clock basis shown above the body. */
  clockBasis?: string | null;
};

export const DOCUMENTS: Record<DocumentId, GameDocument> = {
  letter: {
    id: 'letter',
    title: null,
    body: `Hey mein Schatz,

wahrscheinlich fragst du dich gerade, wo du bist und was ich schon wieder angestellt habe.

Ausnahmsweise habe ich mir etwas ganz Besonderes für dich überlegt.

Was genau, verrate ich dir natürlich noch nicht. Das wäre ja langweilig.

Aber bevor du herausfindest, was draußen auf dich wartet, musst du erst einmal aus dieser Hütte entkommen.

Einen kleinen Tipp gebe ich dir: Wer bei diesem Wetter nach draußen möchte, sollte vielleicht zuerst in seiner Winterjacke nachsehen.

Und nein, du musst vorher nicht die Wäsche machen.

Viel Spaß beim Rätseln. Wir sehen uns gleich!

Ich liebe dich. ❤️`,
  },
  'puzzle-note': {
    id: 'puzzle-note',
    title: 'Die vier Weihnachtssymbole',
    body: `Die Tanne steht vor der Glocke.
Der Stern steht direkt rechts neben der Tanne.
Die Kerze steht nicht am Rand.
Jedes Symbol kommt genau einmal vor.`,
  },
  'route-note': {
    id: 'route-note',
    title: 'Der Weg nach draußen',
    body: `Beginne dort, wo deine Reise angefangen hat.

Gehe nach Norden, dann nach Osten und schließlich nach Süden.

Die drei Stationen weisen dir den Weg nach draußen.`,
  },
  'clockmaker-notebook': {
    id: 'clockmaker-notebook',
    title: 'Uhrmacher-Notizbuch',
    body: `Zahnrad-Grundsätze

Ineinander greifende Zahnräder bewegen am Berührungspunkt dieselbe Anzahl an Zähnen.

Ein Zahnrad mit doppelt so vielen Zähnen dreht sich halb so oft.

Zahnräder, die starr auf derselben Welle sitzen, drehen sich gleich oft.

Für den Prüfmechanismus darf ausschließlich ein Material verwendet werden, das nicht von einem Magneten angezogen wird.`,
  },
  'cancellation-document': {
    id: 'cancellation-document',
    title: 'Storno-Vermerk',
    body: `Die Bestellung W-31 wurde vor dem Versand storniert. Eine Auslieferung findet nicht statt.`,
  },
  'cook-note': {
    id: 'cook-note',
    title: 'Notiz der Köchin',
    body: `Die Köchin und der Wirt haben ihre Pakete nicht unmittelbar nacheinander abgeholt.`,
  },
  'cafe-pickup-note': {
    id: 'cafe-pickup-note',
    title: 'Abholbestätigung Café',
    body: `Die Cafébesitzerin kam nach der Köchin.`,
  },
  'leftover-note': {
    id: 'leftover-note',
    title: 'Zurückgelassener Zettel',
    body: `Die Cafébesitzerin war definitiv nicht die zweite Abholerin.`,
  },
  'shipping-record': {
    id: 'shipping-record',
    title: 'Versandvermerk',
    body: `Bestellung W-17 wurde mit auffälligem rot-weiß gestreiftem Band verschnürt.`,
  },
  'detective-notebook': {
    id: 'detective-notebook',
    title: 'Detektiv-Notizbuch',
    body: `Fallakte: „Irgendwas ist faul.“

Theorie 1: Eine gut organisierte Bande.
Theorie 2: Ein unsichtbarer Dieb mit Umhang.
Theorie 3: Magie. Aber das wäre zu einfach.

Offene Fragen:
– Warum riecht alles nach Schnee?
– Wer nimmt Pakete von Bänken?
– Brauche ich noch mehr Fäden fürs Brett?

Fazit (vorläufig): Ich bin dicht dran. Sehr dicht. Wahrscheinlich.`,
  },
  'detective-village-map': {
    id: 'detective-village-map',
    title: 'Dorfkarte (Arbeitsstand)',
    body: `Winterheim – Arbeitskarte

Mehrere Stellen sind eingekreist, aber keine ist als „Tatort“ markiert. Ein Fragezeichen hängt über dem Dorfplatz, ein weiteres über irgendetwas, das wie ein Gebüsch aussieht.

Randnotiz: „Nicht raten. Ermitteln. (Oder beides.)“`,
  },
  'delivery-blockage-notice': {
    id: 'delivery-blockage-notice',
    title: 'Lieferhinweis',
    body: `Der direkte Durchgang zwischen Bäckerei und Holzweg ist seit dem starken Schneefall vollständig versperrt.

Umleitungen über Postkreuzung oder Marktecke empfohlen.
– Postamt Winterheim`,
  },
  'fountain-ribbon-note': {
    id: 'fountain-ribbon-note',
    title: 'Spurennotiz: Brunnen',
    body: `Am Brunnen wurde ein abgerissenes Ende dieses rot-weißen Bandes gefunden.

Ergänzung: Die gesicherten Abdrücke zeigen, dass keine markierte Stelle zweimal passiert wurde.`,
  },
  'holzweg-fragment-note': {
    id: 'holzweg-fragment-note',
    title: 'Fundstück: Holzweg',
    body: `Verpackungsfragment vom Holzweg. Mit bloßem Auge nur ein zerrissenes Stück Papier.

Notiz: Lupe empfohlen. Die zugehörigen Pfotenabdrücke gleichen denen an der Bank.`,
  },
  'winterheim-draft-message': {
    id: 'winterheim-draft-message',
    title: 'Entwurf · Persönlich',
    body: `Für dich, mein Schatz

Dieses Jahr wollte ich dir etwas schenken, das man nicht einfach kaufen kann.

Als ich diese seltsame Schneekugel entdeckt habe, hätte ich niemals gedacht, dass so etwas möglich ist.

Eine ganze Welt, erschaffen aus Erinnerungen, Gedanken und Wünschen.

Also habe ich angefangen, unsere eigene kleine Welt zu bauen. Einen Ort voller Menschen, die uns wichtig sind. Voller Dinge, die uns zum Lachen bringen. Voller kleiner Erinnerungen an das, was wir gemeinsam erlebt haben.

Natürlich habe ich das nicht alleine hinbekommen. Zum Glück waren alle bereit, mir zu helfen.

Und so ist Winterheim entstanden.

Ich hoffe, du hast beim Entdecken dieser Welt mindestens genauso viel Spaß, wie ich beim Erschaffen hatte.

Ich freue mich darauf, dir endlich alles zu zeigen.

Ich liebe dich.`,
  },
  'maintenance-log': {
    id: 'maintenance-log',
    title: 'Wartungsbuch',
    clockBasis: 'Zeitbasis: Werkstattuhr',
    body: `Die Werkstattuhr wurde erfolgreich mit der Weihnachtsuhr synchronisiert. Die übrigen Dorfuhren müssen noch überprüft werden.

23:40 – Glockenprobe
Ein einzelner Glockenschlag zur Überprüfung des Signalmechanismus. Erfolgreich.

23:46 – Rückkehr in die Werkstatt
Vorbereitende Arbeiten am Glockenturm abgeschlossen.

Erledigter Wartungsauftrag
Äußere Abdeckung befestigen; Abschluss bestätigt.
— abgezeichnet: Papa

Offene Aufgabe: Dorfuhren synchronisieren.`,
  },
  'pickup-confirmation-018': {
    id: 'pickup-confirmation-018',
    title: 'Abholbestätigung Nr. 018',
    clockBasis: 'Zeitbasis: Werkstattuhr',
    body: `Gegenstand: Küchenuhr des Gasthauses
Reparatur: Abgeschlossen
Abgeholt durch: Köchin
Uhrzeit: 23:57

Abholung persönlich bestätigt.`,
  },
  'clock-operating-manual-005': {
    id: 'clock-operating-manual-005',
    title: 'Betriebsanleitung der Weihnachtsuhr — Nr. 005',
    body: `§ 1 – Betriebsarten
Im Normalbetrieb kann das Hauptuhrwerk gestartet werden. Im Wartungsbetrieb sind ausschließlich Prüfimpulse zulässig.

§ 2 – Impulsgeber
Steuerimpulse können vom inneren Bedienfeld, vom äußeren Wartungskasten oder von der automatischen Steuerung ausgelöst werden. Die beiden manuellen Bedienfelder unterstützen Prüf- und Startimpulse. Die automatische Steuerung erzeugt ausschließlich Startimpulse. Der äußere Startmechanismus benötigt einen passenden Wartungsschlüssel.

§ 3 – Belastungsprüfung
Bei jedem Startimpuls überprüft eine Prüffeder zunächst die Beweglichkeit des Hauptgetriebes. Bei blockiertem Getriebe bleibt eine mechanische Lastmarkierung zurück. Prüfimpulse umgehen das Hauptgetriebe und lösen keine Lastmarkierung aus.

§ 4 – Sicherheitsabschaltung
Die Sperrklinke löst aus, wenn ein Startimpuls bei blockiertem Hauptgetriebe oder während des Wartungsbetriebs erfolgt. Bei Prüfimpulsen erfolgt keine Sicherheitsabschaltung.

Anmerkung: Die letzten Funktionstests bitte erst nach Abschluss sämtlicher Wartungsarbeiten durchführen!`,
  },
  'clock-control-schematic-006': {
    id: 'clock-control-schematic-006',
    title: 'Steuerwege der Weihnachtsuhr — Nr. 006',
    body: `H – Handimpuls
Markierung bei einem Impuls von einem manuellen Bedienfeld.

K – Hauptkanal
Markierung bei einem äußeren oder automatischen Steuerimpuls.

L – Lastanzeige
Markierung gemäß Belastungsprüfung der Betriebsanleitung.

S – Sperrklinke
Zeigt die Auslösung der Sicherheitsabschaltung an.

Bei jedem Steuerimpuls werden die Markierungen neu gesetzt. Eine Sicherheitsabschaltung konserviert die letzten Anzeigen.`,
  },
  'post-day-log': {
    id: 'post-day-log',
    title: 'Tagesprotokoll',
    clockBasis: 'Zeitbasis: Postuhr',
    body: `23:44
Einzelner Glockenschlag. Papa testet wohl wieder die Glocke.

23:49
Telefonat mit dem Weihnachtscafé wegen der Abholung von Paket P-64.

23:55
Vertrauliche Nachricht am Glockenturm hinterlegt.

23:57
Gebäcklieferung von Mama angekommen.`,
  },
  'diploma-sign-order': {
    id: 'diploma-sign-order',
    title: 'Auftrag für Diplom und Türschild',
    body: `Dringend! Benötige ein Diplom und ein Türschild für die Meisterdetektei Winterheim. Seit dem Lichtblitz gibt es hier nämlich einen äußerst wichtigen Fall zu lösen.`,
  },
  'confidential-message-copy': {
    id: 'confidential-message-copy',
    title: 'Abschrift der vertraulichen Nachricht',
    body: `Das Herz ist fertig! Beide Hälften passen jetzt perfekt zusammen.

Damit sind endlich alle vier Erinnerungsstücke vorbereitet.

Ich hoffe wirklich, dass deine Überraschung funktioniert. Aber wehe, sie erfährt vorher noch irgendetwas davon!

Deine zukünftige Lieblingsschwägerin`,
  },
  'cafe-evening-records': {
    id: 'cafe-evening-records',
    title: 'Aufzeichnungen des Abends',
    clockBasis: 'Zeitbasis: Caféuhr',
    body: `23:43
Anruf aus dem Postamt. Abholung von P-64 besprochen.

23:45
Anruf aus dem Fitnessstudio. Tischreservierung bestätigt.

23:53
Meisterdetektiv – bezahlt.

23:54
Bruder – Proteinshake und ein Stück Kuchen.

Proteinshake und Kuchen ... Fitnesslogik verstehe ich bis heute nicht.`,
  },
  'gym-notes-loans': {
    id: 'gym-notes-loans',
    title: 'Notizen & Ausleihen',
    clockBasis: 'Zeitbasis: Fitnessstudiouhr',
    body: `23:48
Im Café angerufen und Tisch reserviert.

23:54 – Werkzeugausleihe
Wartungsschlüssel W-03
Ausgeliehen an: Meisterdetektiv
Zustand: Unbeschädigt

Rückgabe
Nach dem Lichtblitz
Zustand: Spitze abgebrochen
Hat gesagt, der war bestimmt schon vorher so. War er nicht.

Notiz an mich: Morgen wirklich Beine trainieren.`,
  },
  'mechanical-event-strip': {
    id: 'mechanical-event-strip',
    title: 'Mechanischer Ereignisstreifen',
    clockBasis: 'Zeitbasis: Zentrales Uhrwerk',
    body: `23:56 — Innerer Umschaltimpuls
23:58 — Äußere Wartungsklappe geöffnet
23:59 — Sicherheitsabschaltung

AUFZEICHNUNG UNTERBROCHEN

Mechanische Aufzeichnung. Der innere Umschaltimpuls allein verrät nicht die damalige Betriebsart.`,
  },
  'emergency-release-instructions-007': {
    id: 'emergency-release-instructions-007',
    title: 'Anleitung zur Notentriegelung — Nr. 007',
    body: `Zur Freigabe des Glockenturms müssen alle vier Stellräder auf ihre obere Markierung ausgerichtet werden.

Kopplungen bei Drehung nach rechts (Uhrzeigersinn):
• A: bewegt D zwei Schritte mit
• B: bewegt C einen Schritt entgegen
• C: bewegt A einen Schritt entgegen
• D: bewegt B zwei Schritte und C einen Schritt mit

Die Mitbewegungen werden nicht weiter übertragen. Bei entgegengesetzter Drehrichtung kehren sich sämtliche Bewegungen um.`,
  },
};
