export type StorySpeaker = 'player' | 'npc' | 'narrator';

export type StoryLine = {
  speaker: StorySpeaker;
  /** Display name for npc lines; ignored for player/narrator. */
  speakerName?: string;
  text: string;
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
  | 'chapter4-closing-return';

export type StorySequence = {
  id: StorySequenceId;
  /**
   * NPC whose standard dialogue presentation (sprite + panel) is reused.
   * Omit for player-only reflection sequences without a portrait.
   */
  npcId?: string;
  title: string;
  lines: StoryLine[];
};

/** Static sequences; confrontation variants are registered via confrontationDialogues. */
export const STORY_SEQUENCES: Partial<Record<StorySequenceId, StorySequence>> = {
  'gear-handover': {
    id: 'gear-handover',
    npcId: 'papa',
    title: 'Papa',
    lines: [
      {
        speaker: 'player',
        text: 'Ich hab dein Zahnrad gefunden. Der Hund hatte es in seinem Versteck.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Na endlich! Ich hab die Bestellung schon dreimal ausgedruckt, weil ich dachte, ich hätte irgendwo einen Fehler gemacht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Moment, ich überprüfe das kurz.',
      },
      {
        speaker: 'narrator',
        text: 'Papa setzt das Zahnrad in seinen Prüfmechanismus ein und dreht vorsichtig an der Kurbel.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Vierundzwanzig Zähne, Vierkantaufnahme, Messing. Passt perfekt.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Aber das ist merkwürdig …',
      },
      {
        speaker: 'player',
        text: 'Was ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Der Mechanismus funktioniert. Eigentlich müsste das Uhrwerk damit wieder laufen können.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Wenn die Weihnachtsuhr trotzdem stillsteht, haben wir wohl ein ganz anderes Problem.',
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
        text: 'Schau mal, das habe ich auch beim Hund gefunden. Weißt du, was das bedeutet?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Wo hast du denn das her …?',
      },
      {
        speaker: 'player',
        text: 'Aus dem Holzlager. Was ist daran so besonders?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Eigentlich sollte das gar nicht dort sein.',
      },
      {
        speaker: 'player',
        text: 'Sondern?',
      },
      {
        speaker: 'narrator',
        text: 'Papa zögert einen Moment.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Sagen wir mal so: Dieses Foto ist nicht einfach irgendein Foto.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Heb es gut auf. Du wirst es noch brauchen.',
      },
      {
        speaker: 'player',
        text: 'Was verheimlicht ihr mir eigentlich alle?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Du solltest vielleicht noch einmal mit deiner Schwester sprechen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Und frag sie diesmal nicht nach Paketen.',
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
        text: 'Papa meinte, ich soll dir das hier zeigen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Woher hast du das denn?!',
      },
      {
        speaker: 'player',
        text: 'Das lag beim Hund im Holzlager. Warum?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ähm ... ach, gar nichts.',
      },
      {
        speaker: 'player',
        text: 'Du bist wirklich unglaublich schlecht darin, unauffällig zu sein.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich weiß überhaupt nicht, was du meinst.',
      },
      {
        speaker: 'player',
        text: 'Mhm.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Okay, hör zu. Wir hatten etwas geplant. Aber ich kann dir noch nicht alles erzählen.',
      },
      {
        speaker: 'player',
        text: 'Er ist verschwunden und hier steht die Zeit still. Findest du nicht, dass jetzt ein guter Zeitpunkt wäre?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja ... wahrscheinlich hast du recht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Wir haben uns in letzter Zeit öfter heimlich im Gasthaus getroffen.',
      },
      {
        speaker: 'player',
        text: 'Wer ist wir?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Das ist kompliziert. Es gab jedenfalls eine Nachricht wegen unserer Treffen. Mein Meisterdetektiv hat einen Teil davon mitgenommen.',
      },
      {
        speaker: 'player',
        text: 'Natürlich hat er das.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Vielleicht findest du damit heraus, was hier los ist. Ich will ja auch wissen, was schiefgelaufen ist.',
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
        text: 'Meine Schwester hat gesagt, dass du einen Teil einer Nachricht mitgenommen hast.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Konfisziert. Das ist ein wichtiger Unterschied.',
      },
      {
        speaker: 'player',
        text: 'Und wo ist sie jetzt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Sicher verwahrt. In meinem Aktenschrank.',
      },
      {
        speaker: 'player',
        text: 'Dann mach ihn doch auf.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Das ist momentan leider nicht möglich. Offenbar hat jemand den Schlüssel entwendet.',
      },
      {
        speaker: 'player',
        text: 'Hast du ihn vielleicht einfach verloren?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ein Meisterdetektiv verliert keine Schlüssel.',
      },
      {
        speaker: 'player',
        text: 'Natürlich nicht.',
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
        text: 'Meine Schwester hat gesagt, dass du einen Teil einer Nachricht mitgenommen hast.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Konfisziert. Das ist ein wichtiger Unterschied.',
      },
      {
        speaker: 'player',
        text: 'Die Nachricht aus deinem Aktenschrank?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Genau. Ein wichtiger Bestandteil meiner Ermittlungen.',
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
        text: 'Übrigens, ich habe den Paketdieb gefunden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Und? Wie viele waren es?',
      },
      {
        speaker: 'player',
        text: 'Einer. Es war der Hund.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Wusste ich. Der hat schon immer so einen kriminellen Blick gehabt.',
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
        text: 'Abgesehen davon, dass hier seit Ewigkeiten dieselbe Uhrzeit ist?',
      },
      {
        speaker: 'player',
        text: 'Ja.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Die sind ständig alle ins Gasthaus gegangen. Ich dachte, die treffen sich zum Trinken.',
      },
      {
        speaker: 'player',
        text: 'Und du bist nicht mitgegangen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ich musste trainieren. Prioritäten.',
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
        text: 'Mama?! Was machst du denn hier?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Na, was wohl? Ich backe. Möchtest du erst mal ein Plätzchen?',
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
        text: 'Papa? Du bist also auch hier?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Natürlich. Jemand muss die Uhr im Blick behalten.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Und die Unterlagen. Vor allem die Unterlagen.',
      },
    ],
  },
  'intro-schwester': {
    id: 'intro-schwester',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'player',
        text: 'Du arbeitest hier im Postamt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Klar. Jemand muss die Pakete im Blick behalten – und die Klingel ertragen.',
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
        text: 'Du bist der Meisterdetektiv?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Der Einzige. Selbst ernannt, selbst geprüft, selbst befördert.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Willkommen in der Meisterdetektei.',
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
        text: 'Du trainierst hier mitten in Winterheim?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Klar. Wenn die Zeit stehen bleibt, kann man wenigstens die Beine nicht stehen lassen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Theoretisch.',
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
        text: 'Du hast hier ein eigenes Gasthaus?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Natürlich. Irgendjemand muss ja dafür sorgen, dass hier niemand verdurstet.',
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
        text: 'Du bist ja auch hier!',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Natürlich, irgendjemand muss doch schauen, dass ihr alle etwas Vernünftiges esst.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Hast du schon was gegessen?',
      },
      {
        speaker: 'player',
        text: 'Ich versuche gerade herauszufinden, warum hier die Zeit stillsteht.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Das kannst du auch mit vollem Magen machen.',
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
        text: 'QUEEN! Endlich!',
      },
      {
        speaker: 'player',
        text: 'Du bist auch hier?!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ja! Und ich dachte schon, ich muss mich hier alleine über alle aufregen.',
      },
      {
        speaker: 'player',
        text: 'Was ist denn los?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Hast du fünf Minuten?',
      },
      {
        speaker: 'player',
        text: 'Die Uhr steht still. Ich glaube, ich habe sogar ein bisschen mehr Zeit.',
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
        text: 'Mama, wo bin ich hier eigentlich gelandet?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'In Winterheim natürlich!',
      },
      {
        speaker: 'player',
        text: 'Und wie bin ich hierhergekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach, das soll dir lieber jemand anderes erklären.',
      },
      {
        speaker: 'player',
        text: 'Das fängt ja gut an.',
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
        text: 'Sag mal, warum steht die Uhr eigentlich still?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Das ist eine ganz merkwürdige Geschichte.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Es gab plötzlich einen seltsamen Lichtblitz. Seitdem steht die Weihnachtsuhr still.',
      },
      {
        speaker: 'player',
        text: 'Und niemand weiß, was passiert ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Dein Papa versucht schon, das herauszufinden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Du kennst ihn ja. Der gibt keine Ruhe, bis er weiß, woran es liegt.',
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
        text: 'Hast du eigentlich meinen Freund gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Er wollte noch etwas am Glockenturm erledigen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Aber seit diesem Lichtblitz habe ich ihn nicht mehr gesehen.',
      },
      {
        speaker: 'player',
        text: 'Maaaaamaaaaaa! Warum sagst du mir das denn erst jetzt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach Schatz, ich wollte dich nicht gleich beunruhigen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Aber langsam mache ich mir wirklich Sorgen.',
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
        text: 'Hast du eigentlich ein Kristallweizen hier?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ein Kristallweizen um diese Uhrzeit?',
      },
      {
        speaker: 'player',
        text: 'Welche Uhrzeit denn? Es ist doch sowieso immer 23:59 Uhr.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach, was soll\'s. Da hast du auch wieder recht.',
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
        text: 'Weißt du, von wem die Pfotenabdrücke am Eingang sind?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach, die? Das ist der Hund von seinen Eltern.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Der kommt ständig vorbei, schüttelt den ganzen Schnee ab und stapft durchs Mehl, als gehöre die Bäckerei ihm.',
      },
      {
        speaker: 'player',
        text: 'Bist du dir sicher, dass er das war?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ganz sicher. Diese Pfoten würde ich überall wiedererkennen.',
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
        text: 'Kann man von hier aus direkt zum Holzweg gelangen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Normalerweise schon. Aber seit dem starken Schneefall ist der Durchgang komplett versperrt.',
      },
      {
        speaker: 'player',
        text: 'Also kommt da wirklich niemand mehr durch?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Nein. Die Leute laufen inzwischen über die Postkreuzung – oder eben gar nicht.',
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
        text: 'Mama, hast du vielleicht ein Leckerli für den Hund?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Natürlich. Der kleine Dieb kennt den Weg zur Bäckerei besser als mancher Briefträger.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Hier, nimm das.',
      },
      {
        speaker: 'player',
        text: 'Danke, Mama!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Und sag ihm, er soll meine Socken in Ruhe lassen.',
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
        text: 'Hast du eigentlich auch besondere Lieferungen für das Gasthaus vorbereitet?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach ja, die vielen Bestellungen. Irgendwann wusste ich gar nicht mehr, was wohin gehört.',
      },
      {
        speaker: 'player',
        text: 'Wie hast du da den Überblick behalten?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Wir haben jedem Ablageort ein eigenes Zeichen gegeben. So musste ich nur die entsprechenden Zeichen auf die Päckchen malen.',
      },
      {
        speaker: 'player',
        text: 'Hast du diese Zuordnung noch irgendwo?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Natürlich. Hier ist mein alter Lieferzettel. Den kannst du haben.',
      },
      {
        speaker: 'player',
        text: 'Danke, Mama!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Aber wenn du schon im Gasthaus bist, bring mir ein Stück Kuchen mit.',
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
        text: 'Ich habe gehört, dass du immer wieder besondere Lieferungen für das Gasthaus vorbereitet hast.',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Ach ja, die vielen Bestellungen. Irgendwann wusste ich gar nicht mehr, was wohin gehört.',
      },
      {
        speaker: 'player',
        text: 'Wie hast du da den Überblick behalten?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Wir haben jedem Ablageort ein eigenes Zeichen gegeben. So musste ich nur die entsprechenden Zeichen auf die Päckchen malen.',
      },
      {
        speaker: 'player',
        text: 'Hast du diese Zuordnung noch irgendwo?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Natürlich. Hier ist mein alter Lieferzettel. Den kannst du haben.',
      },
      {
        speaker: 'player',
        text: 'Danke, Mama!',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Aber wenn du schon im Gasthaus bist, bring mir ein Stück Kuchen mit.',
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
        text: 'Hast du schon herausgefunden, warum die Uhr stillsteht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Die Weihnachtsuhr steht fest bei 23:59 Uhr.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ich prüfe gerade den Diagnosemechanismus. Allerdings fehlt mir dafür genau ein Zahnrad.',
      },
      {
        speaker: 'player',
        text: 'Und ohne das kannst du nichts machen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Nichts, was ich vernünftig messen könnte. Und raten fangen wir hier gar nicht erst an.',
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
        text: 'Was für ein Zahnrad brauchst du denn?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ich habe mehrere bestellt, weil ich das Übersetzungsverhältnis erst ausrechnen musste.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Die richtige Bestellung müsste irgendwo im Archiv sein.',
      },
      {
        speaker: 'player',
        text: 'Du weißt nicht, welche von deinen Bestellungen die richtige ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Deshalb habe ich ja alles dokumentiert. Bauplan, Notizbuch und Materialproben liegen bereit.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Schau doch mal, ob du die passende Bestellung findest.',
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
        text: 'Wo finden wir jetzt das Zahnrad?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Das Paket zu W-17 sollte im Postamt angekommen sein.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Falls in der Abholliste etwas fehlt, frag deine Schwester.',
      },
      {
        speaker: 'player',
        text: 'Meinst du, die weiß das noch?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Die merkt sich doch sonst auch alles. Außer Empfängernamen offenbar.',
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
        text: 'Der Meisterdetektiv hat dein Paket abgeholt.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Dann solltest du als Nächstes mit ihm sprechen.',
      },
      {
        speaker: 'player',
        text: 'Na, das kann ja was werden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Bring ein bisschen Ordnung in den Fall.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Und bitte keine Fingerabdrücke auf meinen Plänen.',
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
        text: 'Hast du sonst irgendetwas Ungewöhnliches bemerkt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Abgesehen davon, dass die Zeit draußen stehen bleibt und ich trotzdem alles dreifach ausdrucke?',
      },
      {
        speaker: 'player',
        text: 'Warum druckst du eigentlich immer alles dreimal aus?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Falls mit den anderen beiden Exemplaren etwas passiert.',
      },
      {
        speaker: 'player',
        text: 'Natürlich.',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Aber sonst? Nein. Chaos gehört nicht in meine Werkstatt.',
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
        text: 'Hast du für die geheimen Treffen etwas im Gasthaus umgebaut?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ein paar Kleinigkeiten. Nichts Besonderes.',
      },
      {
        speaker: 'player',
        text: 'Was heißt denn ein paar Kleinigkeiten?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Ach, du kennst mich doch. Wenn ich schon etwas mache, dann mache ich es richtig.',
      },
      {
        speaker: 'player',
        text: 'Hast du noch einen Bauplan davon?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Natürlich. Ohne vernünftigen Plan fange ich doch gar nicht erst an.',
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
        text: 'Aber wehe, der kommt nicht wieder ordentlich zurück.',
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
        text: 'Und wie läuft\'s so im Postamt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Katastrophe.',
      },
      {
        speaker: 'player',
        text: 'Was ist passiert?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ach, eigentlich nichts. Hier kommt an, was Winterheim bestellt, und manchmal auch, was niemand erwartet.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Abholen, sortieren, lächeln. In dieser Reihenfolge.',
      },
      {
        speaker: 'player',
        text: 'Das Lächeln klappt ja schon mal hervorragend.',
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
        text: 'Ich suche ein Paket mit der Nummer W-17.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'W-17 … das klingelt.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Die Nummer steht in der Abholliste, aber der Name fehlt.',
      },
      {
        speaker: 'player',
        text: 'Wie kann der denn fehlen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Die Leute unterschreiben und verschwinden einfach. Als hätte ich hier nichts Besseres zu tun.',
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
        text: 'Weißt du noch, wer die Pakete abgeholt hat?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Nicht mehr alle. Aber an einen Teil der Reihenfolge erinnere ich mich.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Mama war unmittelbar vor unserem Bruder da.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Und zwischen dem Wirt und meinem Meisterdetektiv waren genau zwei andere Personen dran. Der Wirt war vor ihm da.',
      },
      {
        speaker: 'player',
        text: 'Haben denn alle ihre eigenen Pakete abgeholt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Nein. Manche haben auch Pakete für andere mitgenommen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Du musst herausfinden, wer tatsächlich hier war. Nicht, für wen die Pakete bestimmt waren.',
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
        text: 'Ist dir in letzter Zeit irgendetwas Merkwürdiges aufgefallen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Die Uhr steht still, die Leute holen Pakete ab, als wäre nichts, und irgendwer reißt Briefe mitten durch.',
      },
      {
        speaker: 'player',
        text: 'Also ein ganz normaler Arbeitstag?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'In Winterheim offensichtlich schon.',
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
        text: 'Was weißt du noch über eure geheimen Treffen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Wir haben uns heimlich im Gasthaus getroffen.',
      },
      {
        speaker: 'player',
        text: 'Und worum ging es dabei?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Mehr kann ich dir noch nicht erzählen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Aber mein Meisterdetektiv hat einen Teil der zerrissenen Nachricht mitgenommen. Vielleicht hilft sie dir weiter.',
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
        text: 'Wie läuft\'s denn mit deiner Detektei?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Meisterdetektei, bitte.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Frisch gegründet, bereits legendär.',
      },
      {
        speaker: 'player',
        text: 'Hast du überhaupt schon einen Fall gelöst?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Hier entstehen Theorien, Fäden und gelegentlich echte Hinweise. In dieser Reihenfolge.',
      },
      {
        speaker: 'player',
        text: 'Das war keine Antwort.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Das war eine ausgezeichnete Antwort.',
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
        text: 'Woran arbeitest du gerade?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'An mehreren Fällen gleichzeitig.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Manche sind geheim, manche dramatisch, manche … noch nicht ganz erfunden.',
      },
      {
        speaker: 'player',
        text: 'Also hast du gerade nichts zu tun?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ich habe alles unter Kontrolle.',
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
        text: 'Du hast doch das Paket W-17 abgeholt, oder?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ja! Ich habe es für Papa abgeholt.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ich habe es kurz auf einer Bank am Dorfplatz abgestellt. Als ich zurückkam, war es weg!',
      },
      {
        speaker: 'player',
        text: 'Warum lässt du ein Paket einfach auf einer Bank stehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Das ist jetzt nicht der entscheidende Punkt.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Das muss eine organisierte Bande gewesen sein.',
      },
      {
        speaker: 'player',
        text: 'Hast du denn irgendjemanden gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Dein Bruder war irgendwo in der Nähe.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Verdächtig? Möglicherweise. Zufall? Niemals.',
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
        text: 'Wie läuft das Training?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Hier riecht es nach Eisen, Handtüchern und guten Absichten.',
      },
      {
        speaker: 'player',
        text: 'Hältst du dich auch an deinen Trainingsplan?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Natürlich. Der Trainingsplan lügt nie.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Außer beim Punkt Cardio.',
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
        text: 'Ist dir hier irgendetwas Ungewöhnliches aufgefallen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ungewöhnlich ist hier relativ.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Die Uhr steht, draußen schneit es seit gefühlt immer und irgendwer lässt schmutzige Schuhe auf der Bank liegen.',
      },
      {
        speaker: 'player',
        text: 'Wessen Schuhe?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Könnten meine sein.',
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
        text: 'Hast du am Dorfplatz etwas Interessantes gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Da war ein Hund. Der hatte ein auffälliges rot-weiß gestreiftes Band im Maul.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Vorher war der Meisterdetektiv mit einem Paket unterwegs.',
      },
      {
        speaker: 'player',
        text: 'Hast du sonst noch etwas gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Nein. Ich war beschäftigt.',
      },
      {
        speaker: 'player',
        text: 'Womit?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Mit Atmung.',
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
        text: 'Ist der Hund auch hier am Fitnessstudio vorbeigekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Ja. Da hatte er das lange rot-weiße Band noch im Maul.',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Sah aus wie eine Siegespose.',
      },
      {
        speaker: 'player',
        text: 'Eine Siegespose?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Sehr sportlich. Sehr chaotisch.',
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
        text: 'Wie bist du denn auf den Namen gekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Gasthaus zum letzten Schluck.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Klingt doch gemütlich, oder?',
      },
      {
        speaker: 'player',
        text: 'Bei dir bleibt es doch sowieso nie beim letzten Schluck.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Deshalb funktioniert das Geschäftsmodell ja so gut.',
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
        text: 'Was kochst du denn Schönes?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ach, ein bisschen von allem. Hauptsache, niemand geht hier hungrig raus.',
      },
      {
        speaker: 'player',
        text: 'Du weißt schon, dass du nicht das ganze Dorf bekochen musst?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Natürlich weiß ich das.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Aber jetzt habe ich schon angefangen.',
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
        text: 'Stimmt es, dass ihr euch hier heimlich getroffen habt?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Heimlich? Wir haben uns ganz normal getroffen.',
      },
      {
        speaker: 'player',
        text: 'Und warum weiß ich dann nichts davon?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Gut, vielleicht war es ein kleines bisschen heimlich.',
      },
      {
        speaker: 'player',
        text: 'Was habt ihr denn gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Wir haben hier einiges vorbereitet. Dein Papa hat sogar extra etwas umgebaut.',
      },
      {
        speaker: 'player',
        text: 'Was hat er denn umgebaut?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Frag ihn am besten selbst. Der hat bestimmt noch irgendwo einen Bauplan.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Oder drei.',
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
        text: 'Hast du von hier aus etwas von dem Lichtblitz mitbekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Und wie! Plötzlich war draußen alles hell.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Danach habe ich auf die Uhr geschaut. 23:59 Uhr.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Und irgendwann habe ich mich gewundert, warum es immer noch nicht Mitternacht war.',
      },
      {
        speaker: 'player',
        text: 'Weißt du, was passiert ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Leider nein. Ich war hier im Gasthaus.',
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
        text: 'Ist dir seit dem Lichtblitz noch irgendetwas Merkwürdiges aufgefallen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ach, gut, dass du fragst. Da lag nach dem Lichtblitz plötzlich etwas auf dem Boden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Ich dachte erst, da hat jemand wieder sein Glas stehen lassen. Aber dafür ist das hier ein bisschen klein.',
      },
      {
        speaker: 'player',
        text: 'Zeig mal her.',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Hier, kannst du behalten. Für einen vernünftigen Schluck sind die sowieso zu klein.',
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
        text: 'Du weißt doch bestimmt auch etwas über diese geheimen Treffen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ach, Schatz. Das sollte eigentlich alles ganz anders laufen.',
      },
      {
        speaker: 'player',
        text: 'Was sollte anders laufen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ich würde dir wirklich gerne alles erklären. Aber erst einmal müssen wir herausfinden, was schiefgelaufen ist.',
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
        text: 'Es gab immer wieder besondere Lieferungen aus der Bäckerei.',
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
        text: 'Wo warst du, als dieser Lichtblitz aufgetaucht ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Hier in der Küche. Ich war gerade am Kochen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Dein Freund hatte vorher noch gesagt, dass er etwas erledigen muss.',
      },
      {
        speaker: 'player',
        text: 'Hat er gesagt, was?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Nein. Er wollte eigentlich gleich wiederkommen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Mach dir nicht zu viele Sorgen. Wir finden schon heraus, was passiert ist.',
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
        text: 'Was hast du denn da für Kräuter?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Ein bisschen Winterminze, Sternenbasilikum und Schneerosenkraut.',
      },
      {
        speaker: 'player',
        text: 'Schneerosenkraut?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'Damit kann man einen wunderbaren magischen Trank machen.',
      },
      {
        speaker: 'player',
        text: 'Und was bewirkt der?',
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
        text: 'Den nehme ich.',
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
        text: 'Seit wann hast du denn ein eigenes Café?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Queen, irgendwo muss man doch in Ruhe Kaffee trinken und lästern können.',
      },
      {
        speaker: 'player',
        text: 'Und dafür brauchst du gleich ein ganzes Café?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Du weißt doch, wie viel wir zu besprechen haben.',
      },
      {
        speaker: 'player',
        text: 'Okay, berechtigter Punkt.',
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
        text: 'Hast du eine Ahnung, was hier eigentlich los ist?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Keine Ahnung, aber ich sag dir eins: Irgendwas stimmt hier nicht.',
      },
      {
        speaker: 'player',
        text: 'Das mit der Uhr ist mir auch schon aufgefallen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ich meine nicht nur die Uhr. Alle benehmen sich total komisch.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Und sobald ich irgendwo auftauche, wechseln sie das Thema.',
      },
      {
        speaker: 'player',
        text: 'Vielleicht wollen sie einfach nicht, dass du alles weitererzählst.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Frechheit. Ich erzähle doch nicht alles weiter.',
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
    ],
  },
  'topic-best-friend-secret-meetings': {
    id: 'topic-best-friend-secret-meetings',
    npcId: 'beste-freundin',
    title: 'Beste Freundin',
    lines: [
      {
        speaker: 'player',
        text: 'Hast du irgendetwas von diesen geheimen Treffen im Gasthaus mitbekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Oh mein Gott, JA!',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Deine Schwester verschickt ständig irgendwelche geheimen Nachrichten. Dein Papa schleppt Baupläne durch die Gegend. Und dann verschwinden die alle regelmäßig im Gasthaus.',
      },
      {
        speaker: 'player',
        text: 'Vielleicht trinken die einfach zusammen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Queen, so viel können selbst die nicht trinken.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Ich war neulich dort und habe gesehen, wie der Wirt an der Seitenwand von diesem großen Bücherregal herumgefummelt hat.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Er hat so eine kleine Messingverzierung gedreht. Plötzlich ließ sich ein Teil der Seitenwand aufklappen.',
      },
      {
        speaker: 'player',
        text: 'Was war dahinter?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Irgendein merkwürdiger Mechanismus. Er hat es sofort wieder zugemacht, als er mich gesehen hat.',
      },
      {
        speaker: 'player',
        text: 'Das muss ich mir anschauen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Und danach erzählst du mir ALLES!',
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
        text: 'Hast du eigentlich meinen Freund irgendwo gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Heute leider noch nicht.',
      },
      {
        speaker: 'player',
        text: 'Ich mache mir langsam Sorgen.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Das verstehe ich.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Aber du musst das nicht alles alleine herausfinden. Wenn mir irgendwas auffällt, sag ich dir sofort Bescheid.',
      },
      {
        speaker: 'player',
        text: 'Danke.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Dafür bin ich doch da.',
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
        text: 'Was hältst du eigentlich von unserem Meisterdetektiv?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Meisterdetektiv? Hat er sich den Titel selbst gegeben?',
      },
      {
        speaker: 'player',
        text: 'Davon gehe ich aus.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Dann bin ich ab sofort Meisterpsychologin.',
      },
      {
        speaker: 'player',
        text: 'Und was ist deine erste Diagnose?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Alle hier brauchen dringend einen Kaffee.',
      },
      {
        speaker: 'player',
        text: 'Sehr professionelle Einschätzung.',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Danke. Macht fünf Euro.',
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
        text: 'Ein tiefes Knacken ertönt aus dem Inneren des Glockenturms. Die Verriegelung der schweren Holztür hat sich gelöst.',
      },
      {
        speaker: 'player',
        text: 'Hallo? Ist da jemand?',
      },
      {
        speaker: 'narrator',
        text: 'Für einen kurzen Moment glaubst du, aus dem Inneren ein Geräusch zu hören.',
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
        text: 'Ein tiefes Knacken ertönt aus dem Inneren des Glockenturms. Die Verriegelung der schweren Holztür hat sich gelöst.',
      },
      {
        speaker: 'player',
        text: 'Hallo? Ist da jemand?',
      },
      {
        speaker: 'narrator',
        text: 'Für einen kurzen Moment glaubst du, aus dem Inneren ein Geräusch zu hören.',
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
        text: 'Warte mal ...',
      },
      {
        speaker: 'player',
        text: 'Das hier ist alles für mich?',
      },
      {
        speaker: 'player',
        text: 'Die geheimen Treffen, die Nachrichten, all diese Vorbereitungen ...',
      },
      {
        speaker: 'player',
        text: 'Deshalb hat sich jeder so merkwürdig verhalten.',
      },
      {
        speaker: 'player',
        text: 'Aber wenn das alles eine Überraschung sein sollte, warum ist er dann nicht hier?',
      },
      {
        speaker: 'player',
        text: 'Irgendetwas muss schiefgelaufen sein.',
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
        text: 'Ich weiß jetzt, was ihr die ganze Zeit vor mir geheim gehalten habt.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'WAS?! Wer hat es dir erzählt? Ich war\'s nicht!',
      },
      {
        speaker: 'player',
        text: 'Niemand. Ich habe euren geheimen Vorbereitungsraum gefunden.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Oh ... also eigentlich sollte das alles ein bisschen anders ablaufen.',
      },
      {
        speaker: 'player',
        text: 'Und wo ist mein Freund?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Das wissen wir wirklich nicht. Kurz bevor alles fertig sein sollte, gab es diesen Lichtblitz. Seitdem steht die Uhr still.',
      },
      {
        speaker: 'player',
        text: 'Dann müssen wir herausfinden, was diesen Lichtblitz ausgelöst hat.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich habe kurz davor jemanden am Glockenturm gesehen. Ich konnte aber nicht erkennen, wer es war.',
      },
      {
        speaker: 'player',
        text: 'Vielleicht hat ja jemand etwas gesehen. Ich sollte mich mal im Dorf umhören.',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Unser Meisterdetektiv behauptet zumindest, dass er den ganzen Vorfall untersucht. Frag ihn ruhig auch.',
      },
      {
        speaker: 'player',
        text: 'Na, dann kann ja nichts mehr schiefgehen ...',
      },
    ],
  },
  'topic-detective-light-flash': {
    id: 'topic-detective-light-flash',
    npcId: 'detective',
    title: 'Meisterdetektiv',
    lines: [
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
        text: 'Hast du irgendetwas gesehen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Leider nein. Aber ich habe bereits mehrere vielversprechende Theorien.',
      },
      {
        speaker: 'npc',
        speakerName: 'Meisterdetektiv',
        text: 'Ein technischer Defekt, eine Fehlfunktion der Schneekugel, eine versehentliche Betätigung des Uhrwerks ... oder eine internationale Organisation, die Weihnachten verhindern möchte.',
      },
      {
        speaker: 'player',
        text: 'Bleiben wir vielleicht erst mal bei den ersten drei.',
      },
    ],
  },
  'topic-schwester-tower-figure': {
    id: 'topic-schwester-tower-figure',
    npcId: 'schwester',
    title: 'Schwester',
    lines: [
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich habe kurz vor dem Lichtblitz jemanden am Glockenturm gesehen.',
      },
      {
        speaker: 'player',
        text: 'Weißt du noch, wann das war?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ja, ziemlich genau sogar. Die Uhr hier im Postamt hat 00:02 angezeigt. Ich wollte gerade Feierabend machen.',
      },
      {
        speaker: 'player',
        text: 'Aber der Lichtblitz war doch um 23:59?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'JA, ICH WEISS! Ich hab doch selber keine Ahnung, was mit diesen ganzen Uhren los ist!',
      },
      {
        speaker: 'player',
        text: 'Konntest du erkennen, wer es war?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Nein. Ich habe durchs Fenster nur gesehen, dass sich jemand an diesem kleinen Kasten am Turm zu schaffen gemacht hat.',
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
        text: 'Was hast du vor dem Lichtblitz am Glockenturm gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Ich habe eine Nachricht hinterlegt. Ich durfte bei den Vorbereitungen in den äußeren Bereich des Turms.',
      },
      {
        speaker: 'player',
        text: 'Was stand darin?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Es ging um die Überraschung. Die Abschrift ist in meinem Ablageordner. Du kannst sie dir anschauen.',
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
        text: 'Warst du noch am Turm, als es geblitzt hat?',
      },
      {
        speaker: 'npc',
        speakerName: 'Schwester',
        text: 'Nein, ich war wieder hier im Postamt. Mama hatte Gebäck gebracht und wir haben noch geredet, als es passiert ist.',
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
        text: 'Weißt du noch, wo du beim Lichtblitz warst?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Im Postamt bei deiner Schwester. Ich hatte gerade die Gebäcklieferung gebracht. Wir standen noch zusammen dort, als es draußen plötzlich so hell wurde.',
      },
      {
        speaker: 'player',
        text: 'Sie war also die ganze Zeit bei dir?',
      },
      {
        speaker: 'npc',
        speakerName: 'Mama',
        text: 'Seit ich angekommen bin, ja.',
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
        text: 'Was hast du vor dem Lichtblitz am Turm gemacht?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Die vorbereitenden Wartungsarbeiten. Danach bin ich zurück in die Werkstatt. Meine Schlüssel sind hier, und die Unterlagen liegen im Ordner.',
      },
      {
        speaker: 'player',
        text: 'Könnte das Uhrwerk einen Defekt gehabt haben?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Möglich ist einiges. Schau dir die Anzeigen am Wartungskasten an und vergleich sie mit der Anleitung.',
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
        text: 'Was ist mit deinem Schraubenschlüssel passiert?',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Beim Arbeiten wohl ein bisschen zu viel Kraft aufgewendet.',
      },
      {
        speaker: 'player',
        text: 'Interessant ...',
      },
      {
        speaker: 'npc',
        speakerName: 'Papa',
        text: 'Was ist denn daran jetzt interessant?',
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
        text: 'Ich weiß jetzt, was passiert ist.',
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
        speaker: 'player',
        text: 'Und wie bekommen wir den Glockenturm wieder auf?',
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
        text: 'Ich habe dir die Anleitung ausgedruckt.',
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
    ],
  },
  'topic-bruder-maintenance-key': {
    id: 'topic-bruder-maintenance-key',
    npcId: 'bruder',
    title: 'Bruder',
    lines: [
      {
        speaker: 'player',
        text: 'Was ist denn mit deinem Schlüssel passiert?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Keine Ahnung. Der sah plötzlich so aus.',
      },
      {
        speaker: 'player',
        text: 'Wie kann ein Schlüssel plötzlich kaputt sein?',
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
        text: 'Steht in meinem Ausleihbuch. Ich schreib mir sowas mittlerweile auf, sonst krieg ich meine Sachen nie wieder.',
      },
      {
        speaker: 'player',
        text: 'Seit wann bist du so organisiert?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Seit mir jemand meine Lieblingshantel geklaut hat.',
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
        text: 'Wer hat dir W-03 zurückgegeben? Und wann?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Der Meisterdetektiv. Nach dem Lichtblitz. Vorher war die Spitze noch ganz, da bin ich mir sicher.',
      },
      {
        speaker: 'player',
        text: 'Und danach?',
      },
      {
        speaker: 'npc',
        speakerName: 'Bruder',
        text: 'Abgebrochen. Er meinte, der wäre bestimmt schon vorher so gewesen. War er nicht.',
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
        text: 'Weißt du noch, wer kurz vor dem Lichtblitz bei dir war?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Unser Meisterdetektiv war da. Nach dem Bezahlen ist er direkt raus Richtung Dorfplatz.',
      },
      {
        speaker: 'player',
        text: 'Und mein Bruder?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Der saß noch hier, als es geblitzt hat. Mit seinem Proteinshake und seinem Kuchen. Diese Kombination, Queen ...',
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
        text: 'Seit wann gibt es diese Detektei eigentlich?',
      },
      {
        speaker: 'npc',
        speakerName: 'Beste Freundin',
        text: 'Nach dem Lichtblitz kam er ganz aufgeregt an und hat verkündet, dass er jetzt eine eigene Detektei eröffnet. Meisterdetektiv! Ich kann nicht mehr.',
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
        text: 'Was war vor der Detektei in dem Raum?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Mein verschlossener Lagerraum. Den einzigen Schlüssel hatte ich. Einen Schreibtisch gab\'s da auch nicht.',
      },
      {
        speaker: 'player',
        text: 'Wann hat er den Schlüssel bekommen?',
      },
      {
        speaker: 'npc',
        speakerName: 'Wirt',
        text: 'Erst nach dem Lichtblitz. Da meinte er, er braucht ein Büro für seine Ermittlungen.',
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
        text: 'Was hast du beim Lichtblitz gesehen?',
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
        text: 'Ich hab aus dem Fenster geschaut. Direkt danach kam unser Meisterdetektiv aus Richtung Glockenturm. Mehr hab ich nicht gesehen.',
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
        text: 'Wo warst du, als es geblitzt hat?',
      },
      {
        speaker: 'npc',
        speakerName: 'Köchin',
        text: 'In der Werkstatt. Ich hatte unsere Küchenuhr zur Reparatur gebracht und wollte sie abholen.',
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
