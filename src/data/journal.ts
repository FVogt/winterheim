import type { ProgressFlags } from '../game/types';

export type JournalClue = {
  id: string;
  text: string;
  source: string;
  isAvailable: (flags: ProgressFlags) => boolean;
};

export type JournalQuestion = {
  id: string;
  text: string;
  isAvailable: (flags: ProgressFlags) => boolean;
};

export type JournalContent = {
  chapter: number;
  chapterTitle: string;
  clues: Array<{ id: string; text: string; source: string }>;
  questions: Array<{ id: string; text: string }>;
  objective: string;
  /** Development-only note; null in production builds. */
  developmentNote: string | null;
};

const CHAPTER_TITLES: Record<number, string> = {
  1: 'Eine fremde Welt',
  2: 'Der Fall der verschwundenen Teile',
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
    text: 'Mein Freund wollte noch etwas am Glockenturm erledigen. Seit dem Lichtblitz wurde er nicht mehr gesehen.',
    source: 'Mama',
    isAvailable: (flags) => flags.learnedMissingBoyfriendAtTower,
  },
];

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

    return 'Sprich mit Mama über die Weihnachtsuhr und das Verschwinden deines Freundes.';
  }

  return 'Besuche Papa in seiner Uhrmacherwerkstatt.';
}

export function getJournalContent(
  chapter: number,
  flags: ProgressFlags,
): JournalContent {
  const safeChapter = chapter >= 2 ? chapter : 1;

  return {
    chapter: safeChapter,
    chapterTitle: CHAPTER_TITLES[safeChapter] ?? `Kapitel ${safeChapter}`,
    clues: JOURNAL_CLUES.filter((clue) => clue.isAvailable(flags)).map(
      (clue) => ({
        id: clue.id,
        text: clue.text,
        source: clue.source,
      }),
    ),
    questions: JOURNAL_QUESTIONS.filter((question) =>
      question.isAvailable(flags),
    ).map((question) => ({
      id: question.id,
      text: question.text,
    })),
    objective: getJournalObjective(flags),
    developmentNote:
      import.meta.env.DEV && hasCompletedChapter1MamaTopics(flags)
        ? 'Entwicklungsstand: Die Uhrmacherwerkstatt folgt im nächsten Paket.'
        : null,
  };
}
