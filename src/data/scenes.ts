import { publicUrl } from '../assets/publicUrl';
import type { Scene } from './types';

export type SceneId = 'start-cabin' | 'village-square' | 'bakery';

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
        'Ein versiegelter Brief. Die Handschrift kommt dir bekannt vor.',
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
        'Das Feuer knistert gemütlich. Zumindest musst du hier nicht frieren.',
      rect: { x: 1, y: 16, width: 23, height: 28 },
    },
    {
      id: 'bed',
      label: 'Bett',
      inspectionText:
        'Sieht ziemlich gemütlich aus. Aber du hast gerade andere Dinge zu tun.',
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
  hotspots: [
    {
      id: 'christmas-tree',
      label: 'Weihnachtsbaum',
      inspectionText:
        'Ein wunderschön geschmückter Weihnachtsbaum. Hier hat sich jemand wirklich Mühe gegeben.',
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
        'Aus der Bäckerei duftet es nach frisch gebackenen Plätzchen. Irgendwie kommt dir dieser Duft bekannt vor.',
      rect: { x: 2, y: 22, width: 28, height: 33 },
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
      inspectionText: 'Bei dem Duft könntest du direkt alle aufessen.',
      rect: { x: 28, y: 39, width: 26, height: 12 },
    },
    {
      id: 'oven',
      label: 'Steinofen',
      inspectionText:
        'Hier ist es mindestens genauso gemütlich wie in der Starthütte.',
      rect: { x: 38, y: 18, width: 30, height: 24 },
    },
    {
      id: 'recipe-book',
      label: 'Rezeptbuch',
      inspectionText: 'Ein dickes Buch voller handgeschriebener Rezepte.',
      rect: { x: 68, y: 36, width: 22, height: 15 },
    },
    {
      id: 'wheat-beer',
      label: 'Kristallweizen',
      inspectionText:
        'Natürlich. Das hätte dich jetzt auch gewundert, wenn hier keins gestanden hätte.',
      rect: { x: 55, y: 34, width: 11, height: 15 },
    },
    {
      id: 'flour-sacks',
      label: 'Mehlsäcke',
      inspectionText:
        'Genug Mehl, um das ganze Dorf mit Plätzchen zu versorgen.',
      rect: { x: 5, y: 52, width: 24, height: 22 },
    },
  ],
};

export const SCENES: Record<SceneId, Scene> = {
  'start-cabin': startCabinScene,
  'village-square': villageSquareScene,
  bakery: bakeryScene,
};

export function isSceneId(value: string): value is SceneId {
  return (
    value === 'start-cabin' || value === 'village-square' || value === 'bakery'
  );
}

export function getScene(sceneId: string): Scene {
  if (isSceneId(sceneId)) {
    return SCENES[sceneId];
  }

  return startCabinScene;
}

export const initialScene: Scene = startCabinScene;
