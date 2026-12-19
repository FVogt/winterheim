export type StorySpeaker = 'player' | 'npc' | 'narrator';

export type StoryLine = {
  speaker: StorySpeaker;
  /** Display name for npc lines; ignored for player/narrator. */
  speakerName?: string;
  text: string;
  /**
   * Optional per-line portrait override (character id from CHARACTERS).
   * Used when a sequence switches speakers; falls back to sequence.npcId.
   */
  portraitNpcId?: string;
};

export type StorySequenceId =
  | 'gear-handover'
  | 'photo-to-papa'
  | 'photo-to-schwester'
  | 'torn-message'
  | 'torn-message-open'
  | 'bruder-package-theft'
  | 'bruder-secret-meetings'
  | 'intro-mama'
  | 'intro-papa'
  | 'intro-schwester'
  | 'intro-detective'
  | 'intro-bruder'
  | 'intro-wirt'
  | 'intro-koechin'
  | 'intro-beste-freundin'
  | 'topic-where-am-i'
  | 'topic-clock-wrong'
  | 'topic-missing-boyfriend'
  | 'topic-kristallweizen'
  | 'topic-mama-paw-prints'
  | 'topic-mama-blocked-passage'
  | 'topic-mama-dog-treat'
  | 'topic-mama-tavern-deliveries'
  | 'topic-mama-tavern-deliveries-known'
  | 'topic-mama-last-delivery'
  | 'topic-papa-christmas-clock'
  | 'topic-papa-missing-gear'
  | 'topic-papa-package-at-post'
  | 'topic-papa-package-with-detective'
  | 'topic-papa-anything-unusual'
  | 'topic-papa-tavern-floor-plan'
  | 'topic-papa-clock-work'
  | 'topic-papa-damaged-tool'
  | 'topic-papa-emergency-release'
  | 'topic-schwester-post-office'
  | 'topic-schwester-missing-package'
  | 'topic-schwester-pickup-records'
  | 'topic-schwester-unusual-events'
  | 'topic-schwester-secret-meetings'
  | 'topic-schwester-winterheim-truth'
  | 'topic-schwester-tower-figure'
  | 'topic-schwester-confidential-message'
  | 'topic-schwester-where-during-flash'
  | 'topic-detective-agency'
  | 'topic-detective-current-case'
  | 'topic-detective-missing-package'
  | 'topic-detective-square-observations'
  | 'topic-detective-light-flash'
  | 'topic-bruder-gym'
  | 'topic-bruder-unusual-events'
  | 'topic-bruder-square-observations'
  | 'topic-bruder-ribbon-at-gym'
  | 'topic-bruder-maintenance-key'
  | 'topic-bruder-key-return'
  | 'topic-wirt-tavern'
  | 'topic-wirt-secret-meetings'
  | 'topic-wirt-mysterious-flash'
  | 'topic-wirt-strange-discovery'
  | 'topic-wirt-agency-room'
  | 'topic-wirt-after-flash'
  | 'topic-koechin-cooking'
  | 'topic-koechin-secret-meetings'
  | 'topic-koechin-mysterious-flash'
  | 'topic-koechin-herbs-and-potions'
  | 'topic-koechin-kitchen-clock'
  | 'topic-best-friend-cafe'
  | 'topic-best-friend-strange-behavior'
  | 'topic-best-friend-secret-meetings'
  | 'topic-best-friend-missing-boyfriend'
  | 'topic-best-friend-master-detective'
  | 'topic-best-friend-last-guests'
  | 'topic-best-friend-new-agency'
  | 'winterheim-revelation'
  | 'confrontation-general-mama'
  | 'confrontation-general-papa'
  | 'confrontation-general-schwester'
  | 'confrontation-general-bruder'
  | 'confrontation-general-beste-freundin'
  | 'confrontation-general-wirt'
  | 'confrontation-general-koechin'
  | 'confrontation-detective-weak'
  | 'confrontation-detective-false-alibi'
  | 'confrontation-detective-key'
  | 'confrontation-detective-key-u1'
  | 'confrontation-papa-tool'
  | 'confrontation-papa-tool-access'
  | 'confrontation-papa-tool-v5'
  | 'confrontation-papa-tool-no-fragment'
  | 'confrontation-bruder-key-match'
  | 'confrontation-schwester-message'
  | 'confrontation-schwester-message-e4'
  | 'confrontation-confession'
  | 'confrontation-confession-with-alibi'
  | 'chapter4-closing'
  | 'chapter4-closing-return'
  | 'clock-tower-reunion'
  | 'memory-socket-completion'
  | 'rhythm-mechanism-completion'
  | 'fifth-socket-revelation'
  | 'midnight-restoration'
  | 'clock-tower-farewell'
  | 'winterheim-departure'
  | 'topic-freund-winterheim-creation'
  | 'topic-freund-tower-accident'
  | 'topic-freund-who-is-responsible'
  | 'topic-freund-how-clock-works';

export type StorySequence = {
  id: StorySequenceId;
  /**
   * NPC whose standard dialogue presentation (sprite + panel) is reused.
   * Omit for player-only reflection sequences without a portrait.
   * Per-line portraitNpcId may override the visible sprite.
   */
  npcId?: string;
  title: string;
  lines: StoryLine[];
};

/** Portrait for the current story line; supports multi-speaker sequences (E6). */
export function getStoryLinePortraitNpcId(
  line: StoryLine | null | undefined,
  sequenceNpcId?: string,
): string | undefined {
  return line?.portraitNpcId ?? sequenceNpcId;
}

/** Static sequences; confrontation variants are registered via confrontationDialogues. */
export const STORY_SEQUENCES: Partial<Record<StorySequenceId, StorySequence>> = {
  'gear-handover': {
    id: 'gear-handover',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "Papaaaa! Ich hab dein Zahnrad gefunden!",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Sehr gut! Wo war's denn?",
      },
      {
        speaker: 'player',
        text: "Sammy hat das Paket geklaut und in seinem Versteck gesammelt. Frag lieber nicht.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Sachen gibt's. Hauptsache, das Zahnrad ist noch in Ordnung.",
      },
      {
        speaker: 'narrator',
        text: "Papa setzt das Zahnrad in seinen Prüfmechanismus ein und dreht vorsichtig an der Kurbel.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "24 Zähne, Vierkantaufnahme, Messing. Passt perfekt!",
      },
      {
        speaker: 'narrator',
        text: "Papa betrachtet den Mechanismus eine Weile. Plötzlich wird er nachdenklich.",
      },
      {
        speaker: 'player',
        text: "Was ist? Funktioniert's nicht?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Doch, der Mechanismus funktioniert einwandfrei. Eigentlich müsste die Weihnachtsuhr wieder laufen können.",
      },
      {
        speaker: 'player',
        text: "Aber die Uhr steht immer noch?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Ja. Dann muss das Problem wohl irgendwo anders liegen. So einfach wird das Ganze doch nicht.",
      },
    ],
  },
  'photo-to-papa': {
    id: 'photo-to-papa',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "Du Papa, schau mal. Das hab ich auch bei Sammy gefunden.",
      },
      {
        speaker: 'narrator',
        text: "Du zeigst Papa das Familienfoto. Für einen Moment wirkt er überrascht.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Das hatte Sammy auch?!",
      },
      {
        speaker: 'player',
        text: "Ja. Und schau mal, was da hinten draufsteht. Weißt du, was das bedeutet?",
      },
      {
        speaker: 'narrator',
        text: "Papa betrachtet das Foto und zögert einen Moment.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Eigentlich hättest du das jetzt noch gar nicht finden sollen.",
      },
      {
        speaker: 'player',
        text: "Hä? Was verheimlicht ihr mir denn alle?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Heb das Foto auf jeden Fall gut auf. Das ist sehr wichtig.",
      },
      {
        speaker: 'player',
        text: "Und warum?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Sprich am besten noch mal mit deiner Schwester. Die kann dir vielleicht ein bisschen mehr darüber erzählen.",
      },
      {
        speaker: 'player',
        text: "Na toll. Dann darf ich wieder zu Patrinkia.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Und diesmal geht's nicht um Pakete.",
      },
    ],
  },
  'photo-to-schwester': {
    id: 'photo-to-schwester',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: 'Patrinkia, ich muss dir mal was zeigen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Was denn?',
      },
      {
        speaker: 'player',
        text: 'Papa meinte, ich soll dich mal deswegen fragen.',
      },
      {
        speaker: 'narrator',
        text: 'Du zeigst deiner Schwester das Familienfoto.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Oh mein Gott, wo hast du das denn her?!',
      },
      {
        speaker: 'player',
        text: 'Das lag bei Sammy im Holzlager.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Wie zur Hölle ist das denn da hingekommen?!',
      },
      {
        speaker: 'player',
        text: 'Das ist eine ausgezeichnete Frage. Die wollte ich eigentlich dir stellen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ähm …',
      },
      {
        speaker: 'player',
        text: 'Patrinkia.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Was denn?! 😂',
      },
      {
        speaker: 'player',
        text: 'Du weißt doch irgendwas.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich weiß ganz viele Sachen.',
      },
      {
        speaker: 'player',
        text: 'Jetzt mal im Ernst. Flo ist verschwunden, die Zeit steht still und irgendwie scheinen hier alle mehr zu wissen als ich.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja, okay … Du hast ja recht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Wir hatten da tatsächlich was geplant. Aber eigentlich darf ich dir davon noch gar nichts erzählen.',
      },
      {
        speaker: 'player',
        text: 'Wer ist denn bitte „wir“?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Also … wir haben uns in letzter Zeit öfter heimlich im Gasthaus getroffen.',
      },
      {
        speaker: 'player',
        text: 'Ihr habt euch heimlich getroffen? Ohne mich?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja, aber das hatte schon seinen Grund!',
      },
      {
        speaker: 'player',
        text: 'Aha. Und was war das für ein Grund?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Das kann ich dir doch jetzt nicht einfach verraten!',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Aber es gab eine Nachricht zu unseren Treffen. Die ist irgendwie in zwei Teile gerissen worden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Mein Meisterdetektiv hat einen davon mitgenommen.',
      },
      {
        speaker: 'player',
        text: 'War ja klar. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Vielleicht hilft dir die Nachricht weiter. Ich würde nämlich auch ganz gerne wissen, was hier schiefgelaufen ist.',
      },
    ],
  },
  'torn-message': {
    id: 'torn-message',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: 'Ich hab gehört, dass du einen Teil einer zerrissenen Nachricht mitgenommen hast.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Konfisziert. Das ist ein wichtiger Unterschied.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Moment mal. Woher weißt du das überhaupt?',
      },
      {
        speaker: 'player',
        text: 'Das darf ich dir nicht sagen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Meine Freundin?',
      },
      {
        speaker: 'player',
        text: 'Ich hab ihr versprochen, dass ich dir nicht sage, dass sie es war.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: '…',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Unfassbar.',
      },
      {
        speaker: 'player',
        text: '😂',
      },
      {
        speaker: 'player',
        text: 'Also, wo ist die Nachricht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Selbstverständlich sicher verwahrt. In meinem Aktenschrank.',
      },
      {
        speaker: 'player',
        text: 'Dann mach ihn doch mal auf.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ja, also … das gestaltet sich momentan etwas schwierig.',
      },
      {
        speaker: 'player',
        text: 'Warum?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Offenbar wurde mir der Schlüssel entwendet.',
      },
      {
        speaker: 'player',
        text: 'Du hast ihn verloren, oder?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Entschuldigung?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ein Meisterdetektiv verliert keine Schlüssel!',
      },
      {
        speaker: 'player',
        text: 'Ja, stimmt. Nur Pakete.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ich möchte dieses Gespräch jetzt beenden.',
      },
    ],
  },
  'torn-message-open': {
    id: 'torn-message-open',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: 'Meine Schwester hat mir erzählt, dass du einen Teil einer zerrissenen Nachricht mitgenommen hast.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Konfisziert. Das ist ein wichtiger Unterschied.',
      },
      {
        speaker: 'player',
        text: 'Die aus deinem Aktenschrank?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ganz genau. Ein wichtiger Bestandteil meiner Ermittlungen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Moment mal. Woher weißt du, dass die in meinem Aktenschrank war?',
      },
      {
        speaker: 'player',
        text: 'Ich hab ihn aufgemacht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'WIE?!',
      },
      {
        speaker: 'player',
        text: 'Mit dem Schlüssel?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Wo hast du denn den gefunden?!',
      },
      {
        speaker: 'player',
        text: 'Bei Sammy.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'HA! Ich wusste es!',
      },
      {
        speaker: 'player',
        text: 'Was denn?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Dass ich ihn nicht verloren hab!',
      },
    ],
  },
  'bruder-package-theft': {
    id: 'bruder-package-theft',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: 'Übrigens, ich hab den Paketdieb gefunden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Und? Wie viele waren\'s?',
      },
      {
        speaker: 'player',
        text: 'Einer.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Wer?',
      },
      {
        speaker: 'player',
        text: 'Sammy.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Wusste ich\'s doch!',
      },
      {
        speaker: 'player',
        text: 'Ach ja? 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Der hat schon immer so einen kriminellen Blick gehabt.',
      },
      {
        speaker: 'player',
        text: 'Früher hat er wenigstens nur meine Schuhe geklaut.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ja gut, man entwickelt sich halt weiter.',
      },
    ],
  },
  'bruder-secret-meetings': {
    id: 'bruder-secret-meetings',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: 'Hast du in letzter Zeit irgendwas Merkwürdiges beobachtet?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Abgesehen davon, dass es seit ungefähr drei Jahren 23:59 Uhr ist?',
      },
      {
        speaker: 'player',
        text: 'Ja.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Die sind ständig alle zusammen ins Gasthaus gegangen.',
      },
      {
        speaker: 'player',
        text: 'Und du weißt nicht, was die da gemacht haben?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ich dachte halt, die gehen saufen.',
      },
      {
        speaker: 'player',
        text: 'Und du bist nicht mitgegangen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Nein, ich musste trainieren. Prioritäten.',
      },
      {
        speaker: 'player',
        text: 'Wie lange trainierst du eigentlich schon?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Keine Ahnung. Ich wollte um zwölf aufhören.',
      },
      {
        speaker: 'player',
        text: '😂😂',
      },
    ],
  },
  'intro-mama': {
    id: 'intro-mama',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Maaaaamaaaaaa! Was machst du denn hier?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Hallo Tochti! ❤️ Schön, dass du da bist!',
      },
      {
        speaker: 'narrator',
        text: 'Ihr fallt euch zur Begrüßung in die Arme.',
      },
      {
        speaker: 'player',
        text: 'Hä? Ich versteh grad gar nichts mehr.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Jetzt komm erst mal richtig an. Möchtest du ein Plätzchen?',
      },
      {
        speaker: 'player',
        text: 'Ja, natürlich!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Hab ich mir doch gedacht.',
      },
    ],
  },
  'intro-papa': {
    id: 'intro-papa',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "Papaaaa! Du bist ja auch hier!",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Na, hallo! Schön, dich zu sehen!",
      },
      {
        speaker: 'narrator',
        text: "Ihr umarmt euch zur Begrüßung.",
      },
      {
        speaker: 'player',
        text: "Mama hat gesagt, dass du versuchst, die Uhr zu reparieren.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Ja, aber so langsam könnte ich ein bisschen Unterstützung gebrauchen.",
      },
      {
        speaker: 'player',
        text: "Na, dann bin ich ja genau richtig hier.",
      },
    ],
  },
  'intro-schwester': {
    id: 'intro-schwester',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'narrator',
        text: "Deine Schwester entdeckt dich und winkt dir zu.",
      },
      {
        speaker: 'player',
        text: "Patrinkiaaaa! Du bist auch hier?!",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Halloooo!",
      },
      {
        speaker: 'player',
        text: "Mama backt Plätzchen, Papa repariert Uhren und du arbeitest jetzt bei der Post?",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Ja, irgendjemand muss hier ja arbeiten.",
      },
      {
        speaker: 'player',
        text: "DU bei der Post? Da kommen die Pakete doch alle zu spät an!",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Gar nicht wahr!",
      },
      {
        speaker: 'player',
        text: "Stimmt, die Uhr steht ja still. Da kannst sogar du mal pünktlich sein.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Boah, halt die Klappe! 😂",
      },
    ],
  },
  'intro-detective': {
    id: 'intro-detective',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: "Oh nein … du bist also der Meisterdetektiv?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Was heißt hier „oh nein“?!",
      },
      {
        speaker: 'player',
        text: "Wer hat dich denn zum Meisterdetektiv ernannt?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Ich mich selber.",
      },
      {
        speaker: 'player',
        text: "Das erklärt einiges.",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Also wenn du mich nur beleidigen willst, kannst du auch gleich wieder gehen!",
      },
    ],
  },
  'intro-bruder': {
    id: 'intro-bruder',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: "War ja klar, dass ich dich im Fitnessstudio finde.",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Die Uhr steht still. Meine Gains aber nicht.",
      },
      {
        speaker: 'player',
        text: "Wie lange trainierst du denn schon?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Seit 23:59 Uhr.",
      },
      {
        speaker: 'player',
        text: "Sehr hilfreich.",
      },
    ],
  },
  'intro-wirt': {
    id: 'intro-wirt',
    npcId: 'wirt',
    title: 'Wirt',
    lines: [
      {
        speaker: 'player',
        text: 'Ach, das hätte ich mir ja eigentlich denken können.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Was denn?',
      },
      {
        speaker: 'player',
        text: 'Dass ausgerechnet du hier das Gasthaus betreibst.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ja, irgendjemand muss ja dafür sorgen, dass hier niemand verdurstet.',
      },
      {
        speaker: 'player',
        text: 'Und? Hast du auch Kristallweizen da?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Was ist denn das für eine Frage?!',
      },
      {
        speaker: 'player',
        text: '😂',
      },
      {
        speaker: 'player',
        text: 'Die Uhr steht still und du schenkst einfach weiter aus?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Irgendwo ist immer Feierabend.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Und hier sogar dauerhaft.',
      },
    ],
  },
  'intro-koechin': {
    id: 'intro-koechin',
    npcId: 'koechin',
    title: 'Köchin',
    lines: [
      {
        speaker: 'player',
        text: 'Ach, du bist ja auch hier!',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Hallo, mein Schatz!',
      },
      {
        speaker: 'narrator',
        text: 'Sie nimmt dich herzlich in den Arm.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Hast du schon was gegessen?',
      },
      {
        speaker: 'player',
        text: 'Ich versuche gerade herauszufinden, warum hier die Zeit stillsteht und wo Flo abgeblieben ist.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ja, aber das kannst du doch auch mit vollem Magen machen.',
      },
      {
        speaker: 'player',
        text: 'Da hast du natürlich auch wieder recht.',
      },
    ],
  },
  'intro-beste-freundin': {
    id: 'intro-beste-freundin',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'QUEEEEEEN!',
      },
      {
        speaker: 'player',
        text: 'Oh mein Gott, du bist auch hier?!',
      },
      {
        speaker: 'narrator',
        text: 'Ihr fallt euch in die Arme.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Endlich! Ich dachte schon, ich muss mich hier alleine über alle aufregen.',
      },
      {
        speaker: 'player',
        text: 'Was ist denn los? 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Wo soll ich anfangen? Hast du fünf Minuten?',
      },
      {
        speaker: 'player',
        text: 'Die Uhr steht still. Ich glaube, ich hab sogar ein bisschen mehr Zeit.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Perfekt. Dann setz dich.',
      },
    ],
  },
  'topic-where-am-i': {
    id: 'topic-where-am-i',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Mama, wo bin ich hier eigentlich? Und warum bist du hier?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Na, in Winterheim!',
      },
      {
        speaker: 'player',
        text: 'Ja, das sagt mir jetzt richtig viel.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Das muss dir jemand anderes erklären. Ich will dir doch die Überraschung nicht verderben.',
      },
      {
        speaker: 'player',
        text: 'Ihr seid doch alle verrückt.',
      },
    ],
  },
  'topic-clock-wrong': {
    id: 'topic-clock-wrong',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Sag mal, warum steht die Uhr draußen eigentlich die ganze Zeit auf 23:59 Uhr?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach Kind, das ist vielleicht eine Geschichte.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Auf einmal gab es einen riesigen Lichtblitz und seitdem steht die Uhr still.',
      },
      {
        speaker: 'player',
        text: 'Und keiner weiß, warum?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Dein Papa ist schon die ganze Zeit damit beschäftigt, das herauszufinden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Du kennst ihn ja. Der gibt keine Ruhe, bis er das Problem gefunden hat.',
      },
    ],
  },
  'topic-missing-boyfriend': {
    id: 'topic-missing-boyfriend',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Wo ist eigentlich Flo? Der hat mir geschrieben, dass wir uns gleich sehen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Der wollte noch irgendwas am Glockenturm erledigen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Aber seit dem Lichtblitz hab ich ihn nicht mehr gesehen.',
      },
      {
        speaker: 'player',
        text: 'Maaaaamaaaaaa! Und das sagst du mir erst jetzt?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ich wollte dir doch nicht gleich Angst machen, Kind.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Aber so langsam mach ich mir auch Sorgen.',
      },
      {
        speaker: 'player',
        text: 'Na toll. Was hat er denn jetzt schon wieder angestellt?',
      },
    ],
  },
  'topic-kristallweizen': {
    id: 'topic-kristallweizen',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Mama, steht da ernsthaft ein Kristallweizen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ja natürlich!',
      },
      {
        speaker: 'player',
        text: 'Es ist 23:59 Uhr!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Es ist schon den ganzen Tag 23:59 Uhr.',
      },
      {
        speaker: 'player',
        text: 'Ja gut, das ist auch wieder ein Argument.',
      },
    ],
  },
  'topic-mama-paw-prints': {
    id: 'topic-mama-paw-prints',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: "Mama, weißt du, von wem die ganzen Pfotenabdrücke da vorne sind?",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Ach Kind, die sind von Sammy.",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Der kommt hier ständig reingerannt und verteilt mir das ganze Mehl in der Bäckerei.",
      },
      {
        speaker: 'player',
        text: "Bist du dir ganz sicher, dass er das war?",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Ja, natürlich! Den kleinen Chaoten kenn ich doch.",
      },
    ],
  },
  'topic-mama-blocked-passage': {
    id: 'topic-mama-blocked-passage',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: "Mama, kommt man von hier aus direkt zum Holzweg?",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Normalerweise schon. Aber da liegt mittlerweile so viel Schnee, dass überhaupt keiner mehr durchkommt.",
      },
      {
        speaker: 'player',
        text: "Und wo laufen die Leute jetzt lang?",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Die meisten laufen jetzt über die Postkreuzung. Ist zwar ein bisschen weiter, aber geht ja nicht anders.",
      },
    ],
  },
  'topic-mama-dog-treat': {
    id: 'topic-mama-dog-treat',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: "Mamaaaa, hast du zufällig ein Leckerli für Sammy?",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Ja, klar. Ich hab extra welche für ihn da.",
      },
      {
        speaker: 'player',
        text: "Der hat sich wieder irgendwelche Sachen geklaut. Normalerweise klaut er ja nur meine Schuhe.",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Ach Kind, halt ihm einfach was zu essen hin. Du kennst ihn doch.",
      },
      {
        speaker: 'narrator',
        text: "Mama gibt dir ein Hundeleckerli.",
      },
      {
        speaker: 'npc',
        speakerName: "Mama",
        text: "Hier, Tochti.",
      },
      {
        speaker: 'player',
        text: "Dankeschööön! ❤️",
      },
    ],
  },
  'topic-mama-tavern-deliveries': {
    id: 'topic-mama-tavern-deliveries',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Mama, hast du eigentlich auch irgendwas für diese geheimen Treffen im Gasthaus vorbereitet?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach Gott, ja! Wenn du wüsstest, was ich da alles gebacken hab.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Irgendwann wusste ich selber nicht mehr, was wohin gehört.',
      },
      {
        speaker: 'player',
        text: 'Wie hast du denn da den Überblick behalten?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Wir haben jedem Ablageort ein eigenes Zeichen gegeben. Dann musste ich nur noch die entsprechenden Zeichen auf die Päckchen malen.',
      },
      {
        speaker: 'player',
        text: 'Hast du den Zettel mit den ganzen Zeichen zufällig noch?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Natürlich, mein Kind. Warte mal kurz.',
      },
      {
        speaker: 'narrator',
        text: 'Mama kramt zwischen ihren Rezepten herum.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Da ist er ja! Hier, den kannst du haben.',
      },
      {
        speaker: 'player',
        text: 'Danke, Mama! ❤️',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Und wenn du schon unterwegs bist, kannst du mir aus dem Café ein Stück Kuchen mitbringen.',
      },
      {
        speaker: 'player',
        text: 'Mama, du hast eine eigene Bäckerei.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ja, aber dann muss ich ihn doch wieder selber backen!',
      },
    ],
  },
  'topic-mama-tavern-deliveries-known': {
    id: 'topic-mama-tavern-deliveries-known',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Flos Mama hat mir erzählt, dass du immer wieder besondere Sachen ins Gasthaus geliefert hast.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach Gott, ja! Wenn du wüsstest, was ich da alles gebacken hab.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Irgendwann wusste ich selber nicht mehr, was wohin gehört.',
      },
      {
        speaker: 'player',
        text: 'Wie hast du denn da den Überblick behalten?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Wir haben jedem Ablageort ein eigenes Zeichen gegeben. Dann musste ich nur noch die entsprechenden Zeichen auf die Päckchen malen.',
      },
      {
        speaker: 'player',
        text: 'Hast du den Zettel mit den ganzen Zeichen zufällig noch?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Natürlich, mein Kind. Warte mal kurz.',
      },
      {
        speaker: 'narrator',
        text: 'Mama kramt zwischen ihren Rezepten herum.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Da ist er ja! Hier, den kannst du haben.',
      },
      {
        speaker: 'player',
        text: 'Danke, Mama! ❤️',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Und wenn du schon unterwegs bist, kannst du mir aus dem Café ein Stück Kuchen mitbringen.',
      },
      {
        speaker: 'player',
        text: 'Mama, du hast eine eigene Bäckerei.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ja, aber dann muss ich ihn doch wieder selber backen!',
      },
    ],
  },
  'topic-papa-christmas-clock': {
    id: 'topic-papa-christmas-clock',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "Hast du schon rausgefunden, warum die Uhr stehen geblieben ist?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Leider noch nicht. Die Uhr steht nach wie vor auf 23:59 Uhr.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Ich hab hier einen Prüfmechanismus aufgebaut, mit dem ich das Uhrwerk überprüfen kann. Mir fehlt allerdings noch ein Zahnrad dafür.",
      },
      {
        speaker: 'player',
        text: "Und ohne das kommst du nicht weiter?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Nicht wirklich. Bevor ich da irgendwas auf Verdacht auseinanderbaue, will ich erst mal wissen, wo das Problem liegt.",
      },
      {
        speaker: 'player',
        text: "Okay, dann schauen wir mal, wo wir dein Zahnrad herbekommen.",
      },
    ],
  },
  'topic-papa-missing-gear': {
    id: 'topic-papa-missing-gear',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "Was für ein Zahnrad brauchst du denn?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Ich hab mehrere bestellt, weil ich das Übersetzungsverhältnis noch ausrechnen musste.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Die richtige Bestellung müsste in dem Ordner dort sein.",
      },
      {
        speaker: 'player',
        text: "Du hast die Bestellungen natürlich alle ausgedruckt, oder?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Ja, selbstverständlich!",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Den Bauplan, mein Notizbuch und die Materialproben hab ich dir auch schon hingelegt.",
      },
      {
        speaker: 'player',
        text: "Dann hab ich ja wieder was zu tun.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Schau mal, ob du die richtige Bestellung findest.",
      },
    ],
  },
  'topic-papa-package-at-post': {
    id: 'topic-papa-package-at-post',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "So, jetzt wissen wir, welches Zahnrad du brauchst. Wo kriegen wir das her?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Das Paket mit der Nummer W-17 müsste schon längst im Postamt angekommen sein.",
      },
      {
        speaker: 'player',
        text: "Und wer arbeitet da? Bestimmt auch jemand, den ich kenne, oder?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Deine Schwester. Die kann dir bestimmt weiterhelfen.",
      },
      {
        speaker: 'player',
        text: "Langsam wundert mich hier gar nichts mehr.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Frag sie einfach nach der Bestellung W-17.",
      },
    ],
  },
  'topic-papa-package-with-detective': {
    id: 'topic-papa-package-with-detective',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "Du, dein Paket wurde schon abgeholt. Vom selbsternannten Meisterdetektiv.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Ach, der Meisterdetektiv wieder.",
      },
      {
        speaker: 'player',
        text: "Ich glaub, ich weiß schon, wer das ist.",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Dann schau mal bei ihm vorbei. Vielleicht hat er das Paket ja noch.",
      },
      {
        speaker: 'player',
        text: "Na, da bin ich mal gespannt.",
      },
    ],
  },
  'topic-papa-anything-unusual': {
    id: 'topic-papa-anything-unusual',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: "Ist dir sonst noch irgendwas Komisches aufgefallen?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Außer, dass die Uhr stehen geblieben ist? Eigentlich nicht.",
      },
      {
        speaker: 'player',
        text: "Sag mal, warum liegen hier eigentlich alle Unterlagen dreimal?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Na, falls mal was verloren geht.",
      },
      {
        speaker: 'player',
        text: "Und dafür brauchst du drei Exemplare?",
      },
      {
        speaker: 'npc',
        speakerName: "Papa",
        text: "Sicher ist sicher!",
      },
    ],
  },
  'topic-papa-tavern-floor-plan': {
    id: 'topic-papa-tavern-floor-plan',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: 'Papa, hast du zufällig irgendwas im Gasthaus umgebaut?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ach, nur ein paar Kleinigkeiten.',
      },
      {
        speaker: 'player',
        text: 'Was heißt denn bei dir ein paar Kleinigkeiten?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Naja, schon ein bisschen was.',
      },
      {
        speaker: 'player',
        text: 'Also wahrscheinlich das halbe Gasthaus. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ach, du kennst mich doch. Wenn ich schon was mach, dann mach ich\'s richtig.',
      },
      {
        speaker: 'player',
        text: 'Hast du davon noch irgendwo einen Bauplan?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Natürlich. Ohne vernünftigen Plan fang ich doch gar nicht erst an.',
      },
      {
        speaker: 'narrator',
        text: 'Papa holt einen sorgfältig zusammengefalteten Bauplan hervor.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Hier, den kannst du haben.',
      },
      {
        speaker: 'player',
        text: 'Danke, Papa!',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Aber bring mir den wieder ordentlich zurück, gell?',
      },
      {
        speaker: 'player',
        text: 'Jaaa, Papa.',
      },
    ],
  },
  'topic-schwester-post-office': {
    id: 'topic-schwester-post-office',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: "Und, wie läuft's so bei dir?",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Katastrophe. Ich hab hier so viel zu tun.",
      },
      {
        speaker: 'player',
        text: "Deswegen kommst du wahrscheinlich auch nicht mehr mit ins Fitness.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Ich geh bald wieder regelmäßig!",
      },
      {
        speaker: 'player',
        text: "Ja, das kenn ich schon.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Jetzt lass mich doch!",
      },
    ],
  },
  'topic-schwester-missing-package': {
    id: 'topic-schwester-missing-package',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: "Ich brauch ein Paket für Papa. Das hat die Nummer W-17.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Warte mal, ich schau kurz nach.",
      },
      {
        speaker: 'narrator',
        text: "Deine Schwester blättert durch die Abholliste.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Also abgeholt wurde es schon. Aber hier steht nicht, von wem.",
      },
      {
        speaker: 'player',
        text: "Ja super, da läuft's ja richtig bei dir.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Du kannst dich gerne selber hier hinstellen und den ganzen Tag Pakete verteilen.",
      },
      {
        speaker: 'player',
        text: "Nee, lass mal lieber.",
      },
    ],
  },
  'topic-schwester-pickup-records': {
    id: 'topic-schwester-pickup-records',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: "Kannst du dich noch erinnern, wer alles Pakete abgeholt hat?",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Nicht mehr an alle, aber ein paar Sachen weiß ich noch.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Mama war direkt vor unserem Bruder da. Das weiß ich noch ganz sicher.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Und zwischen dem Wirt und meinem Meisterdetektiv waren genau zwei andere Personen dran. Der Wirt war zuerst da.",
      },
      {
        speaker: 'player',
        text: "Haben alle ihre eigenen Pakete abgeholt?",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Nee, manche haben auch Pakete für andere mitgenommen. Du musst also schauen, wer tatsächlich hier war und nicht, an wen das Paket adressiert war.",
      },
      {
        speaker: 'player',
        text: "Na toll, Patrinkia. Dann darf ich jetzt deine Arbeit machen.",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Danke! Hab dich lieb! ❤️",
      },
    ],
  },
  'topic-schwester-unusual-events': {
    id: 'topic-schwester-unusual-events',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: "Ist dir hier irgendwas Komisches aufgefallen?",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Außer, dass die Uhr nicht mehr weiterläuft? Irgendjemand hat hier einen Brief zerrissen. Ansonsten eigentlich nichts.",
      },
      {
        speaker: 'player',
        text: "Und Flo hast du auch nicht gesehen?",
      },
      {
        speaker: 'npc',
        speakerName: "Schwester",
        text: "Nee, leider nicht.",
      },
    ],
  },
  'topic-schwester-secret-meetings': {
    id: 'topic-schwester-secret-meetings',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: 'Also ihr habt euch wirklich alle heimlich im Gasthaus getroffen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Jaaa.',
      },
      {
        speaker: 'player',
        text: 'Und du warst auch dabei?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja, natürlich!',
      },
      {
        speaker: 'player',
        text: 'Von Anfang an?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: '…',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Das tut jetzt überhaupt nichts zur Sache!',
      },
      {
        speaker: 'player',
        text: 'Dachte ich mir. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Frag lieber meinen Meisterdetektiv nach der Nachricht, bevor ich hier noch mehr ausplaudere.',
      },
    ],
  },
  'topic-detective-agency': {
    id: 'topic-detective-agency',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: "Und, wie läuft's so mit deiner Detektei?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "MEISTERdetektei. Und hervorragend!",
      },
      {
        speaker: 'player',
        text: "Wie viele Fälle hast du denn schon gelöst?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Darf ich dir aus Datenschutzgründen leider nicht sagen.",
      },
      {
        speaker: 'player',
        text: "Also keinen?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Das hab ich nicht gesagt!",
      },
    ],
  },
  'topic-detective-current-case': {
    id: 'topic-detective-current-case',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: "Woran arbeitest du denn gerade?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Ich hab gerade mehrere sehr wichtige Fälle gleichzeitig.",
      },
      {
        speaker: 'player',
        text: "Deswegen gehst du wahrscheinlich auch nicht ins Fitness, oder?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Ich geh doch ins Fitness!",
      },
      {
        speaker: 'player',
        text: "Wann warst du denn das letzte Mal?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Darum geht's hier doch überhaupt nicht!",
      },
    ],
  },
  'topic-detective-missing-package': {
    id: 'topic-detective-missing-package',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: "Du hast doch das Paket W-17 für Papa abgeholt, oder?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Ja, aber wir haben da ein kleines Problem.",
      },
      {
        speaker: 'player',
        text: "Was hast du gemacht?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "ICH hab gar nichts gemacht!",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Ich hab das Paket kurz auf einer Bank am Dorfplatz abgestellt. Als ich wiederkam, war es weg.",
      },
      {
        speaker: 'player',
        text: "Du bist echt ein hervorragender Meisterdetektiv.",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Ich bin mir ziemlich sicher, dass da eine organisierte Diebesbande dahintersteckt.",
      },
      {
        speaker: 'player',
        text: "Eine ganze Diebesbande? Wegen einem Paket?",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Unterschätz die nicht! Deinen Bruder hab ich übrigens auch in der Nähe gesehen.",
      },
      {
        speaker: 'player',
        text: "Na gut. Dann muss ich wohl mal selber ermitteln.",
      },
      {
        speaker: 'npc',
        speakerName: "Meisterdetektiv",
        text: "Aber unter meiner Aufsicht!",
      },
    ],
  },
  'topic-detective-square-observations': {
    id: 'topic-detective-square-observations',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: 'Hast du am Dorfplatz irgendetwas gefunden?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Der Dorfplatz ist ein Hotspot der Kriminalität.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Bänke, Schnee, Ablenkung. Die perfekte Kombination.',
      },
      {
        speaker: 'player',
        text: 'Und Beweise?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ich habe Spuren gesichert. Ob sie zusammenpassen, entscheidet die Meisterdetektei.',
      },
    ],
  },
  'topic-bruder-gym': {
    id: 'topic-bruder-gym',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: "Was trainierst du heute?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Eigentlich Beine.",
      },
      {
        speaker: 'player',
        text: "Und uneigentlich?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Brust und Bizeps.",
      },
      {
        speaker: 'narrator',
        text: "Plötzlich hörst du ein verdächtiges Geräusch.",
      },
      {
        speaker: 'player',
        text: "Hast du gerade gefurzt?!",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Das war die Hantelbank.",
      },
      {
        speaker: 'player',
        text: "Ja, natürlich.",
      },
    ],
  },
  'topic-bruder-unusual-events': {
    id: 'topic-bruder-unusual-events',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: "Ist dir hier irgendwas Komisches aufgefallen?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Ja. Ich hab heute noch gar nichts gegessen.",
      },
      {
        speaker: 'player',
        text: "Ich mein das ernst!",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Ich auch.",
      },
      {
        speaker: 'player',
        text: "Und wessen dreckige Schuhe liegen da auf der Bank?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Oh, die sind von mir.",
      },
    ],
  },
  'topic-bruder-square-observations': {
    id: 'topic-bruder-square-observations',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: "Hast du vorhin am Dorfplatz irgendwas Interessantes gesehen?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Ja, da ist ein Hund rumgerannt. Der hatte so ein rot-weiß gestreiftes Band im Maul.",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Und vorher hab ich den Meisterdetektiv mit einem Paket gesehen.",
      },
      {
        speaker: 'player',
        text: "Hast du sonst noch was gesehen?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Nee, ich musste weiter. Hatte heute schon viel zu lange Satzpause.",
      },
    ],
  },
  'topic-bruder-ribbon-at-gym': {
    id: 'topic-bruder-ribbon-at-gym',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: "Ist der Hund auch hier am Fitnessstudio vorbeigekommen?",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Ja, der hatte das lange rot-weiß gestreifte Band immer noch im Maul.",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Der macht auf jeden Fall mehr Cardio als ich.",
      },
      {
        speaker: 'player',
        text: "Das ist wahrscheinlich auch nicht besonders schwierig.",
      },
      {
        speaker: 'npc',
        speakerName: "Bruder",
        text: "Cardio ist schlecht für den Muskelaufbau.",
      },
    ],
  },
  'topic-wirt-tavern': {
    id: 'topic-wirt-tavern',
    npcId: 'wirt',
    title: 'Wirt',
    lines: [
      {
        speaker: 'player',
        text: 'Wie bist du eigentlich auf den Namen gekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Gasthaus zum letzten Schluck. Klingt doch gut, oder?',
      },
      {
        speaker: 'player',
        text: 'Bei euch bleibt es doch sowieso nie beim letzten Schluck.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Was heißt denn hier bei uns? Dein Papa ist da auch nicht besser.',
      },
      {
        speaker: 'player',
        text: 'Das hab ich ja auch nie behauptet. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Siehst du. Und genau deshalb läuft der Laden so gut.',
      },
    ],
  },
  'topic-koechin-cooking': {
    id: 'topic-koechin-cooking',
    npcId: 'koechin',
    title: 'Köchin',
    lines: [
      {
        speaker: 'player',
        text: 'Was kochst du denn heute Schönes?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Weiß ich noch gar nicht. Auf was hättest du denn Lust?',
      },
      {
        speaker: 'player',
        text: 'Ach, mir ist das eigentlich egal. Mir schmeckt doch sowieso alles, was du kochst.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ach, das ist aber lieb von dir.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Wobei ich heute ehrlich gesagt gar keine Lust hab zu kochen.',
      },
      {
        speaker: 'player',
        text: 'Dann bestellen wir halt was. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Genau das hab ich mir auch schon überlegt!',
      },
      {
        speaker: 'player',
        text: 'Fast wie sonntags daheim.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ja, jetzt fehlt nur noch der Flo.',
      },
    ],
  },
  'topic-wirt-secret-meetings': {
    id: 'topic-wirt-secret-meetings',
    npcId: 'wirt',
    title: 'Wirt',
    lines: [
      {
        speaker: 'player',
        text: 'Sag mal, stimmt es, dass ihr euch hier heimlich getroffen habt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Heimlich? Wir haben halt ab und zu zusammen ein Bierchen getrunken.',
      },
      {
        speaker: 'player',
        text: 'Das macht ihr daheim auch. Dafür müsst ihr euch doch nicht heimlich treffen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Hm. Da ist was dran.',
      },
      {
        speaker: 'player',
        text: 'Also?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ja gut, wir haben hier ein bisschen was vorbereitet. Dein Papa hat sogar extra was umgebaut.',
      },
      {
        speaker: 'player',
        text: 'Mein Papa hat hier was umgebaut?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ja, frag ihn doch mal. Der hat bestimmt noch irgendwo einen Bauplan rumliegen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Oder drei.',
      },
      {
        speaker: 'player',
        text: 'Und du willst mir nicht verraten, was ihr da vorbereitet habt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ich könnte dir noch ein Bier anbieten.',
      },
      {
        speaker: 'player',
        text: 'War ja klar. 😂',
      },
    ],
  },
  'topic-wirt-mysterious-flash': {
    id: 'topic-wirt-mysterious-flash',
    npcId: 'wirt',
    title: 'Wirt',
    lines: [
      {
        speaker: 'player',
        text: 'Hast du eigentlich irgendwas von dem Lichtblitz mitbekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Und wie! Auf einmal war draußen alles taghell.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ich hab dann auf die Uhr geschaut. 23:59 Uhr.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Hab mir gedacht, komm, eins geht noch vor Mitternacht.',
      },
      {
        speaker: 'player',
        text: 'Lass mich raten. Es ist immer noch nicht Mitternacht geworden?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Genau. Langsam wird mir die Sache auch ein bisschen unheimlich.',
      },
      {
        speaker: 'player',
        text: 'Weißt du, was da passiert ist? Oder wo Flo sein könnte?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Leider nicht. Ich war die ganze Zeit hier im Gasthaus.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Aber wir finden ihn schon wieder.',
      },
    ],
  },
  'topic-wirt-strange-discovery': {
    id: 'topic-wirt-strange-discovery',
    npcId: 'wirt',
    title: 'Wirt',
    lines: [
      {
        speaker: 'player',
        text: 'Ist dir seit dem Lichtblitz sonst noch irgendwas Merkwürdiges aufgefallen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ach, gut, dass du fragst. Schau mal, was ich hier gefunden hab.',
      },
      {
        speaker: 'narrator',
        text: 'Er holt zwei kleine Weizengläser hervor, die auf einem gemeinsamen Holzsockel befestigt sind.',
      },
      {
        speaker: 'player',
        text: 'Oh Gott, sind die süß!',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Die lagen nach dem ganzen Theater plötzlich hier auf dem Boden.',
      },
      {
        speaker: 'player',
        text: 'Die erinnern mich irgendwie an unsere gemeinsamen Abende daheim.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ja, die sind schon immer schön, wenn wir alle zusammensitzen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Hier, kannst du behalten.',
      },
      {
        speaker: 'player',
        text: 'Wirklich?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ja, für einen vernünftigen Schluck sind die sowieso zu klein.',
      },
      {
        speaker: 'player',
        text: '😂 Danke!',
      },
    ],
  },
  'topic-koechin-secret-meetings': {
    id: 'topic-koechin-secret-meetings',
    npcId: 'koechin',
    title: 'Köchin',
    lines: [
      {
        speaker: 'player',
        text: 'Du weißt doch bestimmt auch was über diese geheimen Treffen, oder?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ach, Schatz … Das sollte eigentlich alles ganz anders laufen.',
      },
      {
        speaker: 'player',
        text: 'Was sollte denn anders laufen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ich würde dir das so gerne alles erzählen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Aber ich glaube, Flo wäre ganz schön enttäuscht, wenn ich dir jetzt schon alles verraten würde.',
      },
      {
        speaker: 'player',
        text: 'Also steckt Flo da auch mit drin?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Jetzt hab ich schon wieder zu viel gesagt.',
      },
      {
        speaker: 'player',
        text: 'Ihr macht mich noch wahnsinnig. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Deine Mama und ich haben jedenfalls einiges für die Treffen vorbereitet.',
      },
      {
        speaker: 'player',
        text: 'Was denn zum Beispiel?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Wir haben immer wieder besondere Lieferungen aus der Bäckerei bekommen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Deine Mama hatte dafür sogar einen eigenen Lieferzettel, damit alles am richtigen Platz landet.',
      },
    ],
  },
  'topic-koechin-mysterious-flash': {
    id: 'topic-koechin-mysterious-flash',
    npcId: 'koechin',
    title: 'Köchin',
    lines: [
      {
        speaker: 'player',
        text: 'Sag mal, hast du Flo noch gesehen, bevor dieser Lichtblitz kam?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ja, er war vorher noch kurz bei mir in der Küche.',
      },
      {
        speaker: 'player',
        text: 'Hat er irgendwas gesagt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Er meinte, er müsste noch kurz was erledigen und wäre gleich wieder da.',
      },
      {
        speaker: 'player',
        text: 'Und seitdem hast du ihn nicht mehr gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Nein, leider nicht.',
      },
      {
        speaker: 'player',
        text: 'Ich mach mir langsam echt Sorgen um ihn.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ich weiß, mein Schatz. Ich mir doch auch.',
      },
      {
        speaker: 'narrator',
        text: 'Sie nimmt dich noch einmal in den Arm.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Aber du kennst doch unseren Flo. Wenn der sich mal was in den Kopf gesetzt hat …',
      },
      {
        speaker: 'player',
        text: 'Dann zieht er das auch durch.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Genau. Und wir finden ihn schon wieder.',
      },
    ],
  },
  'topic-koechin-herbs-and-potions': {
    id: 'topic-koechin-herbs-and-potions',
    npcId: 'koechin',
    title: 'Köchin',
    lines: [
      {
        speaker: 'player',
        text: 'Was hast du denn da alles für Kräuter rumstehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ach, ein bisschen Winterminze, Sternenbasilikum und Schneerosenkraut.',
      },
      {
        speaker: 'player',
        text: 'Schneerosenkraut?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ja, damit kann man einen ganz wunderbaren magischen Trank machen.',
      },
      {
        speaker: 'player',
        text: 'Ist das jetzt die Winterheimer Version von deinen Globuli? 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ach, hör mir bloß auf. Du klingst ja schon wie der Flo!',
      },
      {
        speaker: 'player',
        text: 'Hokuspokus!',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Genau das meine ich!',
      },
      {
        speaker: 'player',
        text: '😂😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Aber wenn dir irgendwas fehlt, sagst du mir Bescheid, gell? Ich hab für alles was da.',
      },
      {
        speaker: 'player',
        text: 'Und was kann jetzt dieser magische Trank?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Der sorgt dafür, dass man sich sofort besser fühlt.',
      },
      {
        speaker: 'player',
        text: 'Wie funktioniert das?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Man trinkt ihn gemütlich auf dem Sofa und lässt sich von jemand anderem das Abendessen machen.',
      },
      {
        speaker: 'player',
        text: 'Davon nehm ich gleich zwei.',
      },
    ],
  },
  'topic-best-friend-cafe': {
    id: 'topic-best-friend-cafe',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Seit wann hast du denn bitte ein eigenes Café?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Queen, irgendwo müssen wir doch in Ruhe Kaffee trinken und lästern können.',
      },
      {
        speaker: 'player',
        text: 'Und dafür brauchst du gleich ein ganzes Café?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Du weißt doch, wie viel wir immer zu besprechen haben.',
      },
      {
        speaker: 'player',
        text: 'Ja gut, stimmt eigentlich. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Außerdem krieg ich hier alles mit, was im Dorf passiert.',
      },
      {
        speaker: 'player',
        text: 'Ach, deswegen das Café.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Das ist natürlich ein rein zufälliger Nebeneffekt.',
      },
    ],
  },
  'topic-best-friend-strange-behavior': {
    id: 'topic-best-friend-strange-behavior',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Sag mal, hast du irgendeine Ahnung, was hier eigentlich los ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Keine Ahnung, aber ich sag dir eins. Die verhalten sich hier alle SO komisch.',
      },
      {
        speaker: 'player',
        text: 'DANKE! Endlich sagt\'s mal jemand!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Sobald ich irgendwo auftauche, hören die auf zu reden oder wechseln das Thema.',
      },
      {
        speaker: 'player',
        text: 'Vielleicht haben sie Angst, dass du alles weitererzählst.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Frechheit! Ich erzähl doch nicht alles weiter.',
      },
      {
        speaker: 'player',
        text: 'Nein, natürlich nicht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Nur dir.',
      },
      {
        speaker: 'player',
        text: '😂😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Aber mal im Ernst. Irgendwas verheimlichen die uns.',
      },
    ],
  },
  'topic-best-friend-secret-meetings': {
    id: 'topic-best-friend-secret-meetings',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Hast du eigentlich irgendwas von diesen geheimen Treffen im Gasthaus mitbekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Oh mein Gott, JA!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ich wollte dir das sowieso noch erzählen!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Deine Schwester verschickt ständig irgendwelche geheimen Nachrichten. Dein Papa rennt mit Bauplänen durch die Gegend.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Und dann verschwinden die alle regelmäßig in diesem Gasthaus.',
      },
      {
        speaker: 'player',
        text: 'Vielleicht trinken die einfach zusammen ein paar Bier?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Queen, so viel können selbst die nicht trinken.',
      },
      {
        speaker: 'player',
        text: 'Da wär ich mir jetzt nicht so sicher. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Pass auf, jetzt kommt\'s aber!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ich war neulich dort und hab gesehen, wie Flos Papa an der Seitenwand von diesem großen Bücherregal rumgefummelt hat.',
      },
      {
        speaker: 'player',
        text: 'Am Bücherregal?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ja! Da ist so eine kleine Messingverzierung. Die hat er gedreht und plötzlich konnte man einen Teil der Seitenwand aufklappen.',
      },
      {
        speaker: 'player',
        text: 'Hä?! Und was war dahinter?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Irgendein merkwürdiger Mechanismus. Er hat das Ding sofort wieder zugemacht, als er mich gesehen hat.',
      },
      {
        speaker: 'player',
        text: 'Okay, das muss ich mir genauer anschauen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Und danach kommst du direkt zu mir und erzählst mir ALLES!',
      },
    ],
  },
  'topic-best-friend-missing-boyfriend': {
    id: 'topic-best-friend-missing-boyfriend',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Hast du eigentlich Flo irgendwo gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Heute leider noch nicht. Was hat er denn jetzt schon wieder angestellt?',
      },
      {
        speaker: 'player',
        text: 'Wenn ich das wüsste. Er ist einfach verschwunden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Wie, verschwunden?',
      },
      {
        speaker: 'player',
        text: 'Niemand weiß, wo er ist. Und langsam mach ich mir echt Sorgen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ach, Queen …',
      },
      {
        speaker: 'narrator',
        text: 'Sie nimmt dich in den Arm.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Wir finden deinen Flo schon wieder. Versprochen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Und wenn ich irgendwas mitbekomme, bist du die Erste, die es erfährt.',
      },
      {
        speaker: 'player',
        text: 'Danke. ❤️',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Aber wenn das hier alles seine Idee war, dann kann er sich von mir noch was anhören.',
      },
      {
        speaker: 'player',
        text: 'Von mir auch. 😂',
      },
    ],
  },
  'topic-best-friend-master-detective': {
    id: 'topic-best-friend-master-detective',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Hast du eigentlich schon Bekanntschaft mit unserem Meisterdetektiv gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Mit unserem WAS?',
      },
      {
        speaker: 'player',
        text: 'Unserem Meisterdetektiv.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Hat er sich den Titel selbst gegeben?',
      },
      {
        speaker: 'player',
        text: 'Davon geh ich aus.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ach so, wenn das so einfach geht, bin ich ab sofort Meisterpsychologin.',
      },
      {
        speaker: 'player',
        text: 'Und was ist deine erste Diagnose?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Hier haben alle einen an der Klatsche.',
      },
      {
        speaker: 'player',
        text: 'Wirklich alle?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Außer uns natürlich.',
      },
      {
        speaker: 'player',
        text: 'Natürlich. 😂',
      },
    ],
  },
  'memory-socket-completion': {
    id: 'memory-socket-completion',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Die Erinnerungen liefern dem Uhrwerk wieder seine Kraft.',
      },
      {
        speaker: 'player',
        text: 'Warum läuft die Uhr dann immer noch nicht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Das Taktwerk muss beim Unfall durcheinandergeraten sein. Die Impulse kommen nicht mehr im richtigen Abstand an.',
      },
      {
        speaker: 'player',
        text: 'Dann schauen wir uns das mal an.',
      },
    ],
  },
  'rhythm-mechanism-completion': {
    id: 'rhythm-mechanism-completion',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'narrator',
        text: 'Das Pendel setzt sich für einen Augenblick in Bewegung. Dann kommt es erneut zum Stillstand.',
      },
      {
        speaker: 'player',
        text: 'Was fehlt denn jetzt noch?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Die fünfte Fassung. Genau an der bin ich vor dem Unfall hängen geblieben.',
      },
      {
        speaker: 'player',
        text: 'Dann finden wir jetzt heraus, wofür sie da ist.',
      },
    ],
  },
  'midnight-restoration': {
    id: 'midnight-restoration',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'narrator',
        text: 'Du legst deine Hand auf den Mechanismus. Ein letztes Mal blickst du auf die leere fünfte Fassung.',
      },
      {
        speaker: 'narrator',
        text: 'Die Zahnräder setzen sich in Bewegung. Das Pendel beginnt zu schwingen.',
      },
      {
        speaker: 'narrator',
        text: 'Die Zeiger erreichen Mitternacht. Die Glocken verkünden Weihnachten, und im ganzen Dorf erstrahlen die Lichter.',
      },
      {
        speaker: 'narrator',
        text: 'Zum ersten Mal seit deiner Ankunft in Winterheim ist eine Minute vergangen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Wir haben es geschafft, Schatz.',
      },
      {
        speaker: 'player',
        text: 'Endlich.',
      },
      {
        speaker: 'narrator',
        text: 'Gemeinsam blickt ihr aus dem Fenster auf das erleuchtete Winterheim. Dann öffnet sich die Tür hinter euch.',
      },
    ],
  },
  'clock-tower-farewell': {
    id: 'clock-tower-farewell',
    npcId: 'freund',
    title: 'Abschied',
    lines: [
      // 1 — Mama und Papa
      {
        speaker: 'narrator',
        text: 'Als Erstes kommen deine Mama und dein Papa herein.',
        portraitNpcId: 'mama',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Da seid ihr ja! Ich bin so froh, dass es euch beiden gut geht.',
        portraitNpcId: 'mama',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ich wusste doch, dass du das hinbekommst. Frohe Weihnachten, mein Schatz.',
        portraitNpcId: 'mama',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Und die Uhr läuft wieder. Hervorragende Arbeit!',
        portraitNpcId: 'papa',
      },
      {
        speaker: 'player',
        text: 'Danke, dass ihr mir geholfen habt.',
        portraitNpcId: 'papa',
      },
      // 2 — Schwester und Meisterdetektiv
      {
        speaker: 'narrator',
        text: 'Gleich hinter ihnen kommen deine Schwester und der Meisterdetektiv.',
        portraitNpcId: 'schwester',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Endlich ist die Überraschung doch noch gelungen! Ich bin so froh für euch beide.',
        portraitNpcId: 'schwester',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Es tut mir wirklich leid, dass ich das alles ausgelöst habe. Danke, dass du meinen Fehler wieder geradegebogen hast.',
        portraitNpcId: 'detective',
      },
      {
        speaker: 'player',
        text: 'Ist schon gut. Jetzt hat ja alles geklappt.',
        portraitNpcId: 'detective',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Frohe Weihnachten euch beiden.',
        portraitNpcId: 'detective',
      },
      // 3 — Bruder
      {
        speaker: 'narrator',
        text: 'Dein Bruder kommt die Treppe hinauf.',
        portraitNpcId: 'bruder',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Na, endlich! Ein ganzes Dorf gerettet. Das zählt doch bestimmt als Training.',
        portraitNpcId: 'bruder',
      },
      {
        speaker: 'player',
        text: 'Heute auf jeden Fall.',
        portraitNpcId: 'bruder',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Frohe Weihnachten! Schön, dass ihr wieder zusammen seid.',
        portraitNpcId: 'bruder',
      },
      // 4 — Köchin und Wirt
      {
        speaker: 'narrator',
        text: 'Auch die beiden aus dem Gasthaus kommen zu euch.',
        portraitNpcId: 'koechin',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Wie schön, euch beide wieder zusammen zu sehen. Frohe Weihnachten!',
        portraitNpcId: 'koechin',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Das ist doch mal ein gelungenes Ende. Auf euch beide!',
        portraitNpcId: 'wirt',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Danke euch. Ohne eure Hilfe hätte ich das alles nicht geschafft.',
        portraitNpcId: 'freund',
      },
      // 5 — Beste Freundin
      {
        speaker: 'narrator',
        text: 'Deine beste Freundin kommt direkt auf dich zu.',
        portraitNpcId: 'beste-freundin',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Queen! Du hast es wirklich geschafft. Ich freu mich so für dich!',
        portraitNpcId: 'beste-freundin',
      },
      {
        speaker: 'player',
        text: 'Danke, dass du mir geholfen hast.',
        portraitNpcId: 'beste-freundin',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Immer. Frohe Weihnachten, ihr zwei!',
        portraitNpcId: 'beste-freundin',
      },
      // 6 — Hund und gemeinsamer Abschluss
      {
        speaker: 'narrator',
        text: 'Zuletzt saust der Hund durch die Tür. Aufgeregt springt er zwischen euch umher.',
        portraitNpcId: 'hund',
      },
      {
        speaker: 'narrator',
        text: 'Im Maul hält er etwas, das ihm ganz offensichtlich nicht gehört.',
        portraitNpcId: 'hund',
      },
      {
        speaker: 'narrator',
        text: 'Du blickst in die Runde. All die Menschen, die dir auf deinem Weg durch Winterheim begegnet sind, stehen nun vor dir.',
        portraitNpcId: 'freund',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Danke, dass ihr alle mitgeholfen habt.',
        portraitNpcId: 'freund',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Und jetzt wünschen wir euch beiden frohe Weihnachten.',
        portraitNpcId: 'mama',
      },
      {
        speaker: 'narrator',
        text: 'Nach und nach verabschieden sich alle. Schließlich seid ihr wieder zu zweit.',
        portraitNpcId: 'freund',
      },
    ],
  },
  'winterheim-departure': {
    id: 'winterheim-departure',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Bereit, nach Hause zu gehen?',
      },
      {
        speaker: 'player',
        text: 'Was passiert dann mit Winterheim?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Nichts. Es bleibt hier.',
      },
      {
        speaker: 'player',
        text: 'Wirklich?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Natürlich. Unsere Erinnerungen verschwinden ja nicht, nur weil wir neue sammeln.',
      },
      {
        speaker: 'narrator',
        text: 'Du blickst ein letztes Mal aus dem Fenster auf das verschneite Dorf.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Außerdem wartet da draußen noch etwas auf dich.',
      },
      {
        speaker: 'player',
        text: 'Noch eine Überraschung?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Diesmal sogar eine, bei der du keine Uhr reparieren musst.',
      },
      {
        speaker: 'narrator',
        text: 'Gemeinsam berührt ihr die Schneekugel. Winterheim verschwindet langsam aus deinem Blickfeld.',
      },
    ],
  },
  'fifth-socket-revelation': {
    id: 'fifth-socket-revelation',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'player',
        text: 'Ich glaube, ich hab\'s verstanden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Was denn?',
      },
      {
        speaker: 'player',
        text: 'Die ersten vier Fassungen stehen für Erinnerungen. Für Dinge, die wir schon erlebt haben.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Ja, genau.',
      },
      {
        speaker: 'player',
        text: 'Aber die fünfte Fassung steht für etwas, das wir noch gar nicht erlebt haben.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Was noch vor uns liegt ...',
      },
      {
        speaker: 'player',
        text: 'Deshalb muss sie leer bleiben.',
      },
      {
        speaker: 'narrator',
        text: 'Du schaust noch einmal auf die vier Erinnerungsstücke.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Weißt du, ich wollte diesen Ort unbedingt perfekt machen, bevor ich ihn dir zeige.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Vielleicht hätte ich einfach ein bisschen Platz für das lassen sollen, was wir noch gemeinsam erleben.',
      },
      {
        speaker: 'player',
        text: 'Na dann. Bringen wir die Uhr endlich zum Laufen.',
      },
    ],
  },
  'clock-tower-reunion': {
    id: 'clock-tower-reunion',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'narrator',
        text: 'Vorsichtig betrittst du den Glockenturm. Zwischen den gewaltigen Zahnrädern fällt warmes Licht durch die hohen Fenster.',
      },
      {
        speaker: 'narrator',
        text: 'Und dann siehst du ihn.',
      },
      {
        speaker: 'player',
        text: 'Schatz?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Hey, mein Schatz.',
      },
      {
        speaker: 'player',
        text: 'Da bist du ja endlich!',
      },
      {
        speaker: 'narrator',
        text: 'Ohne weiter darüber nachzudenken, fällst du ihm in die Arme.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Ich bin so froh, dich zu sehen.',
      },
      {
        speaker: 'player',
        text: 'Ich hab mir solche Sorgen um dich gemacht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Das tut mir leid. So hatte ich mir deine Überraschung wirklich nicht vorgestellt.',
      },
      {
        speaker: 'player',
        text: 'Hast du das hier wirklich alles für mich gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Ja. Ich wollte dir dieses Jahr etwas ganz Besonderes schenken.',
      },
      {
        speaker: 'player',
        text: 'Das ist dir gelungen.',
      },
      {
        speaker: 'narrator',
        text: 'Für einen Moment vergesst ihr beide die stillstehende Uhr.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Wir haben allerdings noch ein kleines Problem.',
      },
      {
        speaker: 'player',
        text: 'Die Uhr?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Genau. Solange sie stillsteht, können wir Winterheim nicht verlassen.',
      },
      {
        speaker: 'player',
        text: 'Dann bekommen wir das jetzt auch noch hin.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Zusammen?',
      },
      {
        speaker: 'player',
        text: 'Zusammen.',
      },
    ],
  },
  'topic-freund-winterheim-creation': {
    id: 'topic-freund-winterheim-creation',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'player',
        text: 'Wie hast du das hier eigentlich alles hinbekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Die Schneekugel hat mir gezeigt, dass sie aus Erinnerungen und Wünschen eine eigene Welt machen kann. Also habe ich versucht, daraus etwas für dich zu erschaffen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Und ohne die Hilfe der anderen hätte ich das niemals hinbekommen.',
      },
    ],
  },
  'topic-freund-tower-accident': {
    id: 'topic-freund-tower-accident',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'player',
        text: 'Was ist passiert, als du im Turm warst?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Ich hatte das Uhrwerk in den Wartungsbetrieb geschaltet. Plötzlich gab es einen Lichtblitz, und die Tür fiel zu.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Die Erinnerungsstücke waren verschwunden. Ich konnte die Tür von innen nicht öffnen.',
      },
      {
        speaker: 'player',
        text: 'Das erklärt einiges.',
      },
    ],
  },
  'topic-freund-who-is-responsible': {
    id: 'topic-freund-who-is-responsible',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'player',
        text: 'Ich habe übrigens herausgefunden, wer den Mechanismus von außen betätigt hat.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Wirklich? Wer war es?',
      },
      {
        speaker: 'player',
        text: 'Unser Meisterdetektiv. Er wollte helfen und hat es aus Versehen ausgelöst.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Das passt irgendwie zu ihm. Hauptsache, jetzt ist alles wieder in Ordnung.',
      },
      {
        speaker: 'player',
        text: 'Fast. Die Uhr fehlt noch.',
      },
    ],
  },
  'topic-freund-how-clock-works': {
    id: 'topic-freund-how-clock-works',
    npcId: 'freund',
    title: 'Freund',
    lines: [
      {
        speaker: 'player',
        text: 'Was brauchen wir, damit die Uhr wieder läuft?',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Vier Fassungen erhalten ihre Kraft aus unseren Erinnerungen. Auf den Gegenständen müssten Gravuren stehen, die zeigen, wo sie hingehören.',
      },
      {
        speaker: 'npc',
        speakerName: 'Freund',
        text: 'Über die fünfte Fassung bin ich mir selbst noch nicht sicher. Ich habe meine bisherigen Beobachtungen dort auf dem Arbeitstisch notiert.',
      },
    ],
  },
  'chapter4-closing': {
    id: 'chapter4-closing',
    title: 'Glockenturm',
    lines: [
      {
        speaker: 'player',
        text: 'Ich glaube, das war\'s!',
      },
      {
        speaker: 'narrator',
        text: 'Ein tiefes Knacken ertönt aus dem Inneren des Glockenturms.',
      },
      {
        speaker: 'narrator',
        text: 'Die Verriegelung der schweren Holztür hat sich gelöst.',
      },
      {
        speaker: 'player',
        text: 'Endlich …',
      },
      {
        speaker: 'narrator',
        text: 'Du legst deine Hand auf die Türklinke.',
      },
      {
        speaker: 'player',
        text: 'Hallo? Ist da jemand?',
      },
      {
        speaker: 'narrator',
        text: 'Keine Antwort.',
      },
      {
        speaker: 'player',
        text: 'Flo?',
      },
      {
        speaker: 'narrator',
        text: 'Für einen kurzen Moment glaubst du, aus dem Inneren des Turms ein Geräusch zu hören.',
      },
      {
        speaker: 'player',
        text: '…',
      },
      {
        speaker: 'player',
        text: 'Schatz?',
      },
    ],
  },
  'chapter4-closing-return': {
    id: 'chapter4-closing-return',
    title: 'Glockenturm',
    lines: [
      {
        speaker: 'player',
        text: 'Jetzt müsste alles bereit sein.',
      },
      {
        speaker: 'narrator',
        text: 'Du legst deine Hand auf die Türklinke.',
      },
      {
        speaker: 'player',
        text: 'Hallo? Ist da jemand?',
      },
      {
        speaker: 'narrator',
        text: 'Keine Antwort.',
      },
      {
        speaker: 'player',
        text: 'Flo?',
      },
      {
        speaker: 'narrator',
        text: 'Für einen kurzen Moment glaubst du, aus dem Inneren des Turms ein Geräusch zu hören.',
      },
      {
        speaker: 'player',
        text: '…',
      },
      {
        speaker: 'player',
        text: 'Schatz?',
      },
    ],
  },
  'winterheim-revelation': {
    id: 'winterheim-revelation',
    title: 'Winterheim',
    lines: [
      {
        speaker: 'player',
        text: 'Warte mal …',
      },
      {
        speaker: 'player',
        text: 'Das hat Flo alles für mich gemacht?',
      },
      {
        speaker: 'player',
        text: 'Dieses ganze Dorf?',
      },
      {
        speaker: 'player',
        text: 'Die geheimen Treffen, die Nachrichten, die ganzen Vorbereitungen …',
      },
      {
        speaker: 'player',
        text: 'Deshalb haben die sich alle so komisch verhalten.',
      },
      {
        speaker: 'narrator',
        text: 'Du schaust noch einmal auf die letzten Zeilen des Briefes.',
      },
      {
        speaker: 'narrator',
        text: '„Ich freu mich schon so sehr darauf, dir endlich alles zu zeigen.“',
      },
      {
        speaker: 'player',
        text: 'Ach, Flo … ❤️',
      },
      {
        speaker: 'player',
        text: 'Aber …',
      },
      {
        speaker: 'player',
        text: 'Wenn du mir das alles zeigen wolltest …',
      },
      {
        speaker: 'player',
        text: 'Wo bist du dann?',
      },
      {
        speaker: 'player',
        text: 'Irgendwas muss hier gewaltig schiefgelaufen sein.',
      },
    ],
  },
  'topic-schwester-winterheim-truth': {
    id: 'topic-schwester-winterheim-truth',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: 'Patrinkiaaaaa!',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Was hab ich jetzt schon wieder gemacht?!',
      },
      {
        speaker: 'player',
        text: 'Ich weiß es.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Was weißt du?',
      },
      {
        speaker: 'player',
        text: 'Alles.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: '…',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'ICH WAR\'S NICHT!',
      },
      {
        speaker: 'player',
        text: '😂',
      },
      {
        speaker: 'player',
        text: 'Ich hab den geheimen Raum im Gasthaus gefunden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Oh.',
      },
      {
        speaker: 'player',
        text: 'Und den Brief von Flo gelesen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ooooooh.',
      },
      {
        speaker: 'player',
        text: 'Ihr habt das wirklich alles für mich gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Jaaaa! ❤️',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Wobei … eigentlich war das alles Flos Idee. Wir haben ihm nur ein bisschen geholfen.',
      },
      {
        speaker: 'player',
        text: 'Das ist so süß von euch allen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Du weißt gar nicht, wie schwer es war, dir die ganze Zeit nichts davon zu erzählen!',
      },
      {
        speaker: 'player',
        text: 'Vor allem für dich wahrscheinlich.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'HALLO?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich hab nichts verraten!',
      },
      {
        speaker: 'player',
        text: 'Ja, ausnahmsweise.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: '🙄',
      },
      {
        speaker: 'player',
        text: 'Aber Patrinkia …',
      },
      {
        speaker: 'player',
        text: 'Wo ist Flo?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich weiß es wirklich nicht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Eigentlich sollte schon längst alles fertig sein. Und dann kam plötzlich dieser Lichtblitz.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Seitdem steht die Uhr still und Flo ist verschwunden.',
      },
      {
        speaker: 'player',
        text: 'Irgendwas muss diesen Lichtblitz doch ausgelöst haben.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich hab kurz davor noch jemanden am Glockenturm gesehen.',
      },
      {
        speaker: 'player',
        text: 'Wen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Das konnte ich leider nicht erkennen.',
      },
      {
        speaker: 'player',
        text: 'Vielleicht hat ja noch jemand etwas gesehen. Ich sollte mich mal im Dorf umhören.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Mein Freund behauptet übrigens, dass er den ganzen Vorfall bereits untersucht.',
      },
      {
        speaker: 'player',
        text: 'Der Meisterdetektiv?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja …',
      },
      {
        speaker: 'player',
        text: 'Na dann kann ja nichts mehr schiefgehen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Genau das hab ich mir auch gedacht.',
      },
    ],
  },
  'topic-detective-light-flash': {
    id: 'topic-detective-light-flash',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
      {
        speaker: 'player',
        text: 'So, Herr Meisterdetektiv. Was haben Ihre Ermittlungen bisher ergeben?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Schön, dass du meine berufliche Qualifikation mittlerweile anerkennst.',
      },
      {
        speaker: 'player',
        text: 'Übertreib\'s nicht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ich habe natürlich unmittelbar nach dem Vorfall mit meinen Ermittlungen begonnen.',
      },
      {
        speaker: 'player',
        text: 'Und wo warst du, als es passiert ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Hier. In meiner Detektei. Ich saß an meinem Schreibtisch und habe gearbeitet.',
      },
      {
        speaker: 'player',
        text: 'Gearbeitet?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'JA, GEARBEITET!',
      },
      {
        speaker: 'player',
        text: 'Ist ja gut. Hast du irgendwas gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Leider nein. Aber ich habe bereits mehrere äußerst vielversprechende Theorien entwickelt.',
      },
      {
        speaker: 'player',
        text: 'Na, da bin ich ja mal gespannt.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ein technischer Defekt am Uhrwerk.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Eine Fehlfunktion der magischen Schneekugel.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Eine versehentliche Betätigung des Uhrwerks.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Oder eine international agierende Organisation, deren einziges Ziel es ist, Weihnachten zu verhindern.',
      },
      {
        speaker: 'player',
        text: '…',
      },
      {
        speaker: 'player',
        text: 'Bleiben wir vielleicht erst mal bei den ersten drei.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Das ist genau das, was diese Organisation von dir erwarten würde.',
      },
    ],
  },
  'topic-schwester-tower-figure': {
    id: 'topic-schwester-tower-figure',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: 'Patrinkia, erzähl mir noch mal genauer, was du am Glockenturm gesehen hast.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Also ich wollte gerade Feierabend machen und hab aus dem Fenster geschaut.',
      },
      {
        speaker: 'player',
        text: 'Weißt du noch, wie spät das war?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja, ziemlich genau sogar. Die Uhr hier im Postamt hat 00:02 angezeigt.',
      },
      {
        speaker: 'player',
        text: 'Moment mal. Der Lichtblitz war doch um 23:59 Uhr?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'JA, ICH WEISS!',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich hab doch selber keine Ahnung, was mit diesen ganzen Uhren los ist!',
      },
      {
        speaker: 'player',
        text: 'Und du bist dir mit der Uhrzeit sicher?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja!',
      },
      {
        speaker: 'player',
        text: 'Ausgerechnet du?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'NUR WEIL ICH MANCHMAL ZU SPÄT KOMME, HEISST DAS NICHT, DASS ICH KEINE UHR LESEN KANN!',
      },
      {
        speaker: 'player',
        text: 'Manchmal … 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Willst du jetzt wissen, was ich gesehen hab, oder nicht?',
      },
      {
        speaker: 'player',
        text: 'Ja, erzähl.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Da war jemand an diesem kleinen Kasten am Glockenturm. Die Person hat irgendwas daran gemacht.',
      },
      {
        speaker: 'player',
        text: 'Konntest du erkennen, wer es war?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Leider nicht.',
      },
    ],
  },
  'topic-schwester-confidential-message': {
    id: 'topic-schwester-confidential-message',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: 'Du warst vor dem Lichtblitz doch auch noch am Glockenturm, oder?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja, ich musste da eine vertrauliche Nachricht hinterlegen.',
      },
      {
        speaker: 'player',
        text: 'Vertraulich?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Jaaaa, vertraulich. Geheim. Streng geheim sogar.',
      },
      {
        speaker: 'player',
        text: 'Patrinkia. Ich weiß mittlerweile von der Überraschung.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ach so. Stimmt ja. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich durfte für die Vorbereitungen in den äußeren Bereich des Turms.',
      },
      {
        speaker: 'player',
        text: 'Und was stand in der Nachricht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Es ging um die Überraschung. Die Abschrift ist in meinem Ablageordner. Kannst du dir anschauen.',
      },
    ],
  },
  'topic-schwester-where-during-flash': {
    id: 'topic-schwester-where-during-flash',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: 'Warst du eigentlich noch am Glockenturm, als es geblitzt hat?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Nein, da war ich schon längst wieder hier im Postamt.',
      },
      {
        speaker: 'player',
        text: 'Kann das jemand bestätigen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Mama. Die hat Gebäck vorbeigebracht und wir haben noch ein bisschen geschwätzt.',
      },
      {
        speaker: 'player',
        text: 'Ein bisschen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja gut, vielleicht auch ein bisschen länger.',
      },
    ],
  },
  'topic-mama-last-delivery': {
    id: 'topic-mama-last-delivery',
    npcId: 'mama',
    title: 'Mama',
    lines: [
      {
        speaker: 'player',
        text: 'Maaaaamaaaaaa!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Jaaaa, Tochti?',
      },
      {
        speaker: 'player',
        text: 'Weißt du noch, wo du warst, als es diesen Lichtblitz gab?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Bei deiner Schwester im Postamt. Ich hatte ihr gerade das Gebäck vorbeigebracht.',
      },
      {
        speaker: 'player',
        text: 'Und ihr wart zusammen, als es passiert ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ja. Wir haben uns noch unterhalten und plötzlich war draußen alles taghell.',
      },
      {
        speaker: 'player',
        text: 'War Patrinkia die ganze Zeit bei dir?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Seit ich angekommen bin, ja.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Warum fragst du denn so genau?',
      },
      {
        speaker: 'player',
        text: 'Ich ermittle.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach Gott. Jetzt haben wir schon zwei davon.',
      },
      {
        speaker: 'player',
        text: 'Ich bin wenigstens kompetent!',
      },
    ],
  },
  'topic-papa-clock-work': {
    id: 'topic-papa-clock-work',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: 'Papaaaa, ich brauch mal deine Hilfe.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Was gibt\'s denn?',
      },
      {
        speaker: 'player',
        text: 'Was hast du vor dem Lichtblitz noch am Glockenturm gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Die vorbereitenden Wartungsarbeiten. Danach bin ich wieder hier in die Werkstatt.',
      },
      {
        speaker: 'player',
        text: 'Und deine Schlüssel?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Sind alle hier. Die Unterlagen zu den Wartungsarbeiten liegen im Ordner.',
      },
      {
        speaker: 'player',
        text: 'Lass mich raten. Ausgedruckt und fein säuberlich abgeheftet?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Selbstverständlich.',
      },
      {
        speaker: 'player',
        text: 'Hätte mich auch gewundert.',
      },
      {
        speaker: 'player',
        text: 'Kann es sein, dass das Uhrwerk irgendeinen Defekt hatte?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Möglich ist einiges. Dafür müsste man sich die Zustandsanzeigen am Wartungskasten genauer anschauen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Vergleich die mal mit der Betriebsanleitung und den Steuerwegen.',
      },
      {
        speaker: 'player',
        text: 'Die liegen wahrscheinlich auch im Ordner?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Wo denn sonst?',
      },
    ],
  },
  'topic-papa-damaged-tool': {
    id: 'topic-papa-damaged-tool',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: 'Was ist denn mit deinem Schraubenschlüssel passiert?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Was soll mit dem sein?',
      },
      {
        speaker: 'player',
        text: 'Da fehlt ein Stück?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ja gut, da hab ich beim Arbeiten wohl ein bisschen zu viel Kraft aufgewendet.',
      },
      {
        speaker: 'player',
        text: 'Aha …',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Was heißt denn jetzt „Aha“?',
      },
      {
        speaker: 'player',
        text: 'Interessant. Sehr interessant.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Jetzt fang du nicht auch noch an wie der andere.',
      },
    ],
  },
  'topic-papa-emergency-release': {
    id: 'topic-papa-emergency-release',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: 'Papaaaa, ich weiß jetzt, was passiert ist!',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Na, dann erzähl mal.',
      },
      {
        speaker: 'player',
        text: 'Jemand hat die Uhr gestartet, während sie noch im Wartungsbetrieb war.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ah! Das würde einiges erklären.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Wer kommt denn auf die Idee, eine Uhr während der Wartungsarbeiten zu starten?',
      },
      {
        speaker: 'player',
        text: 'Dreimal darfst du raten.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: '…',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Der Meisterdetektiv?',
      },
      {
        speaker: 'player',
        text: 'Ja.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Hätt ich mir eigentlich denken können.',
      },
      {
        speaker: 'player',
        text: 'Er wollte halt helfen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Das hat ja hervorragend funktioniert.',
      },
      {
        speaker: 'player',
        text: 'Papaaaa! 😂',
      },
      {
        speaker: 'player',
        text: 'Wie bekommen wir den Glockenturm jetzt wieder auf?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Bei einer Sicherheitsabschaltung verriegelt sich der Turm automatisch. Dafür gibt es allerdings eine mechanische Notentriegelung.',
      },
      {
        speaker: 'player',
        text: 'Bitte sag mir, dass die nicht wieder irgendwie kompliziert ist.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ich hab dir die Anleitung ausgedruckt.',
      },
      {
        speaker: 'player',
        text: 'Natürlich hast du das.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Sogar zweimal.',
      },
      {
        speaker: 'player',
        text: 'Warum zweimal?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Falls du eine verlierst.',
      },
      {
        speaker: 'player',
        text: '…',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Hier hast du noch die passende Entriegelungskurbel. Damit solltest du den Mechanismus bedienen können.',
      },
      {
        speaker: 'player',
        text: 'Danke, Papa. ❤️',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Und pass ein bisschen auf dich auf, ja?',
      },
      {
        speaker: 'player',
        text: 'Mach ich.',
      },
    ],
  },
  'topic-bruder-maintenance-key': {
    id: 'topic-bruder-maintenance-key',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: 'Sag mal, was ist denn mit deinem Schlüssel passiert?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Keine Ahnung. Der sah plötzlich so aus.',
      },
      {
        speaker: 'player',
        text: 'Wie kann denn ein Schlüssel plötzlich so aussehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Vielleicht hat er zu wenig Protein gegessen.',
      },
      {
        speaker: 'player',
        text: '…',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Was?',
      },
      {
        speaker: 'player',
        text: 'Kannst du einmal normal antworten?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ich hab den doch ausgeliehen.',
      },
      {
        speaker: 'player',
        text: 'An wen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Steht in meinem Ausleihbuch.',
      },
      {
        speaker: 'player',
        text: 'Du hast ein Ausleihbuch?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ja. Sonst krieg ich meine Sachen nie wieder.',
      },
      {
        speaker: 'player',
        text: 'Seit wann bist du denn so organisiert?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Seit mir jemand meine Lieblingshantel geklaut hat.',
      },
      {
        speaker: 'player',
        text: 'Du hast eine Lieblingshantel?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Natürlich?!',
      },
    ],
  },
  'topic-bruder-key-return': {
    id: 'topic-bruder-key-return',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: 'Wer hat dir den Wartungsschlüssel W-03 zurückgegeben?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Der Meisterdetektiv.',
      },
      {
        speaker: 'player',
        text: 'Wann?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Nach dem Lichtblitz.',
      },
      {
        speaker: 'player',
        text: 'Und vorher war der Schlüssel noch ganz?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ja, hundertprozentig.',
      },
      {
        speaker: 'player',
        text: 'Und was hat er dazu gesagt, dass die Spitze abgebrochen ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Der hat gemeint, der wäre bestimmt schon vorher so gewesen.',
      },
      {
        speaker: 'player',
        text: 'Und?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'War er nicht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ich bin doch nicht komplett bescheuert.',
      },
      {
        speaker: 'player',
        text: 'Möchtest du darauf wirklich eine Antwort?',
      },
    ],
  },
  'topic-best-friend-last-guests': {
    id: 'topic-best-friend-last-guests',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Ich brauch mal deine Hilfe.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'QUEEN! Endlich fragt mich hier mal jemand!',
      },
      {
        speaker: 'player',
        text: 'Weißt du noch, wer kurz vor dem Lichtblitz bei dir im Café war?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Also dieser Typ, der sich jetzt Meisterdetektiv nennt, war noch da.',
      },
      {
        speaker: 'player',
        text: 'Was hat der gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Bezahlt und ist direkt raus Richtung Dorfplatz.',
      },
      {
        speaker: 'player',
        text: 'Und mein Bruder?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Der saß noch hier, als es geblitzt hat.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Mit seinem Proteinshake und einem Stück Kuchen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Queen, erklär mir bitte diese Kombination.',
      },
      {
        speaker: 'player',
        text: 'Ich versuche schon lange, diesen Menschen zu verstehen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Gut, dann sind wir schon zwei.',
      },
    ],
  },
  'topic-best-friend-new-agency': {
    id: 'topic-best-friend-new-agency',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Sag mal, seit wann gibt es diese Detektei eigentlich?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Oh mein Gott, Queen!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Nach dem Lichtblitz kam dieser Typ hier völlig aufgeregt an und hat verkündet, dass er jetzt eine eigene Detektei eröffnet.',
      },
      {
        speaker: 'player',
        text: 'Einfach so?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'JA!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Und dann stellt er sich auch noch als Meisterdetektiv vor.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ich wusste überhaupt nicht, ob der das ernst meint.',
      },
      {
        speaker: 'player',
        text: 'Glaub mir. Der meint das absolut ernst.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ich kann nicht mehr. 😂',
      },
    ],
  },
  'topic-wirt-agency-room': {
    id: 'topic-wirt-agency-room',
    npcId: 'wirt',
    title: 'Wirt',
    lines: [
      {
        speaker: 'player',
        text: 'Was war eigentlich vorher in dem Raum, in dem jetzt die Detektei ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Mein Lagerraum.',
      },
      {
        speaker: 'player',
        text: 'Und da konnte jeder rein?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Um Gottes willen, nein! Da war schließlich auch mein Kristallweizen drin.',
      },
      {
        speaker: 'player',
        text: '😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Den einzigen Schlüssel hatte ich. Der Raum war immer abgeschlossen.',
      },
      {
        speaker: 'player',
        text: 'Und stand da schon ein Schreibtisch?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ein Schreibtisch? In meinem Lagerraum? Was soll ich denn da machen? Meine Bierbestände verwalten?',
      },
      {
        speaker: 'player',
        text: 'Würde mich jetzt nicht wundern.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Nein, da war keiner.',
      },
      {
        speaker: 'player',
        text: 'Wann hat er denn den Schlüssel bekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Erst nach dem Lichtblitz. Da meinte er, er braucht unbedingt ein Büro für seine Ermittlungen.',
      },
    ],
  },
  'topic-wirt-after-flash': {
    id: 'topic-wirt-after-flash',
    npcId: 'wirt',
    title: 'Wirt',
    lines: [
      {
        speaker: 'player',
        text: 'Was hast du eigentlich gesehen, als es geblitzt hat?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ich war hier im Gasthaus. Plötzlich war draußen alles hell.',
      },
      {
        speaker: 'player',
        text: 'Und danach?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Dann hab ich erst mal aus dem Fenster geschaut, was da los ist.',
      },
      {
        speaker: 'player',
        text: 'Hast du jemanden gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ja, unseren Meisterdetektiv. Der kam direkt danach aus Richtung Glockenturm.',
      },
      {
        speaker: 'player',
        text: 'Bist du dir sicher?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ja, so viele Meisterdetektive haben wir hier zum Glück nicht.',
      },
    ],
  },
  'topic-koechin-kitchen-clock': {
    id: 'topic-koechin-kitchen-clock',
    npcId: 'koechin',
    title: 'Köchin',
    lines: [
      {
        speaker: 'player',
        text: 'Weißt du noch, wo du beim Lichtblitz warst?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'In der Uhrmacherwerkstatt. Ich wollte unsere Küchenuhr abholen, die ich zur Reparatur gebracht hatte.',
      },
      {
        speaker: 'player',
        text: 'War Papa auch dort?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ja, wir haben uns noch unterhalten, als es draußen plötzlich so hell wurde.',
      },
      {
        speaker: 'player',
        text: 'Und dann?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Dann hab ich mich erst mal furchtbar erschrocken!',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Dir geht\'s aber gut, oder? Du siehst ein bisschen gestresst aus.',
      },
      {
        speaker: 'player',
        text: 'Mir geht\'s gut. Ich versuche nur herauszufinden, was passiert ist.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ich hätte da vielleicht noch was für dich …',
      },
      {
        speaker: 'player',
        text: 'Bitte keinen Hokuspokus. 😂',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ach, ihr seid doch alle gleich!',
      },
    ],
  },
};

let confrontationSequenceLookup:
  | ((sequenceId: StorySequenceId) => StorySequence | null)
  | null = null;

/** Called by confrontationDialogues after its registry is ready. */
export function registerConfrontationSequenceLookup(
  lookup: (sequenceId: StorySequenceId) => StorySequence | null,
): void {
  confrontationSequenceLookup = lookup;
}

export function getStorySequence(
  sequenceId: StorySequenceId,
): StorySequence {
  const main = STORY_SEQUENCES[sequenceId as keyof typeof STORY_SEQUENCES];
  if (main) {
    return main;
  }

  const confrontation = confrontationSequenceLookup?.(sequenceId) ?? null;
  if (confrontation) {
    return confrontation;
  }

  throw new Error(`Unknown story sequence: ${sequenceId}`);
}

const NPC_INTRO_SEQUENCE_IDS: Record<string, StorySequenceId> = {
  mama: 'intro-mama',
  papa: 'intro-papa',
  schwester: 'intro-schwester',
  detective: 'intro-detective',
  bruder: 'intro-bruder',
  wirt: 'intro-wirt',
  koechin: 'intro-koechin',
  'beste-freundin': 'intro-beste-freundin',
};

export function getNpcIntroSequenceId(
  npcId: string,
): StorySequenceId | null {
  return NPC_INTRO_SEQUENCE_IDS[npcId] ?? null;
}

/** DEV-only registry for presentation replay; add entries as packages ship. */
export type StorySequenceReplayOption = {
  sequenceId: StorySequenceId;
  label: string;
};

export const STORY_SEQUENCE_REPLAY_OPTIONS: readonly StorySequenceReplayOption[] =
  [
    {
      sequenceId: 'intro-mama',
      label: 'C1.3b — Intro Mama',
    },
    {
      sequenceId: 'intro-papa',
      label: 'C1.3b — Intro Papa',
    },
    {
      sequenceId: 'intro-schwester',
      label: 'C1.3b — Intro Schwester',
    },
    {
      sequenceId: 'intro-detective',
      label: 'C1.3b — Intro Detektiv',
    },
    {
      sequenceId: 'intro-bruder',
      label: 'C1.3b — Intro Bruder',
    },
    {
      sequenceId: 'intro-wirt',
      label: 'C2.1 — Intro Wirt',
    },
    {
      sequenceId: 'intro-koechin',
      label: 'C2.1 — Intro Köchin',
    },
    {
      sequenceId: 'intro-beste-freundin',
      label: 'C3.1 — Intro Beste Freundin',
    },
    {
      sequenceId: 'topic-wirt-strange-discovery',
      label: 'C2.4 — Merkwürdiger Fund',
    },
    {
      sequenceId: 'gear-handover',
      label: 'B7 — Zahnradübergabe',
    },
    {
      sequenceId: 'photo-to-papa',
      label: 'B7 — Familienfoto',
    },
    {
      sequenceId: 'photo-to-schwester',
      label: 'C1.1 — Geheimnisvolles Foto',
    },
    {
      sequenceId: 'torn-message',
      label: 'C1.1 — Zerrissene Nachricht',
    },
    {
      sequenceId: 'torn-message-open',
      label: 'C1.1 — Nachricht (Schrank offen)',
    },
    {
      sequenceId: 'topic-mama-tavern-deliveries',
      label: 'C4.1 — Lieferungen für das Gasthaus',
    },
    {
      sequenceId: 'topic-mama-tavern-deliveries-known',
      label: 'C4.1 — Lieferungen (mit Hinweis)',
    },
    {
      sequenceId: 'topic-papa-tavern-floor-plan',
      label: 'C4.2 — Umbau des Gasthauses',
    },
    {
      sequenceId: 'winterheim-revelation',
      label: 'C7 — Wahrheit über Winterheim',
    },
    {
      sequenceId: 'topic-schwester-winterheim-truth',
      label: 'D1 — Wahrheit hinter Winterheim',
    },
    {
      sequenceId: 'topic-detective-light-flash',
      label: 'D2.1 — Detektiv Lichtblitz',
    },
    {
      sequenceId: 'topic-schwester-tower-figure',
      label: 'D2.1 — Gestalt am Glockenturm',
    },
    {
      sequenceId: 'topic-schwester-confidential-message',
      label: 'D2.1 — Vertrauliche Nachricht',
    },
    {
      sequenceId: 'topic-schwester-where-during-flash',
      label: 'D2.1 — Schwester beim Lichtblitz',
    },
    {
      sequenceId: 'topic-mama-last-delivery',
      label: 'D2.1 — Letzte Lieferung',
    },
    {
      sequenceId: 'topic-papa-clock-work',
      label: 'D2.1 — Arbeiten an der Uhr',
    },
    {
      sequenceId: 'topic-papa-damaged-tool',
      label: 'D2.1 — Beschädigtes Werkzeug',
    },
    {
      sequenceId: 'topic-papa-emergency-release',
      label: 'D7.1 — Sicherheitsabschaltung',
    },
    {
      sequenceId: 'topic-bruder-maintenance-key',
      label: 'D2.1 — Wartungsschlüssel',
    },
    {
      sequenceId: 'topic-bruder-key-return',
      label: 'D2.1 — Rückgabe des Schlüssels',
    },
    {
      sequenceId: 'topic-best-friend-last-guests',
      label: 'D2.1 — Letzte Gäste',
    },
    {
      sequenceId: 'topic-best-friend-new-agency',
      label: 'D2.1 — Neue Detektei',
    },
    {
      sequenceId: 'topic-wirt-agency-room',
      label: 'D2.1 — Raum der Detektei',
    },
    {
      sequenceId: 'topic-wirt-after-flash',
      label: 'D2.1 — Nach dem Lichtblitz',
    },
    {
      sequenceId: 'topic-koechin-kitchen-clock',
      label: 'D2.1 — Reparierte Küchenuhr',
    },
    {
      sequenceId: 'chapter4-closing',
      label: 'D7.2 — Kapitel-4-Abschluss',
    },
    {
      sequenceId: 'chapter4-closing-return',
      label: 'D7.2 — Kapitel-4-Abschluss (Rückkehr)',
    },
    {
      sequenceId: 'clock-tower-reunion',
      label: 'E1.2 — Wiedersehen im Glockenturm',
    },
    {
      sequenceId: 'memory-socket-completion',
      label: 'E2.2 — Erinnerungsfassungen abgeschlossen',
    },
    {
      sequenceId: 'rhythm-mechanism-completion',
      label: 'E3 — Taktwerk synchronisiert',
    },
    {
      sequenceId: 'fifth-socket-revelation',
      label: 'E4.2 — Erkenntnis der fünften Fassung',
    },
    {
      sequenceId: 'midnight-restoration',
      label: 'E5 — Mitternacht',
    },
    {
      sequenceId: 'clock-tower-farewell',
      label: 'E6 — Gemeinsamer Abschied',
    },
    {
      sequenceId: 'winterheim-departure',
      label: 'E7 — Winterheim verlassen',
    },
    {
      sequenceId: 'topic-freund-winterheim-creation',
      label: 'E1.2 — Winterheim erschaffen',
    },
    {
      sequenceId: 'topic-freund-tower-accident',
      label: 'E1.2 — Was im Turm passiert ist',
    },
    {
      sequenceId: 'topic-freund-who-is-responsible',
      label: 'E1.2 — Wer verantwortlich ist',
    },
    {
      sequenceId: 'topic-freund-how-clock-works',
      label: 'E1.2 — Wie die Uhr funktioniert',
    },
    {
      sequenceId: 'confrontation-confession',
      label: 'D5.3 — Geständnis',
    },
    {
      sequenceId: 'confrontation-confession-with-alibi',
      label: 'D5.3 — Geständnis (mit Alibi)',
    },
    {
      sequenceId: 'confrontation-detective-weak',
      label: 'D5.3 — Detektiv schwach',
    },
    {
      sequenceId: 'confrontation-detective-false-alibi',
      label: 'D5.3 — Detektiv Alibi',
    },
    {
      sequenceId: 'confrontation-detective-key',
      label: 'D5.3 — Detektiv Schlüssel',
    },
    {
      sequenceId: 'confrontation-detective-key-u1',
      label: 'D5.3 — Detektiv Schlüssel (U1)',
    },
    {
      sequenceId: 'confrontation-general-mama',
      label: 'D5.3 — Konfrontation Mama',
    },
    {
      sequenceId: 'confrontation-general-papa',
      label: 'D5.3 — Konfrontation Papa',
    },
    {
      sequenceId: 'confrontation-general-schwester',
      label: 'D5.3 — Konfrontation Schwester',
    },
    {
      sequenceId: 'confrontation-general-bruder',
      label: 'D5.3 — Konfrontation Bruder',
    },
    {
      sequenceId: 'confrontation-general-beste-freundin',
      label: 'D5.3 — Konfrontation Beste Freundin',
    },
    {
      sequenceId: 'confrontation-general-wirt',
      label: 'D5.3 — Konfrontation Wirt',
    },
    {
      sequenceId: 'confrontation-general-koechin',
      label: 'D5.3 — Konfrontation Köchin',
    },
    {
      sequenceId: 'confrontation-papa-tool',
      label: 'D5.3 — Papa Werkzeug',
    },
    {
      sequenceId: 'confrontation-papa-tool-access',
      label: 'D5.3 — Papa Werkzeug + Zugang',
    },
    {
      sequenceId: 'confrontation-papa-tool-v5',
      label: 'D5.3 — Papa Werkzeug V5',
    },
    {
      sequenceId: 'confrontation-papa-tool-no-fragment',
      label: 'D5.3 — Papa Werkzeug ohne Fragment',
    },
    {
      sequenceId: 'confrontation-bruder-key-match',
      label: 'D5.3 — Bruder Schlüssel',
    },
    {
      sequenceId: 'confrontation-schwester-message',
      label: 'D5.3 — Schwester Nachricht',
    },
    {
      sequenceId: 'confrontation-schwester-message-e4',
      label: 'D5.3 — Schwester Nachricht (E4)',
    },
  ];
