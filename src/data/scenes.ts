import { publicUrl } from '../assets/publicUrl';
import { SNOW_GLOBE_IMAGE_SRC } from './items';
import type { Scene } from './types';

export type SceneId =
  | 'start-cabin'
  | 'village-square'
  | 'bakery'
  | 'clockmaker-workshop'
  | 'post-office'
  | 'detective-office'
  | 'gym'
  | 'wood-storage'
  | 'tavern'
  | 'cafe'
  | 'preparation-room'
  | 'clock-tower';

/**
 * Starthütte scene — hotspot rects are percentages of the rendered PNG (1024×1536).
 */
export const startCabinScene: Scene = {
  id: 'start-cabin',
  name: 'Die Starthütte',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/start-cabin.png'),
  hotspots: [
    {
      id: 'letter',
      label: 'Versiegelter Brief',
      inspectionText:
        'Die Handschrift kommt dir verdächtig bekannt vor. Was hat er sich denn jetzt schon wieder ausgedacht?',
      rect: { x: 18, y: 66, width: 25, height: 9 },
    },
    {
      id: 'winter-coat',
      label: 'Winterjacke',
      inspectionText:
        'Eine warme Winterjacke. Bei diesem Wetter wirst du sie bestimmt brauchen.',
      rect: { x: 57, y: 21, width: 12, height: 17 },
    },
    {
      id: 'desk',
      label: 'Holzschreibtisch',
      inspectionText:
        'Ein alter Holzschreibtisch. Die Schublade ist verschlossen.',
      rect: { x: 25, y: 37, width: 27, height: 17 },
    },
    {
      id: 'wooden-chest',
      label: 'Holztruhe',
      inspectionText:
        'Eine kleine Holztruhe mit einem Schloss aus vier weihnachtlichen Symbolen.',
      rect: { x: 70, y: 58, width: 28, height: 16 },
    },
    {
      id: 'miniature-village',
      label: 'Miniaturdorf',
      inspectionText:
        'Ein detailreiches Modell eines verschneiten Dorfes. An der Vorderseite befindet sich eine seltsame Öffnung.',
      rect: { x: 63, y: 40, width: 36, height: 15 },
    },
    {
      id: 'door',
      label: 'Tür mit Zahlenschloss',
      inspectionText:
        'Die Tür ist verschlossen. Ein dreistelliges Zahlenschloss versperrt den Ausgang.',
      rect: { x: 74, y: 8, width: 25, height: 31 },
    },
    {
      id: 'window',
      label: 'Fenster',
      inspectionText:
        'Draußen fällt leise der Schnee. In der Ferne erkennst du einige Lichter.',
      rect: { x: 28, y: 16, width: 24, height: 20 },
    },
    {
      id: 'fireplace',
      label: 'Kamin',
      inspectionText:
        'Schön warm hier. Bei der Kälte draußen würdest du am liebsten einfach vor dem Kamin sitzen bleiben.',
      rect: { x: 1, y: 16, width: 23, height: 28 },
    },
    {
      id: 'bed',
      label: 'Bett',
      inspectionText:
        'Das Bett sieht schon ziemlich gemütlich aus. Aber ein kleines Schläfchen muss wohl noch warten.',
      rect: { x: 0, y: 48, width: 22, height: 16 },
    },
    {
      id: 'laundry-basket',
      label: 'Wäschekorb',
      inspectionText:
        'Sogar hier gibt es Wäsche zu machen. Du beschließt, dass das definitiv nicht dein Problem ist.',
      rect: { x: 1, y: 82, width: 24, height: 17 },
    },
  ],
};

/**
 * Dorfplatz — hotspot rects are percentages of the rendered PNG (786×896).
 */
export const villageSquareScene: Scene = {
  id: 'village-square',
  name: 'Dorfplatz',
  aspectRatio: 786 / 896,
  illustrationSrc: publicUrl('scenes/village-square.png'),
  snowfall: true,
  hotspots: [
    {
      id: 'christmas-tree',
      label: 'Weihnachtsbaum',
      inspectionText:
        'Wow, der Weihnachtsbaum ist fast so schön wie unserer daheim!',
      rect: { x: 36, y: 16, width: 27, height: 50 },
    },
    {
      id: 'well',
      label: 'Dorfbrunnen',
      inspectionText:
        'Ein alter Dorfbrunnen. Das Wasser ist vollständig gefroren.',
      rect: { x: 4, y: 60, width: 28, height: 30 },
    },
    {
      id: 'notice-board',
      label: 'Schwarzes Brett',
      inspectionText:
        'Hier hängen verschiedene Ankündigungen der Dorfbewohner.',
      rect: { x: 74, y: 55, width: 24, height: 35 },
    },
    {
      id: 'clock-tower',
      label: 'Glockenturm',
      inspectionText:
        'Die große Weihnachtsuhr steht bei 23:59 Uhr. Die Eingangstür des Turms ist verschlossen.',
      rect: { x: 64, y: 3, width: 17, height: 50 },
    },
    {
      id: 'bakery',
      label: 'Bäckerei',
      inspectionText:
        'Hier riecht es verdächtig nach selbst gebackenen Plätzchen. Irgendwie erinnert dich der Duft an zu Hause.',
      rect: { x: 2, y: 22, width: 28, height: 33 },
    },
    {
      id: 'theft-snow-tracks',
      label: 'Spuren im Schnee',
      // Neutral early-Ch2 copy; package-aware line is applied in interactions
      // once learnedMissingPackageStory is set.
      inspectionText:
        'Im Schnee vor dem Zaun entdeckst du kleine Pfotenabdrücke. Sie führen vom Dorfplatz weg.',
      // Snow in front of the tree fence; below the tree hotspot, clear of well/board.
      rect: { x: 40, y: 68, width: 22, height: 14 },
      // Chapter 2 evidence — hidden for the entire Chapter 1 village visit.
      isVisible: (flags) => flags.chapter1TransitionSeen,
    },
  ],
};

/**
 * Weihnachtsbäckerei — hotspot rects are percentages of the rendered PNG (1086×1448).
 * Mama is placed via characterPlacements, not as a background hotspot.
 */
export const bakeryScene: Scene = {
  id: 'bakery',
  name: 'Weihnachtsbäckerei',
  aspectRatio: 1086 / 1448,
  illustrationSrc: publicUrl('scenes/bakery.png'),
  hotspots: [
    {
      id: 'cookies',
      label: 'Plätzchen',
      inspectionText:
        'Die sehen aus wie Mamas Plätzchen. Da kann man bestimmt schon mal eins probieren.',
      // Glass dome + trays on the left counter; kept clear of the beer glass.
      rect: { x: 29, y: 39, width: 23, height: 11 },
    },
    {
      id: 'oven',
      label: 'Steinofen',
      inspectionText:
        'Hier ist es mindestens genauso gemütlich wie in der Starthütte.',
      // Stone arch and fire only; ends above the countertop objects.
      rect: { x: 40, y: 18, width: 24, height: 17 },
    },
    {
      id: 'recipe-book',
      label: 'Rezeptbuch',
      inspectionText:
        'Ein dickes Buch voller handgeschriebener Rezepte. Vielleicht verrät dir Mama ja endlich mal ihre Geheimrezepte.',
      // Open book on the red cloth; clear of beer and Mama's body hitbox.
      rect: { x: 63, y: 40, width: 18, height: 12 },
    },
    {
      id: 'wheat-beer',
      label: 'Kristallweizen',
      inspectionText:
        'Natürlich. Das hätte dich jetzt auch gewundert, wenn hier keins gestanden hätte.',
      // Tall glass on the runner; distinct gap from cookies, oven, and book.
      rect: { x: 53, y: 36, width: 9, height: 13 },
    },
    {
      id: 'flour-sacks',
      label: 'Mehlsäcke',
      inspectionText:
        'Genug Mehl, um das ganze Dorf mit Plätzchen zu versorgen.',
      rect: { x: 5, y: 52, width: 24, height: 22 },
    },
    {
      id: 'bakery-paw-prints',
      label: 'Pfotenabdrücke am Boden',
      // Neutral Ch2 inspection; ownership comes from Mama dialogue later.
      inspectionText:
        'Am Boden nahe dem Eingangsbereich sind mehlige Pfotenabdrücke zu sehen. Irgendwer kennt diesen Besuch sicher.',
      // Floor between flour sacks and rug; natural entrance-adjacent inspection.
      rect: { x: 30, y: 74, width: 22, height: 12 },
      // Chapter 2 evidence — hidden during Chapter 1 bakery visits.
      isVisible: (flags) => flags.chapter1TransitionSeen,
    },
  ],
};

/**
 * Uhrmacherwerkstatt — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Tuned for mobile tap targets with minimal overlap between adjacent objects.
 */
export const clockmakerWorkshopScene: Scene = {
  id: 'clockmaker-workshop',
  name: 'Uhrmacherwerkstatt',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/clockmaker-workshop.png'),
  hotspots: [
    {
      id: 'order-archive',
      label: 'Bestellarchiv',
      inspectionText:
        'Ein Ordner mit nummerierten Zahnrad-Bestellungen. Alles säuberlich sortiert.',
      // Shelf binders above the desk; kept clear of the wall blueprint.
      rect: { x: 48, y: 15, width: 16, height: 11 },
    },
    {
      id: 'old-clocks',
      label: 'Alte Uhren',
      inspectionText:
        'Bei den ganzen Uhren müsste Papa eigentlich immer wissen, wie spät es ist.',
      // Grandfather clock on the far right; kept clear of Papa's body hitbox.
      rect: { x: 91, y: 10, width: 8, height: 34 },
    },
    {
      id: 'technical-blueprint',
      label: 'Technischer Bauplan',
      inspectionText:
        'Ein sauber gezeichneter Bauplan des Diagnosemechanismus.',
      // Gear schematic pinned on the back wall.
      rect: { x: 68, y: 27, width: 12, height: 11 },
    },
    {
      id: 'diagnostic-mechanism',
      label: 'Diagnosemechanismus',
      inspectionText:
        'Ein sorgfältig aufgebauter Diagnosemechanismus. Ein Zahnrad fehlt deutlich sichtbar.',
      // Brass gear assembly; ends above the notebook.
      rect: { x: 33, y: 33, width: 13, height: 13 },
    },
    {
      id: 'cancellation-document',
      label: 'Storno-Unterlage',
      inspectionText:
        'Ein einzelnes Blatt ragt aus dem Archiv: ein Storno-Vermerk.',
      // Paper tray on the desk; kept left of Papa.
      rect: { x: 55, y: 38, width: 11, height: 8 },
    },
    {
      id: 'drink',
      label: 'Getränk',
      inspectionText:
        'Ein angebrochenes Kristallweizen. Na, da haben sich Mama und Papa mal wieder abgesprochen.',
      // Mug near the window; ambient, kept off the notebook.
      rect: { x: 13, y: 46, width: 9, height: 9 },
    },
    {
      id: 'clockmaker-notebook',
      label: 'Uhrmacher-Notizbuch',
      inspectionText:
        'Papas Notizbuch. Darin stehen Grundsätze zu Zahnrädern und Materialien.',
      // Open notebook on the green mat; below the mechanism.
      rect: { x: 23, y: 49, width: 13, height: 9 },
    },
    {
      id: 'workshop-magnet',
      label: 'Magnet',
      inspectionText: 'Ein kleiner, aber überraschend kräftiger Hufeisenmagnet.',
      // Red horseshoe on the mat; clear of screwdriver and spanner.
      rect: { x: 41, y: 50, width: 8, height: 5 },
    },
    {
      id: 'workshop-screwdriver',
      label: 'Schraubenzieher',
      inspectionText: 'Ein stabiler Schraubenzieher mit einem Holzgriff.',
      // Horizontal shaft + wooden handle; below the metal samples.
      rect: { x: 50.5, y: 52, width: 11.5, height: 5 },
    },
    {
      id: 'workshop-damaged-spanner',
      label: 'Beschädigter Schraubenschlüssel',
      inspectionText:
        'Ein beschädigter Schraubenschlüssel auf der Werkbank. An einer Backe fehlt ein kleines Metallstück.',
      // Foreground tool on the mat, south of notebook / SW of magnet.
      rect: { x: 37, y: 56, width: 9, height: 5 },
    },
    {
      id: 'brass-sample',
      label: 'Messingprobe',
      inspectionText: 'Eine rechteckige Messingprobe mit warmem Goldton.',
      // Gold block behind the screwdriver; clear of steel and tools.
      rect: { x: 53, y: 46.5, width: 6, height: 5 },
    },
    {
      id: 'steel-sample',
      label: 'Stahlprobe',
      inspectionText: 'Eine rechteckige Metallprobe mit silbrig grauer Oberfläche.',
      // Silver block beside brass; kept left of Papa's body hitbox.
      rect: { x: 60, y: 46.5, width: 6.5, height: 5 },
    },
  ],
};

/**
 * Postamt — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Centers from artwork inspection; boxes sized for mobile taps without
 * overlapping Schwester (lower-right floor) or neighboring counter objects.
 */
export const postOfficeScene: Scene = {
  id: 'post-office',
  name: 'Postamt',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/post-office.png'),
  hotspots: [
    {
      id: 'pickup-ledger',
      label: 'Abholliste',
      inspectionText:
        'Ein aufgeschlagenes Abholbuch. Die Empfängernamen fehlen – nur die Paketnummern stehen da.',
      // Center ~47%, 51% — widened to cover the full open book.
      rect: { x: 37, y: 47, width: 20, height: 9 },
    },
    {
      id: 'letter-tray',
      label: 'Briefablage',
      inspectionText:
        'Eine Holzablage mit Briefen und Notizen. Zwei Zettel wirken besonders interessant.',
      // Center ~27%, 46%
      rect: { x: 21, y: 42, width: 13, height: 9 },
    },
    {
      id: 'notice-board',
      label: 'Aushangbrett',
      inspectionText:
        'Am Pfeiler hängt ein Aushangbrett mit ein paar Zetteln.',
      // Center ~93%, 29%
      rect: { x: 88, y: 22, width: 10, height: 16 },
    },
    {
      id: 'mail-sorting',
      label: 'Sortierfächer',
      inspectionText:
        'Sogar die Briefe sind ordentlich einsortiert. Nicht schlecht!',
      // Center ~58%, 29%
      rect: { x: 48, y: 20, width: 20, height: 16 },
    },
    {
      id: 'string-spool',
      label: 'Schnurrolle',
      inspectionText: 'Eine Rolle robuster Paketschnur liegt auf dem Tresen.',
      // Center ~65%, 49%
      rect: { x: 61, y: 46, width: 8, height: 7 },
    },
    {
      id: 'torn-letter',
      label: 'Zerrissener Brief',
      inspectionText:
        'Ein zerrissenes Briefstück mit einem roten Siegel. Die andere Hälfte fehlt.',
      // Counter letter; enlarged for mobile taps, clear of scale/string/Schwester hitbox.
      rect: { x: 72, y: 46, width: 12, height: 9 },
    },
    {
      id: 'service-bell',
      label: 'Klingel',
      inspectionText:
        'Wie oft kannst du wohl klingeln, bis deine Schwester genervt ist?',
      // Center ~15%, 50%
      rect: { x: 11, y: 46, width: 8, height: 8 },
    },
    {
      id: 'postal-scale',
      label: 'Briefwaage',
      inspectionText:
        'Eine alte Briefwaage aus Messing. Sie steht still, als warte sie auf das nächste Päckchen.',
      // Center ~77%, 42%
      rect: { x: 72, y: 36, width: 10, height: 10 },
    },
    {
      id: 'postal-trunk',
      label: 'Fundkiste',
      inspectionText:
        'Eine offene Fundkiste neben dem Tresen. Darin liegen vergessene Kleinteile und ein kleines Holzstück.',
      // Center ~10%, 87% — existing depicted trunk/chest area.
      rect: { x: 2, y: 78, width: 20, height: 18 },
    },
    {
      id: 'wall-map',
      label: 'Wandkarte',
      inspectionText:
        'Eine Karte von Winterheim und Umgebung. Rote Linien verbinden die Orte wie Postwege.',
      // Center ~34%, 28%
      rect: { x: 28, y: 22, width: 12, height: 12 },
    },
  ],
};

/**
 * Meisterdetektei — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Tuned from artwork inspection for mobile taps without covering the detective.
 */
export const detectiveOfficeScene: Scene = {
  id: 'detective-office',
  name: 'Meisterdetektei',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/detective-office.png'),
  hotspots: [
    {
      id: 'evidence-board',
      label: 'Ermittlungsbrett',
      inspectionText:
        'Ganz schön viele Bilder, Fäden und Fragezeichen. Sieht zumindest professionell aus.',
      // Corkboard under the Meisterdetektei sign.
      rect: { x: 24, y: 11, width: 40, height: 26 },
    },
    {
      id: 'package-wrapping',
      label: 'Verpackungspapier',
      inspectionText:
        'Ein Stück beschädigtes Verpackungspapier. Auf einem Teil des Versandetiketts ist noch W-17 zu erkennen.',
      // Torn wrapping on the desk, right of the map.
      rect: { x: 40, y: 53, width: 12, height: 8 },
    },
    {
      id: 'magnifying-glass',
      label: 'Lupe',
      inspectionText:
        'Eine Lupe mit einem Messingrahmen. Damit lassen sich selbst kleinste Details erkennen.',
      // Brass loupe on the desk surface.
      rect: { x: 30, y: 59, width: 11, height: 8 },
    },
    {
      id: 'black-feather',
      label: 'Schwarze Feder',
      inspectionText:
        'Eine einzelne schwarze Feder. Sie wurde in der Nähe der Bank gefunden – mehr weiß niemand.',
      // Feather right of the wrapping/loupe cluster.
      rect: { x: 48, y: 62, width: 11, height: 7 },
    },
    {
      id: 'detective-notebook',
      label: 'Detektiv-Notizbuch',
      inspectionText:
        'Ein dickes Ledernotizbuch mit eingeprägter Lupe. Die Einträge klingen sehr selbstbewusst.',
      // Leather notebook on the left desk edge.
      rect: { x: 6, y: 62, width: 16, height: 11 },
    },
    {
      id: 'desk-village-map',
      label: 'Dorfkarte',
      inspectionText:
        'Eine handgezeichnete Karte von Winterheim. Mehrere Kreise und Fragezeichen, aber keine klare Spur.',
      // Map on the upper desk; kept clear of the coffee mug to the left.
      rect: { x: 18, y: 51, width: 20, height: 8 },
    },
    {
      id: 'detective-diploma',
      label: 'Detektiv-Diplom',
      inspectionText:
        'Ein Meisterdetektiv-Diplom, das er sich einfach selbst ausgestellt hat. Natürlich.',
      // Framed certificate on the left wall/shelf.
      rect: { x: 2, y: 25, width: 14, height: 11 },
    },
    {
      id: 'filing-cabinet',
      label: 'Aktenschrank',
      inspectionText:
        'Ein metallener Aktenschrank. Die oberste Schublade ist mit einem Vorhängeschloss gesichert.',
      // Locked cabinet near the window.
      rect: { x: 69, y: 24, width: 15, height: 30 },
    },
    {
      id: 'coffee-mug',
      label: 'Kaffeetasse',
      inspectionText:
        'Ermittlungspause. Wahrscheinlich hat er sich die auch redlich verdient.',
      // Mug by the green banker's lamp; separated from the desk map.
      rect: { x: 10, y: 49, width: 7, height: 8 },
    },
  ],
};

/**
 * Fitnessstudio — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Shoe, mirror and leash are intentionally separated for independent mobile taps.
 */
export const gymScene: Scene = {
  id: 'gym',
  name: 'Fitnessstudio',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/gym.png'),
  hotspots: [
    {
      id: 'dirty-shoe',
      label: 'Schmutziger Schuh',
      inspectionText:
        'Ein schmutziger Sportschuh. An der Sohle klebt noch Erde vom Dorfplatz.',
      // Full visible sneaker; kept clear of mirror (y≥69) and leash (x≥38).
      rect: { x: 24, y: 54, width: 13, height: 14 },
    },
    {
      id: 'pocket-mirror',
      label: 'Taschenspiegel',
      inspectionText:
        'Ein kleiner aufklappbarer Spiegel mit einem Messingrahmen.',
      // Open brass compact left of the shoe.
      rect: { x: 15, y: 69, width: 10, height: 8 },
    },
    {
      id: 'dog-leash',
      label: 'Hundeleine',
      inspectionText:
        'Eine rote Hundeleine mit einem stabilen Metallverschluss.',
      // Coiled red leash right of the shoe cluster.
      rect: { x: 38, y: 69, width: 12, height: 9 },
    },
    {
      id: 'training-plan',
      label: 'Trainingsplan',
      inspectionText:
        'Brust und Bizeps sind besonders ausführlich geplant. Bei Cardio sieht es etwas dürftig aus.',
      // Chalkboard on the left wall.
      rect: { x: 14, y: 20, width: 16, height: 14 },
    },
    {
      id: 'dumbbells',
      label: 'Hantelregal',
      inspectionText:
        'Ein Regal voller Hanteln. Hier trainiert jemand ernsthaft – oder zumindest laut.',
      // Dumbbell rack left of the training bench.
      rect: { x: 10, y: 36, width: 18, height: 14 },
    },
    {
      id: 'training-bench',
      label: 'Trainingsbank',
      inspectionText:
        'Eine verstellbare Trainingsbank. Darauf liegt ein Handtuch, als wäre gerade Pause.',
      // Adjustable bench in the room center.
      rect: { x: 38, y: 44, width: 18, height: 16 },
    },
    {
      id: 'locker',
      label: 'Spind',
      inspectionText:
        'Ein Metallspind mit Weihnachtsmütze oben drauf. Drinnen klappert irgendetwas Harmloses.',
      // Lockers under the window wall.
      rect: { x: 54, y: 22, width: 14, height: 26 },
    },
    {
      id: 'water-bottle',
      label: 'Wasserflasche',
      inspectionText:
        'Eine mattschwarze Trinkflasche mit Hantel-Symbol. Noch halb voll.',
      // Bottle on the far left of the foreground bench.
      rect: { x: 2, y: 60, width: 9, height: 12 },
    },
    {
      id: 'trophy',
      label: 'Pokal',
      inspectionText:
        'Ein kleiner goldener Pokal. Die Gravur ist unleserlich – absichtlich?',
      // Trophy on the high left shelf.
      rect: { x: 1, y: 5, width: 10, height: 10 },
    },
  ],
};

/**
 * Holzlager — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Package, frame and key remain baked into the background after pickup.
 * The dog is a separate character placement, not a background hotspot.
 */
export const woodStorageScene: Scene = {
  id: 'wood-storage',
  name: 'Holzlager',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/wood-storage.png'),
  // Artistic full-scene atmosphere (title intensity), not roof-accurate masking.
  snowfall: 'title',
  hotspots: [
    {
      id: 'package-w17',
      label: 'Paket W-17',
      inspectionText:
        'Ein aufgerissenes Paket mit dem Etikett W-17. Der Hund bewacht seine Sammlung offenbar sehr ernst.',
      // Torn package on the blanket, center-back (incl. W-17 label and ribbon).
      rect: { x: 40, y: 42, width: 24, height: 12 },
    },
    {
      id: 'picture-frame',
      label: 'Bilderrahmen',
      inspectionText:
        'Ein schlichter Holzrahmen. Das Motiv zeigt vorerst nur eine winterliche Landschaft.',
      // Frame resting on the left side of the red blanket.
      rect: { x: 24, y: 48, width: 14, height: 13 },
    },
    {
      id: 'hideout-key',
      label: 'Alter Schlüssel',
      inspectionText:
        'Ein schwerer, verzierter Schlüssel liegt mitten in der Hundeschatzkammer.',
      // Ornate key on the blanket in front of the package.
      rect: { x: 38, y: 57, width: 12, height: 7 },
    },
    {
      id: 'socks',
      label: 'Socken',
      inspectionText:
        'Was genau Sammy an getragenen Socken so faszinierend findet, wirst du wohl nie verstehen.',
      // White knit socks with red stripes on the floor right of the blanket.
      rect: { x: 52, y: 64, width: 15, height: 8 },
    },
    {
      id: 'slippers',
      label: 'Hausschuhe',
      inspectionText:
        'Natürlich liegen hier auch Schuhe. Wenigstens sind es diesmal nicht deine.',
      // Blue plaid slippers with fleece lining, right of the socks.
      rect: { x: 68, y: 61, width: 16, height: 9 },
    },
    {
      id: 'firewood',
      label: 'Brennholz',
      inspectionText:
        'Ein ordentlicher Holzstoß. Wenigstens einer hier hat System.',
      // Log stack filling the right side of the shed.
      rect: { x: 74, y: 28, width: 24, height: 36 },
    },
    {
      id: 'shelf',
      label: 'Regal',
      inspectionText:
        'Ein Regal voller nützlicher und weniger nützlicher Vorräte. Der Hund hat selektiv geplündert.',
      // Full shelving unit on the back wall, including left support and crate.
      rect: { x: 34, y: 15, width: 40, height: 27 },
    },
    {
      id: 'hideout-paw-prints',
      label: 'Pfotenabdrücke',
      inspectionText:
        'Frische Pfotenabdrücke führen direkt zur Decke. Die Spur endet genau hier.',
      // Paw trail from the foreground toward the blanket.
      rect: { x: 34, y: 78, width: 28, height: 14 },
    },
  ],
};

/**
 * Gasthaus — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Wirt and Köchin are placed via characterPlacements, not as background hotspots.
 */
export const tavernScene: Scene = {
  id: 'tavern',
  name: 'Gasthaus zum letzten Schluck',
  description:
    'Warme Kaminluft, der Duft von Gewürzen und ein leises Knistern im Hintergrund. Hier lässt es sich offenbar auch bei stillstehender Zeit ganz gut aushalten.',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/tavern.png'),
  hotspots: [
    {
      id: 'bookshelf',
      label: 'Bücherregal',
      inspectionText:
        'Ein großes, schweres Holzregal voller Bücher, Krüge und kleiner Schachteln. An seiner Seitenwand befinden sich einige Messingverzierungen.',
      // Tall shelf right of the fireplace; kept clear of the mantel and left barrel.
      rect: { x: 14, y: 12, width: 18, height: 34 },
    },
    {
      id: 'window-sill',
      label: 'Fensterbank',
      inspectionText:
        'Auf der Fensterbank stehen eine Laterne und winterliche Pflanzen. Draußen liegt Winterheim unter einer dicken Schneedecke.',
      // Window ledge with lantern and plant above the seating nook.
      rect: { x: 34, y: 24, width: 18, height: 10 },
    },
    {
      id: 'fireplace-mantel',
      label: 'Kaminablage',
      inspectionText:
        'Kerzen, Tannenzweige und ein kleiner Hirsch schmücken die Kaminablage. Das Feuer darunter verbreitet eine angenehme Wärme.',
      // Mantel shelf above the firebox; ends before the bookshelf (no HS overlap).
      rect: { x: 1, y: 27, width: 13, height: 10 },
    },
    {
      id: 'bar-counter',
      label: 'Tresen',
      inspectionText:
        'Ein massiver Holztresen mit Krügen, einem Tablett und allerlei Kleinigkeiten. Hier wurde bestimmt schon der eine oder andere lustige Abend verbracht.',
      // Countertop left of Wirt's head/torso hitbox (characters win overlaps).
      rect: { x: 58, y: 48, width: 22, height: 7 },
    },
    {
      id: 'door-shelf',
      label: 'Türablage',
      inspectionText:
        'Eine kleine Ablage im Eingangsbereich zur Küche. Darauf stehen eine Laterne und eine Vase.',
      // Small side table immediately left of the kitchen arch.
      rect: { x: 54, y: 36, width: 11, height: 12 },
    },
    {
      id: 'barrels-left',
      label: 'Fässer',
      inspectionText:
        'Mehrere Holzfässer. Was wohl darin ist? Bei diesem Wirt hast du da so eine Vermutung.',
      // Barrel between fireplace and bookshelf; kept left of Köchin hitbox.
      rect: { x: 14, y: 53, width: 10, height: 13 },
    },
    {
      id: 'barrels-right',
      label: 'Fässer',
      inspectionText:
        'Mehrere Holzfässer. Was wohl darin ist? Bei diesem Wirt hast du da so eine Vermutung.',
      // Foreground barrel/sack; kept right of Wirt hitbox.
      rect: { x: 91, y: 82, width: 9, height: 14 },
    },
    {
      id: 'floor-gap',
      label: 'Bodenspalte',
      inspectionText:
        'Zwischen den Holzdielen steckt eine kleine Glasplatte mit einem metallischen Rahmen. Mit den Fingern kommst du allerdings nicht tief genug hinein.',
      // Plank crack between the NPCs; slightly taller for touch, clear of Wirt.
      rect: { x: 38, y: 79, width: 28, height: 7 },
    },
    {
      id: 'seating-bench',
      label: 'Sitzbank',
      inspectionText:
        'Eine gemütliche Sitzbank am Fenster, mit Kissen und einem kleinen Tisch davor. Hier könnte man es sich stundenlang gemütlich machen.',
      // Visible table/bench right of Köchin hitbox (character taps win overlaps).
      rect: { x: 43, y: 48, width: 12, height: 11 },
    },
    {
      id: 'kitchen-area',
      label: 'Küchenbereich',
      inspectionText:
        'Aus der Küche duftet es nach Gewürzen und etwas frisch Gekochtem. Natürlich wurde auch hier weihnachtlich dekoriert.',
      // Lit kitchen visible through the arched opening; above Köchin's torso.
      rect: { x: 64, y: 26, width: 14, height: 13 },
    },
  ],
};

/**
 * Weihnachtscafé — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Beste Freundin is placed via characterPlacements, not as a background hotspot.
 */
export const cafeScene: Scene = {
  id: 'cafe',
  name: 'Weihnachtscafé',
  description:
    'Es duftet nach frisch gebrühtem Kaffee und süßem Gebäck. Hinter den großen Fenstern liegt das verschneite Winterheim.',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/cafe.png'),
  hotspots: [
    {
      id: 'cafe-menu',
      label: 'Speisekarte',
      inspectionText:
        'Die Preise scheinen trotz stillstehender Zeit ganz normal weiterzubestehen. Schade eigentlich.',
      // Large chalkboard on the upper left wall.
      rect: { x: 4, y: 14, width: 24, height: 18 },
    },
    {
      id: 'cafe-coffee-machine',
      label: 'Kaffeemaschine',
      inspectionText: 'Offenbar das wichtigste Gerät im ganzen Café.',
      // Espresso machine behind the cake counter.
      rect: { x: 14, y: 32, width: 16, height: 10 },
    },
    {
      id: 'cafe-cake-counter',
      label: 'Kuchentheke',
      inspectionText:
        'All diese Kuchen sehen verdächtig lecker aus. Ermittlungen machen hungrig.',
      // Illuminated pastry display on the left counter.
      rect: { x: 6, y: 44, width: 26, height: 16 },
    },
    {
      id: 'cafe-noticeboard',
      label: 'Pinnwand',
      inspectionText:
        'Alte Fotos, kleine Zettel und Postkarten aus Winterheim.',
      // Corkboard between coffee station and window curtains.
      rect: { x: 34, y: 25, width: 12, height: 12 },
    },
    {
      id: 'cafe-window',
      label: 'Fenster',
      inspectionText:
        'Draußen liegt Winterheim unter einer dicken Schneedecke. Alles wirkt vollkommen still.',
      // Large arched window overlooking the snowy square.
      rect: { x: 58, y: 18, width: 36, height: 26 },
    },
    {
      id: 'cafe-seating-area',
      label: 'Sitzgruppe',
      inspectionText:
        'Ein gemütliches Plätzchen für einen kurzen Kaffee. Also ungefähr drei bis vier Stunden.',
      // Right-side armchairs/tables; kept clear of the central NPC.
      rect: { x: 72, y: 62, width: 24, height: 26 },
    },
  ],
};

/**
 * Geheimer Vorbereitungsraum — hotspot rects are percentages of the rendered PNG (1024×1536).
 * Accessible only via the unlocked tavern bookshelf passage; not on the village map.
 */
export const preparationRoomScene: Scene = {
  id: 'preparation-room',
  name: 'Geheimer Vorbereitungsraum',
  description:
    'Überall liegen Entwürfe, Schriftrollen und verpackte Geschenke. Offenbar wurde hier schon seit längerer Zeit etwas vorbereitet.',
  aspectRatio: 1024 / 1536,
  illustrationSrc: publicUrl('scenes/preparation-room.png'),
  hotspots: [
    {
      id: 'preparation-room-exit',
      label: 'Durchgang zum Gasthaus',
      inspectionText:
        'Durch den geheimen Durchgang gelangst du zurück ins Gasthaus.',
      // Tall doorway on the far left with the tavern visible beyond.
      rect: { x: 1, y: 16, width: 16, height: 43 },
    },
    {
      id: 'preparation-room-scrolls',
      label: 'Schriftrollen',
      inspectionText:
        'Zusammengerollte Entwürfe und alte Notizen. Jemand hat hier offenbar eine ganze Menge geplant.',
      // Barrel of rolled parchments between doorway and drawer cabinet.
      rect: { x: 21, y: 31, width: 9, height: 22 },
    },
    {
      id: 'preparation-room-drawers',
      label: 'Schubladenschrank',
      inspectionText:
        'Ein alter Schrank mit vielen kleinen, beschrifteten Schubladen. Eine der Schubladen scheint nicht ganz richtig zu schließen.',
      // Visible bank of small wooden drawers (above the workbench line).
      rect: { x: 31, y: 29, width: 20, height: 12 },
    },
    {
      id: 'preparation-room-snow-globe',
      label: 'Schneekugel',
      inspectionText:
        'Eine kleine Schneekugel mit einem verschneiten Tannenbaum. Selbst die winzigen Schneeflocken darin scheinen vollkommen stillzustehen.',
      // Glass dome with miniature tree on top of the drawer cabinet.
      rect: { x: 40, y: 22, width: 10, height: 7 },
    },
    {
      id: 'preparation-room-sketches',
      label: 'Entwürfe',
      inspectionText:
        'An der Wand hängen Zeichnungen von Gebäuden, Schneeflocken und merkwürdigen Vorrichtungen. Einige Motive kommen dir erstaunlich bekannt vor.',
      // Parchment sketches pinned to the wall above the workbench.
      rect: { x: 58, y: 20, width: 40, height: 9 },
    },
    {
      id: 'preparation-room-viewer',
      label: 'Bildbetrachter',
      inspectionText:
        'Ein antikes optisches Gerät aus Holz und Messing. An seiner Seite befindet sich ein schmaler Einschub für eine Glasplatte.',
      // Brass-and-wood optical device including the lens on the workbench.
      rect: { x: 65, y: 29, width: 24, height: 16 },
    },
    {
      id: 'preparation-room-slide-box',
      label: 'Glasplattenkiste',
      inspectionText:
        'Eine kleine Kiste mit alten Glasplatten. Einige sind zerkratzt, andere noch unbeschriftet. Offenbar wurde hier mit verschiedenen Bildern experimentiert.',
      // Open wooden box of glass plates immediately right of the viewer.
      rect: { x: 90, y: 41, width: 9, height: 8 },
    },
    {
      id: 'preparation-room-gifts',
      label: 'Geschenke',
      inspectionText:
        'Mehrere sorgfältig verpackte Geschenke. Irgendjemand scheint sich hier sehr viel Mühe gegeben zu haben.',
      // Wrapped presents underneath the right-hand workbench.
      rect: { x: 75, y: 52, width: 20, height: 17 },
    },
  ],
};

/**
 * Glockenturm innen — hotspot rects are percentages of the rendered PNG (1025×1534).
 * Accessible after the D7.2 Chapter 5 transition (E1.1).
 */
export const clockTowerScene: Scene = {
  id: 'clock-tower',
  name: 'Glockenturm',
  description:
    'Gewaltige Zahnräder, messingfarbene Verzierungen und ein großes Pendel bestimmen das Innere des Glockenturms. Durch die hohen Fenster blickst du auf das verschneite Winterheim. Das Uhrwerk steht vollkommen still.',
  aspectRatio: 1025 / 1534,
  illustrationSrc: publicUrl('scenes/clock-tower.png'),
  hotspots: [
    {
      id: 'clock-tower-window',
      label: 'Fenster',
      inspectionText:
        'Von hier oben kannst du fast ganz Winterheim überblicken. Das verschneite Dorf liegt ruhig unter dem nächtlichen Himmel.',
      // Large arched window on the left overlooking the village.
      rect: { x: 1, y: 8, width: 27, height: 40 },
    },
    {
      id: 'clock-tower-bell',
      label: 'Glocke',
      inspectionText: 'Die große Glocke hängt reglos über dem Uhrwerk.',
      // Brass bell hanging in the upper-right beams.
      rect: { x: 70, y: 1, width: 26, height: 16 },
    },
    {
      id: 'clock-tower-mechanism',
      label: 'Großes Uhrwerk',
      inspectionText:
        'Fünf runde Fassungen umgeben das Zentrum des gewaltigen Uhrwerks. Alle fünf sind leer.',
      // Central gear assembly with five empty memory sockets.
      rect: { x: 28, y: 20, width: 44, height: 34 },
    },
    {
      id: 'clock-tower-pendulum',
      label: 'Pendel',
      inspectionText: 'Das Pendel hängt reglos zwischen den Zahnrädern.',
      // Golden pendulum disc below the main mechanism.
      rect: { x: 36, y: 55, width: 28, height: 16 },
    },
    {
      id: 'clock-tower-desk',
      label: 'Arbeitstisch',
      inspectionText:
        'Auf dem Arbeitstisch liegen verschiedene Zeichnungen und handschriftliche Aufzeichnungen.',
      // Tabletop only: drawings, books and notes — above stool/chest.
      rect: { x: 3, y: 61, width: 29, height: 13 },
    },
    {
      id: 'clock-tower-snow-globe',
      label: 'Schneekugel',
      inspectionText:
        'In der kleinen Schneekugel erkennst du Winterheim wieder. Sie sieht genauso aus wie der Ort, an dem du gerade stehst.',
      // On the workbench between notes and tools.
      rect: { x: 24, y: 53, width: 12, height: 13 },
      decorationSrc: SNOW_GLOBE_IMAGE_SRC,
    },
    {
      id: 'clock-tower-tools',
      label: 'Werkzeuge',
      inspectionText:
        'Hier liegen einige Werkzeuge. Offenbar wurde bis zuletzt am Uhrwerk gearbeitet.',
      // Small tools on the right edge of the workbench surface (not the stool).
      rect: { x: 33, y: 65, width: 11, height: 8 },
    },
    {
      id: 'clock-tower-exit',
      label: 'Turmtür',
      inspectionText:
        'Durch den steinernen Torbogen gelangst du zurück zum Dorfplatz.',
      // Doorway arch and staircase only — above the red carpet.
      rect: { x: 78, y: 38, width: 20, height: 34 },
    },
  ],
};

export const SCENES: Record<SceneId, Scene> = {
  'start-cabin': startCabinScene,
  'village-square': villageSquareScene,
  bakery: bakeryScene,
  'clockmaker-workshop': clockmakerWorkshopScene,
  'post-office': postOfficeScene,
  'detective-office': detectiveOfficeScene,
  gym: gymScene,
  'wood-storage': woodStorageScene,
  tavern: tavernScene,
  cafe: cafeScene,
  'preparation-room': preparationRoomScene,
  'clock-tower': clockTowerScene,
};

export function isSceneId(value: string): value is SceneId {
  return (
    value === 'start-cabin' ||
    value === 'village-square' ||
    value === 'bakery' ||
    value === 'clockmaker-workshop' ||
    value === 'post-office' ||
    value === 'detective-office' ||
    value === 'gym' ||
    value === 'wood-storage' ||
    value === 'tavern' ||
    value === 'cafe' ||
    value === 'preparation-room' ||
    value === 'clock-tower'
  );
}

export function getScene(sceneId: string): Scene {
  if (isSceneId(sceneId)) {
    return SCENES[sceneId];
  }

  return startCabinScene;
}

export const initialScene: Scene = startCabinScene;
