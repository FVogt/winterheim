import type { ProgressFlags } from '../game/types';

export type DialogueTopicId =
  | 'where-am-i'
  | 'clock-wrong'
  | 'missing-boyfriend'
  | 'kristallweizen';

export type DialogueTopic = {
  id: DialogueTopicId;
  label: string;
  response: string;
  /** Flags set the first time this topic response is read. */
  unlockFlags?: Array<keyof ProgressFlags>;
};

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
      response:
        'In Winterheim natürlich! Aber wie du hierhergekommen bist, das soll dir jemand anderes erklären.',
    },
    {
      id: 'clock-wrong',
      label: 'Was stimmt mit der Uhr nicht?',
      response:
        'Die Uhr? Die steht seit einem seltsamen Lichtblitz still. Dein Papa versucht schon herauszufinden, was passiert ist.',
      unlockFlags: [
        'learnedMysteriousFlash',
        'learnedFatherInvestigatesClock',
      ],
    },
    {
      id: 'missing-boyfriend',
      label: 'Wo ist mein Freund?',
      response:
        'Er wollte noch etwas am Glockenturm erledigen. Aber seit diesem Lichtblitz habe ich ihn nicht mehr gesehen. Langsam mache ich mir wirklich Sorgen.',
      unlockFlags: ['learnedMissingBoyfriendAtTower'],
    },
    {
      id: 'kristallweizen',
      label: 'Hast du eigentlich ein Kristallweizen hier?',
      response:
        'Ein Kristallweizen um diese Uhrzeit? Ach, was soll\'s. Hier ist ja sowieso immer dieselbe Uhrzeit.',
    },
  ],
};

export const DIALOGUES: Record<string, DialogueDefinition> = {
  mama: MAMA_DIALOGUE,
};
