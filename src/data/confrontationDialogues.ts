import type {
  ConfrontationEvaluation,
  ConfrontationOutcomeKind,
} from './confrontationValidation';
import type { InvestigationSuspectId } from './suspectTheories';
import type { StoryLine, StorySequence, StorySequenceId } from './storySequences';
import { registerConfrontationSequenceLookup } from './storySequences';
import { getScene } from './scenes';
import { SCENE_CHARACTER_PLACEMENTS } from './characterPlacements';
import { getInvestigationSuspectCharacter } from './suspectTheories';

export type ConfrontationDialogueContext = {
  /** True once the metal fragment has been taken from the maintenance box. */
  metalFragmentTaken: boolean;
  /** True when U1 evidence is already discovered (not only submitted). */
  u1Discovered: boolean;
  /** True when Schwester already told the player where she was during the flash. */
  schwesterWhereKnown: boolean;
};

const player = (text: string): StoryLine => ({ speaker: 'player', text });
const npc = (text: string): StoryLine => ({ speaker: 'npc', text });
const narrator = (text: string): StoryLine => ({ speaker: 'narrator', text });

function sequence(
  id: StorySequenceId,
  suspectId: InvestigationSuspectId,
  title: string,
  lines: StoryLine[],
): StorySequence {
  return {
    id,
    npcId: suspectId,
    title,
    lines,
  };
}

function buildGeneralMama(): StorySequence {
  return sequence('confrontation-general-mama', 'mama', 'Mama', [
    player(
      'Ich versuche herauszufinden, wer den Lichtblitz ausgelöst hat. Kannst du mir erklären, was du damit zu tun hattest?',
    ),
    npc(
      'Natürlich, mein Schatz. Aber überleg erst mal, was du wirklich weißt und was du nur vermutest.',
    ),
    player('Dann muss ich wohl noch ein bisschen nachforschen.'),
  ]);
}

function buildGeneralPapa(): StorySequence {
  return sequence('confrontation-general-papa', 'papa', 'Papa', [
    player('Ich möchte mit dir über meine Theorie sprechen.'),
    npc(
      'Na, dann leg mal los. Aber überprüf erst, ob deine Hinweise auch wirklich zum Zeitpunkt passen.',
    ),
    player('Ich schau mir das noch mal an.'),
  ]);
}

function buildGeneralBruder(): StorySequence {
  return sequence('confrontation-general-bruder', 'bruder', 'Bruder', [
    player('Ich glaube, du hast etwas mit dem Unfall zu tun.'),
    npc('Was für ein Unfall?'),
    player('DER LICHTBLITZ!'),
    npc('Ach so. Ich dachte, du meinst was anderes.'),
    player('Was anderes?!'),
    npc('Egal.'),
    player('Ich brauche wohl noch mehr Beweise.'),
  ]);
}

function buildGeneralSchwester(schwesterWhereKnown: boolean): StorySequence {
  return sequence('confrontation-general-schwester', 'schwester', 'Schwester', [
    player('Ich habe da so eine Theorie ...'),
    npc('Oh nein. Nicht noch ein Ermittler!'),
    player('Ich muss jeden Verdacht überprüfen.'),
    npc(
      schwesterWhereKnown
        ? 'Dann überprüf bitte auch, was ich dir über das Postamt erzählt habe.'
        : 'Dann frag mich doch erst mal, wo ich überhaupt war.',
    ),
  ]);
}

function buildGeneralBesteFreundin(): StorySequence {
  return sequence(
    'confrontation-general-beste-freundin',
    'beste-freundin',
    'Beste Freundin',
    [
      player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
      npc('QUEEN?! Dein Ernst?'),
      player('Ich muss jeden Verdacht überprüfen.'),
      npc('Ich verkaufe Kaffee. Seit wann sehe ich aus wie eine Uhrmacherin?'),
      player('Das ist kein Alibi.'),
      npc('Und das ist keine Freundschaft mehr.'),
      npc('Spaß! Frag ruhig, wenn du noch was wissen willst.'),
    ],
  );
}

function buildGeneralWirt(): StorySequence {
  return sequence('confrontation-general-wirt', 'wirt', 'Wirt', [
    player('Ich muss dich wegen des Lichtblitzes befragen.'),
    npc('Darf ich wenigstens noch einen Schluck trinken, bevor das Verhör losgeht?'),
    player('Erst die Beweise.'),
    npc('Dann sammel mal weiter. Ich bleib hier.'),
  ]);
}

function buildGeneralKoechin(): StorySequence {
  return sequence('confrontation-general-koechin', 'koechin', 'Köchin', [
    player('Ich möchte dich wegen des Lichtblitzes zur Rede stellen.'),
    npc(
      'Wie soll ich denn gleichzeitig für alle kochen und ein magisches Uhrwerk bedienen?',
    ),
    player('Ich muss eben alles überprüfen.'),
    npc('Dann frag ruhig weiter nach. Hier gibt\'s nichts zu verheimlichen.'),
  ]);
}

function buildDetectiveWeak(): StorySequence {
  return sequence(
    'confrontation-detective-weak',
    'detective',
    'Meisterdetektiv',
    [
      player('Ich habe da eine Theorie.'),
      npc(
        'Eine interessante Theorie. Allerdings solltest du als meine angehende Detektivkollegin wissen, dass man für eine Beschuldigung auch Beweise benötigt.',
      ),
      player('Ich werde noch weiter ermitteln.'),
    ],
  );
}

function buildDetectiveFalseAlibi(): StorySequence {
  return sequence(
    'confrontation-detective-false-alibi',
    'detective',
    'Meisterdetektiv',
    [
      player('Deine Detektei gab es vor dem Lichtblitz noch gar nicht.'),
      npc(
        'Gut, vielleicht habe ich da ein kleines zeitliches Detail durcheinandergebracht.',
      ),
      player('Also warst du nicht hier?'),
      npc(
        'Das bedeutet doch noch lange nicht, dass ich etwas mit dem Lichtblitz zu tun hatte.',
      ),
    ],
  );
}

function buildDetectiveKey(u1Known: boolean): StorySequence {
  const closing = u1Known
    ? 'Und was genau soll mich mit diesem Startimpuls verbinden?'
    : 'Willst du mir jetzt ernsthaft erzählen, dass du weißt, was in diesem Uhrwerk passiert ist?';

  return sequence(
    u1Known
      ? 'confrontation-detective-key-u1'
      : 'confrontation-detective-key',
    'detective',
    'Meisterdetektiv',
    [
      player('Du hattest den Wartungsschlüssel.'),
      npc(`Ja, ich hatte den Schlüssel. Und? ${closing}`),
      player('Ich werde meine Theorie noch einmal überprüfen.'),
    ],
  );
}

function buildPapaTool(
  evaluation: ConfrontationEvaluation,
  ctx: ConfrontationDialogueContext,
): StorySequence {
  const { presented } = evaluation.submitted;
  const hasAccess = presented.z3;

  if (presented.v5) {
    return sequence('confrontation-papa-tool-v5', 'papa', 'Papa', [
      player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
      npc('Ach, jetzt werde ich hier auch noch verhört?'),
      player('Dein Werkzeug ist beschädigt.'),
      npc(
        'Du hast doch selbst festgestellt, dass das Stück nicht von meinem Werkzeug stammt.',
      ),
      player('Das werde ich noch einmal prüfen.'),
    ]);
  }

  if (!ctx.metalFragmentTaken) {
    const lines: StoryLine[] = [
      player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
      npc('Ach, jetzt werde ich hier auch noch verhört?'),
      player('Dein Werkzeug ist beschädigt.'),
    ];
    if (hasAccess) {
      lines.push(player('Und du hattest Zugang zum Uhrwerk.'));
    }
    lines.push(
      npc(
        'Vielleicht findest du ja am Uhrwerk eine Spur, die du mit meinem Werkzeug vergleichen kannst.',
      ),
      player('Das werde ich.'),
    );
    return sequence('confrontation-papa-tool-no-fragment', 'papa', 'Papa', lines);
  }

  if (hasAccess) {
    return sequence('confrontation-papa-tool-access', 'papa', 'Papa', [
      player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
      npc('Ach, jetzt werde ich hier auch noch verhört?'),
      player('Dein Werkzeug ist beschädigt. Und du hattest Zugang zum Uhrwerk.'),
      npc(
        'Dann solltest du vielleicht erst einmal überprüfen, ob dein Fund überhaupt zu meinem Werkzeug passt.',
      ),
      player('Das werde ich.'),
      npc('Sehr gut. Soll ich dir das Ergebnis dann auch noch ausdrucken?'),
    ]);
  }

  return sequence('confrontation-papa-tool', 'papa', 'Papa', [
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Ach, jetzt werde ich hier auch noch verhört?'),
    player('Dein Werkzeug ist beschädigt.'),
    npc(
      'Dann solltest du vielleicht erst einmal überprüfen, ob dein Fund überhaupt zu meinem Werkzeug passt.',
    ),
    player('Das werde ich.'),
  ]);
}

function buildBruderKeyMatch(): StorySequence {
  return sequence('confrontation-bruder-key-match', 'bruder', 'Bruder', [
    player('Das Metallstück aus dem Wartungskasten passt exakt zu deinem Schlüssel.'),
    npc('Krass.'),
    player('KRASS?! Mehr hast du dazu nicht zu sagen?'),
    npc(
      'Was soll ich denn sagen? Nur weil mir was gehört, heißt das doch nicht, dass ich es kaputtgemacht hab.',
    ),
    player('Wer hatte den Schlüssel denn sonst?'),
    npc(
      'Schau halt in mein Ausleihbuch. Dafür hab ich den ganzen Quatsch doch aufgeschrieben.',
    ),
  ]);
}

function buildSchwesterMessage(hasE4: boolean): StorySequence {
  const closing: StoryLine[] = hasE4
    ? [
        player('Und was stand in der Nachricht?'),
        npc(
          'Du hast die Nachricht doch gelesen. Da steht nichts von der Bedienung der Uhr.',
        ),
      ]
    : [
        player('Und was stand in der Nachricht?'),
        npc('Etwas über die Überraschung. Lies sie doch selbst.'),
      ];

  return sequence(
    hasE4 ? 'confrontation-schwester-message-e4' : 'confrontation-schwester-message',
    'schwester',
    'Schwester',
    [
      player('Du hattest doch diese vertrauliche Nachricht für den Glockenturm.'),
      npc('WILLST DU MICH JETZT ERNSTHAFT BESCHULDIGEN?!'),
      player('Ich stelle nur Fragen.'),
      npc(
        'Du klingst schon genauso wie unser selbsternannter Meisterdetektiv!',
      ),
      ...closing,
    ],
  );
}

function buildConfession(includeFalseAlibi: boolean): StorySequence {
  const mid: StoryLine[] = [
    player('Ich weiß jetzt, was beim Lichtblitz passiert ist.'),
    npc('Ach ja? Ich bin gespannt.'),
    player(
      'Jemand hat den äußeren Startmechanismus betätigt, während sich das Uhrwerk noch im Wartungsbetrieb befand.',
    ),
    npc('Eine durchaus plausible Theorie.'),
    player('Dabei ist ein Stück des Wartungsschlüssels abgebrochen.'),
    npc('Mhm.'),
    player(
      'Und genau dieser Schlüssel war zu diesem Zeitpunkt an dich ausgeliehen.',
    ),
    npc('Das ist jetzt aber schon sehr viel Interpretation ...'),
    player(
      'Du hattest die Gelegenheit. Du hattest den Schlüssel. Und nach dem Lichtblitz hast du ihn beschädigt zurückgegeben.',
    ),
    narrator('Er schweigt einen Moment.'),
  ];

  if (includeFalseAlibi) {
    mid.push(
      player('Und deine Detektei gab es damals noch gar nicht.'),
      npc('Ja gut ... das war vielleicht nicht mein bestes Alibi.'),
    );
  }

  mid.push(
    player('Was hast du gemacht?'),
    npc('ICH WOLLTE DOCH NUR HELFEN!'),
    player('Was?!'),
    npc(
      'Ich wollte einfach, dass alles rechtzeitig fertig wird. Alle hatten irgendwas zu tun und ich dachte, ich könnte wenigstens die Uhr fertig machen.',
    ),
    player('Also hast du den Mechanismus gestartet?'),
    npc('Ja ... und dann kam dieser Lichtblitz. Ich wusste überhaupt nicht, was passiert ist.'),
    player('Warum hast du niemandem davon erzählt?'),
    npc(
      'Weil ich dachte, ich bekomme das wieder hin. Ich wollte nicht derjenige sein, der alles kaputtgemacht hat.',
    ),
    player('Deshalb hast du die Detektei gegründet?'),
    npc(
      'Ja. Ich dachte, wenn ich herausfinde, was passiert ist, kann ich es vielleicht rückgängig machen.',
    ),
    player('Meeeen ...'),
    narrator('Er schaut beschämt zu Boden.'),
    player('Du hättest uns einfach um Hilfe bitten können.'),
    npc('Ich weiß.'),
    player('Na komm. Dann bekommen wir das jetzt zusammen wieder hin.'),
    npc('Als offizielles Ermittlerteam?'),
    player('Übertreib\'s nicht.'),
  );

  return sequence(
    includeFalseAlibi
      ? 'confrontation-confession-with-alibi'
      : 'confrontation-confession',
    'detective',
    'Meisterdetektiv',
    mid,
  );
}

function buildInnocentGeneral(
  suspectId: InvestigationSuspectId,
  ctx: ConfrontationDialogueContext,
): StorySequence {
  switch (suspectId) {
    case 'mama':
      return buildGeneralMama();
    case 'papa':
      return buildGeneralPapa();
    case 'schwester':
      return buildGeneralSchwester(ctx.schwesterWhereKnown);
    case 'bruder':
      return buildGeneralBruder();
    case 'detective':
      return buildDetectiveWeak();
    case 'beste-freundin':
      return buildGeneralBesteFreundin();
    case 'wirt':
      return buildGeneralWirt();
    case 'koechin':
      return buildGeneralKoechin();
  }
}

/**
 * Build the confrontation story sequence for a validated submission.
 * Uses only submitted evidence context for factual player claims.
 */
export function buildConfrontationStorySequence(
  evaluation: ConfrontationEvaluation,
  ctx: ConfrontationDialogueContext,
): StorySequence {
  const outcome: ConfrontationOutcomeKind = evaluation.outcome;

  switch (outcome) {
    case 'confession':
      return buildConfession(evaluation.falseAlibiArgumentPresent);
    case 'detective-false-alibi':
      return buildDetectiveFalseAlibi();
    case 'detective-key':
      return buildDetectiveKey(ctx.u1Discovered);
    case 'detective-weak':
      return buildDetectiveWeak();
    case 'papa-tool':
      return buildPapaTool(evaluation, ctx);
    case 'bruder-key-match':
      return buildBruderKeyMatch();
    case 'schwester-message':
      return buildSchwesterMessage(evaluation.submitted.presented.e4);
    case 'innocent-general':
    default:
      return buildInnocentGeneral(evaluation.submitted.suspectId, ctx);
  }
}

export function isConfessionSequenceId(sequenceId: StorySequenceId): boolean {
  return (
    sequenceId === 'confrontation-confession' ||
    sequenceId === 'confrontation-confession-with-alibi'
  );
}

/** Location guidance when confronting from Fallakte while NPC is elsewhere. */
export function getSuspectLocationGuidance(
  suspectId: InvestigationSuspectId,
): { sceneId: string; sceneName: string; characterName: string } {
  const placement = SCENE_CHARACTER_PLACEMENTS.find(
    (entry) => entry.characterId === suspectId,
  );
  const character = getInvestigationSuspectCharacter(suspectId);
  if (!placement) {
    return {
      sceneId: 'village-square',
      sceneName: 'Dorfplatz',
      characterName: character.displayName,
    };
  }
  const scene = getScene(placement.sceneId);
  return {
    sceneId: placement.sceneId,
    sceneName: scene.name,
    characterName: character.displayName,
  };
}

export function isSuspectPresentInScene(
  suspectId: InvestigationSuspectId,
  sceneId: string,
): boolean {
  return SCENE_CHARACTER_PLACEMENTS.some(
    (entry) => entry.characterId === suspectId && entry.sceneId === sceneId,
  );
}

/** Static sequences registered for DEV replay (representative variants). */
export const CONFRONTATION_REPLAY_SEQUENCES: StorySequence[] = [
  buildGeneralMama(),
  buildGeneralPapa(),
  buildGeneralSchwester(true),
  buildGeneralBruder(),
  buildGeneralBesteFreundin(),
  buildGeneralWirt(),
  buildGeneralKoechin(),
  buildDetectiveWeak(),
  buildDetectiveFalseAlibi(),
  buildDetectiveKey(false),
  buildDetectiveKey(true),
  buildBruderKeyMatch(),
  buildSchwesterMessage(false),
  buildSchwesterMessage(true),
  buildConfession(false),
  buildConfession(true),
  sequence('confrontation-papa-tool', 'papa', 'Papa', [
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Ach, jetzt werde ich hier auch noch verhört?'),
    player('Dein Werkzeug ist beschädigt.'),
    npc(
      'Dann solltest du vielleicht erst einmal überprüfen, ob dein Fund überhaupt zu meinem Werkzeug passt.',
    ),
    player('Das werde ich.'),
  ]),
  sequence('confrontation-papa-tool-access', 'papa', 'Papa', [
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Ach, jetzt werde ich hier auch noch verhört?'),
    player('Dein Werkzeug ist beschädigt. Und du hattest Zugang zum Uhrwerk.'),
    npc(
      'Dann solltest du vielleicht erst einmal überprüfen, ob dein Fund überhaupt zu meinem Werkzeug passt.',
    ),
    player('Das werde ich.'),
    npc('Sehr gut. Soll ich dir das Ergebnis dann auch noch ausdrucken?'),
  ]),
  sequence('confrontation-papa-tool-v5', 'papa', 'Papa', [
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Ach, jetzt werde ich hier auch noch verhört?'),
    player('Dein Werkzeug ist beschädigt.'),
    npc(
      'Du hast doch selbst festgestellt, dass das Stück nicht von meinem Werkzeug stammt.',
    ),
    player('Das werde ich noch einmal prüfen.'),
  ]),
  sequence('confrontation-papa-tool-no-fragment', 'papa', 'Papa', [
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Ach, jetzt werde ich hier auch noch verhört?'),
    player('Dein Werkzeug ist beschädigt.'),
    npc(
      'Vielleicht findest du ja am Uhrwerk eine Spur, die du mit meinem Werkzeug vergleichen kannst.',
    ),
    player('Das werde ich.'),
  ]),
];

const CONFRONTATION_BY_ID: Partial<Record<StorySequenceId, StorySequence>> =
  Object.fromEntries(
    CONFRONTATION_REPLAY_SEQUENCES.map((entry) => [entry.id, entry]),
  );

export function getConfrontationReplaySequence(
  sequenceId: StorySequenceId,
): StorySequence | null {
  return CONFRONTATION_BY_ID[sequenceId] ?? null;
}

registerConfrontationSequenceLookup(getConfrontationReplaySequence);
