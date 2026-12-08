import type { ProgressFlags } from '../game/types';

export type HintGroupId =
  | 'find-key'
  | 'unlock-drawer'
  | 'solve-symbol-lock'
  | 'activate-village'
  | 'solve-door-lock'
  | 'leave-cabin'
  | 'visit-mama'
  | 'visit-papa';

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
      'Vielleicht weiß Papa mehr über den Lichtblitz und die stehen gebliebene Uhr.',
      'Suche als Nächstes die Uhrmacherwerkstatt auf.',
    ],
  },
};

/**
 * Earliest incomplete step. After Mama's key topics, guides toward Papa.
 */
export function getActiveHintGroupId(flags: ProgressFlags): HintGroupId | null {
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

  return 'visit-papa';
}
