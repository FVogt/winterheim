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
    player('Mama, wir müssen reden.'),
    npc('Oh Gott. Was ist passiert?'),
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('ICH?!'),
    player('Ja.'),
    npc('Ich steh hier den ganzen Tag in der Küche, back euch Plätzchen und jetzt werd ich auch noch beschuldigt?!'),
    player('Ich muss eben alle Möglichkeiten in Betracht ziehen.'),
    npc('Dann zieh doch mal die Möglichkeit in Betracht, dass du dir das noch mal genauer anschauen solltest.'),
    player('Maaaaamaaaaaa …'),
    npc('Jaaaa, Tochti? ❤️'),
    player('Vergiss es.'),
  ]);
}

function buildGeneralPapa(): StorySequence {
  return sequence('confrontation-general-papa', 'papa', 'Papa', [
    player('Papa, ich hab da eine Theorie.'),
    npc('Na, dann lass mal hören.'),
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Hast du dafür auch Beweise?'),
    player('Ich hab Hinweise!'),
    npc('Sind die zeitlich überprüft?'),
    player('Also …'),
    npc('Dokumentiert?'),
    player('Papa …'),
    npc('Ausgedruckt?'),
    player('PAPAAAA!'),
    npc('Ich frag ja nur.'),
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
    player('Was hast du gemacht?!'),
    npc('Wir reden hier gerade über den Lichtblitz. Konzentrier dich mal bitte auf deine Ermittlungen.'),
    player('Ich glaub, ich geh wieder.'),
  ]);
}

function buildGeneralSchwester(schwesterWhereKnown: boolean): StorySequence {
  return sequence('confrontation-general-schwester', 'schwester', 'Schwester', [
    player('Patrinkia, ich hab da so einen Verdacht.'),
    npc('Nein.'),
    player('Ich hab doch noch gar nichts gesagt!'),
    npc('Ich kenn dich.'),
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('SAG MAL, SPINNST DU?!'),
    player('Ich muss jeden Verdacht überprüfen!'),
    npc('Oh Gott, du wirst ja schon genauso wie mein Freund.'),
    player('Nimm das zurück!'),
    npc('Nein.'),
    npc(
      schwesterWhereKnown
        ? 'Und jetzt denk noch mal ganz genau darüber nach, was ich dir über das Postamt erzählt hab.'
        : 'Vielleicht fragst du mich erst mal, wo ich überhaupt war?!',
    ),
  ]);
}

function buildGeneralBesteFreundin(): StorySequence {
  return sequence(
    'confrontation-general-beste-freundin',
    'beste-freundin',
    'Beste Freundin',
    [
      player('Ich muss dir jetzt eine etwas unangenehme Frage stellen.'),
      npc('Oh mein Gott. Ich liebe unangenehme Fragen!'),
      player('Hast du etwas mit dem Lichtblitz zu tun?'),
      npc('…'),
      npc('QUEEN?!'),
      player('Was denn?'),
      npc('ICH DACHTE, ES GEHT UM JEMAND ANDEREN!'),
      player('😂'),
      npc('Ich verkaufe hier Kaffee und Kuchen. Seh ich aus wie eine Uhrmacherin?!'),
      player('Das ist kein Alibi.'),
      npc('Und das ist keine Freundschaft mehr.'),
      player('😂😂😂'),
      npc('Spaß, Queen. ❤️'),
      npc('Aber wenn du rausfindest, wer\'s war, will ich ALLES wissen.'),
    ],
  );
}

function buildGeneralWirt(): StorySequence {
  return sequence('confrontation-general-wirt', 'wirt', 'Wirt', [
    player('Ich muss dich jetzt mal verhören.'),
    npc('Ach herrje.'),
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Darf ich wenigstens noch einen Schluck trinken, bevor das Verhör losgeht?'),
    player('Na gut.'),
    narrator('Er nimmt einen Schluck von seinem Kristallweizen.'),
    npc('So. Was wird mir vorgeworfen?'),
    player('Ich hab\'s dir doch gerade gesagt!'),
    npc('Ach so. Ja, da bin ich unschuldig.'),
    player('So einfach ist das nicht!'),
    npc('Dann ermittel mal schön weiter. Ich lauf dir nicht weg.'),
    npc('Mein Glas ist ja noch voll.'),
  ]);
}

function buildGeneralKoechin(): StorySequence {
  return sequence('confrontation-general-koechin', 'koechin', 'Köchin', [
    player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
    npc('Ach, du meine Güte!'),
    player('Was hast du dazu zu sagen?'),
    npc('Hast du heute eigentlich schon was gegessen?'),
    player('Was hat das denn jetzt damit zu tun?'),
    npc('Na, du kommst auf ganz komische Gedanken.'),
    player('Du versuchst doch nur, vom Thema abzulenken!'),
    npc('Möchtest du trotzdem was essen?'),
    player('…'),
    player('Was gibt\'s denn?'),
  ]);
}

function buildDetectiveWeak(): StorySequence {
  return sequence(
    'confrontation-detective-weak',
    'detective',
    'Meisterdetektiv',
    [
      player('Ich hab da eine Theorie.'),
      npc('Ausgezeichnet! Meine Ausbildung trägt endlich Früchte.'),
      player('Ich glaube, du hast etwas mit dem Lichtblitz zu tun.'),
      npc('Ich nehme meine Aussage zurück.'),
      player('Was sagst du zu den Vorwürfen?'),
      npc('Als Meisterdetektiv muss ich dich darauf hinweisen, dass eine derart schwerwiegende Beschuldigung auch entsprechende Beweise erfordert.'),
      player('Du bist ganz schön überzeugt von dir.'),
      npc('Selbstverständlich. Ich kenne mich schließlich persönlich.'),
    ],
  );
}

function buildDetectiveFalseAlibi(): StorySequence {
  return sequence(
    'confrontation-detective-false-alibi',
    'detective',
    'Meisterdetektiv',
    [
      player('Du hast mir doch erzählt, dass du während des Lichtblitzes hier in deiner Detektei warst.'),
      npc('Korrekt.'),
      player('An deinem Schreibtisch.'),
      npc('Ebenfalls korrekt.'),
      player('Blöd nur, dass es deine Detektei damals noch gar nicht gab.'),
      npc('…'),
      player('Na?'),
      npc('Gut. Möglicherweise habe ich da ein kleines zeitliches Detail durcheinandergebracht.'),
      player('Ein kleines zeitliches Detail?!'),
      npc('Wir haben hier schließlich erhebliche Probleme mit den Uhren!'),
      player('Das ist jetzt nicht dein Ernst.'),
      npc('Selbst wenn ich nicht hier gewesen sein sollte, bedeutet das noch lange nicht, dass ich für den Lichtblitz verantwortlich bin.'),
    ],
  );
}

function buildDetectiveKey(u1Known: boolean): StorySequence {
  return u1Known
    ? sequence(
        'confrontation-detective-key-u1',
        'detective',
        'Meisterdetektiv',
        [
          player('Du hattest den Wartungsschlüssel.'),
          npc('Ja. Hatte ich.'),
          player('Und ich weiß mittlerweile auch, was den Lichtblitz ausgelöst hat.'),
          npc('…'),
          player('Möchtest du mir vielleicht irgendwas erzählen?'),
          npc('Was genau verbindet mich denn mit diesem Startimpuls?'),
          player('Du weichst meiner Frage aus.'),
          npc('Und du meiner.'),
          narrator('Zum ersten Mal wirkt er ein wenig angespannt.'),
        ],
      )
    : sequence(
        'confrontation-detective-key',
        'detective',
        'Meisterdetektiv',
        [
          player('Du hattest den Wartungsschlüssel.'),
          npc('Ja, und?'),
          player('Schon ein bisschen verdächtig, findest du nicht?'),
          npc('Ich durfte bei den Vorbereitungen helfen. Natürlich hatte ich dafür auch Werkzeug.'),
          player('Was hast du damit gemacht?'),
          npc('Weißt du denn überhaupt, was in diesem Uhrwerk passiert ist?'),
          player('…'),
          npc('Vielleicht solltest du das erst mal herausfinden.'),
          player('Mach dir mal keine Sorgen. Das werde ich.'),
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
      player('Papa, dein Schraubenschlüssel ist beschädigt.'),
      npc('Ja?'),
      player('Und ich hab da so einen Verdacht.'),
      npc('Du hast doch selbst festgestellt, dass das Metallstück nicht zu meinem Schraubenschlüssel passt.'),
      player('Ja, aber …'),
      npc('Aber?'),
      player('Ich wollte nur noch mal deine Reaktion testen.'),
      npc('Aha.'),
      player('Hat funktioniert.'),
    ]);
  }

  if (!ctx.metalFragmentTaken) {
    if (hasAccess) {
      return sequence('confrontation-papa-tool-no-fragment', 'papa', 'Papa', [
        player('Papa, dein Schraubenschlüssel ist beschädigt.'),
        npc('Das hast du richtig erkannt.'),
        player('Und du hattest Zugang zum Uhrwerk!'),
        npc('Und wie genau soll mein Schraubenschlüssel jetzt mit dem Lichtblitz zusammenhängen?'),
        player('Das finde ich noch heraus.'),
        npc('Vielleicht findest du ja am Uhrwerk eine Spur, die du mit meinem Werkzeug vergleichen kannst.'),
        player('Gute Idee.'),
        npc('Dafür bin ich doch da.'),
      ]);
    }
    return sequence('confrontation-papa-tool-no-fragment', 'papa', 'Papa', [
      player('Papa, dein Schraubenschlüssel ist beschädigt.'),
      npc('Das hast du richtig erkannt.'),
      npc('Und wie genau soll mein Schraubenschlüssel jetzt mit dem Lichtblitz zusammenhängen?'),
      player('Das finde ich noch heraus.'),
      npc('Vielleicht findest du ja am Uhrwerk eine Spur, die du mit meinem Werkzeug vergleichen kannst.'),
      player('Gute Idee.'),
      npc('Dafür bin ich doch da.'),
    ]);
  }

  if (hasAccess) {
    return sequence('confrontation-papa-tool-access', 'papa', 'Papa', [
      player('Papa, dein Schraubenschlüssel ist beschädigt.'),
      npc('Richtig.'),
      player('Und ich hab am Wartungskasten ein abgebrochenes Metallstück gefunden.'),
      npc('Auch richtig.'),
      player('Na?!'),
      npc('Was „Na“?'),
      player('Das ist doch verdächtig!'),
      player('Außerdem hattest du Zugang zum Uhrwerk!'),
      npc('Natürlich hatte ich Zugang zum Uhrwerk. Ich bin der Uhrmacher.'),
      npc('Hast du denn schon überprüft, ob dein Metallstück überhaupt zu meinem Schraubenschlüssel passt?'),
      player('Das werde ich jetzt machen.'),
      npc('Sehr gut. Soll ich dir das Ergebnis dann auch noch ausdrucken?'),
      player('Nein!'),
    ]);
  }

  return sequence('confrontation-papa-tool', 'papa', 'Papa', [
    player('Papa, dein Schraubenschlüssel ist beschädigt.'),
    npc('Richtig.'),
    player('Und ich hab am Wartungskasten ein abgebrochenes Metallstück gefunden.'),
    npc('Auch richtig.'),
    player('Na?!'),
    npc('Was „Na“?'),
    player('Das ist doch verdächtig!'),
    npc('Hast du denn schon überprüft, ob dein Metallstück überhaupt zu meinem Schraubenschlüssel passt?'),
    player('…'),
    npc('Dachte ich mir.'),
  ]);
}

function buildBruderKeyMatch(): StorySequence {
  return sequence('confrontation-bruder-key-match', 'bruder', 'Bruder', [
    player('Ich hab dich!'),
    npc('Hä?'),
    player('Das Metallstück aus dem Wartungskasten passt exakt zu deinem Schlüssel!'),
    npc('Krass.'),
    player('KRASS?! Mehr hast du dazu nicht zu sagen?!'),
    npc('Was soll ich denn sagen?'),
    player('Vielleicht, was dein Schlüssel da zu suchen hat?!'),
    npc('Wenn ich dir meine Hantel ausleihe und du lässt die auf deinen Fuß fallen, bin dann auch ich schuld?'),
    player('Das ist doch was ganz anderes!'),
    npc('Nee.'),
    player('…'),
    npc('Schau halt in mein Ausleihbuch. Dafür hab ich den ganzen Quatsch doch aufgeschrieben.'),
  ]);
}

function buildSchwesterMessage(hasE4: boolean): StorySequence {
  return hasE4
    ? sequence(
        'confrontation-schwester-message-e4',
        'schwester',
        'Schwester',
        [
          player('Du hattest doch diese vertrauliche Nachricht für den Glockenturm.'),
          npc('Ja?'),
          player('Schon ein bisschen verdächtig, oder?'),
          npc('WILLST DU MICH JETZT ERNSTHAFT BESCHULDIGEN?!'),
          player('Ich stelle nur Fragen!'),
          npc('Du hast die Nachricht doch gelesen!'),
          npc('Da steht überhaupt nichts davon, dass ich irgendwas an der Uhr machen sollte!'),
          player('Ja, aber …'),
          npc('UND ICH HAB MIR SO VIEL MÜHE MIT DEM HERZ GEGEBEN!'),
          player('Ja, das ist auch wirklich schön geworden. ❤️'),
        ],
      )
    : sequence(
        'confrontation-schwester-message',
        'schwester',
        'Schwester',
        [
          player('Du hattest doch diese vertrauliche Nachricht für den Glockenturm.'),
          npc('Ja?'),
          player('Schon ein bisschen verdächtig, oder?'),
          npc('WILLST DU MICH JETZT ERNSTHAFT BESCHULDIGEN?!'),
          player('Ich stelle nur Fragen!'),
          npc('Du klingst schon genauso wie mein Freund!'),
          player('Das ist jetzt wirklich beleidigend.'),
          npc('Dann lies dir die Nachricht doch einfach selbst durch!'),
          player('Wo ist die?'),
          npc('Die Abschrift ist in meinem Ablageordner!'),
        ],
      );
}

const CONFESSION_PREFIX: StoryLine[] = [
  player('So, Herr Meisterdetektiv. Ich glaube, ich hab deinen Fall gelöst.'),
  npc('MEINEN Fall?'),
  player('Ja, deinen Fall.'),
  npc('Na, da bin ich ja mal gespannt.'),
  player('Jemand hat den äußeren Startmechanismus betätigt, während sich das Uhrwerk noch im Wartungsbetrieb befand.'),
  npc('Eine durchaus plausible Theorie.'),
  player('Dabei ist ein Stück des Wartungsschlüssels abgebrochen.'),
  npc('Mhm.'),
  player('Und genau dieser Schlüssel war zu diesem Zeitpunkt an dich ausgeliehen.'),
  npc('Langsam, langsam. Jetzt werden hier aber ganz schön viele Behauptungen aufgestellt.'),
  player('Du hattest die Gelegenheit. Du hattest den Schlüssel. Und nach dem Lichtblitz hast du ihn mit einer abgebrochenen Spitze zurückgegeben.'),
  npc('Ja gut, aber der Schlüssel war ja offensichtlich auch nicht besonders stabil.'),
  player('Ernsthaft?!'),
  npc('Was denn?! Ich hab den schließlich nicht hergestellt!'),
];

const CONFESSION_ALIBI_INSERT: StoryLine[] = [
  player('Und dann hast du mir auch noch erzählt, dass du währenddessen an deinem Schreibtisch in der Detektei saßt.'),
  npc('Ja …'),
  player('In einer Detektei, die es zu diesem Zeitpunkt noch gar nicht gab!'),
  npc('Ja gut …'),
  npc('Im Nachhinein hätte ich mir da vielleicht etwas Besseres überlegen sollen.'),
];

const CONFESSION_SUFFIX: StoryLine[] = [
  player('Jetzt mal ganz im Ernst.'),
  player('Was hast du gemacht?'),
  narrator('Er schaut dich einen Moment lang an.'),
  npc('…'),
  npc('ICH WOLLTE DOCH NUR HELFEN!'),
  player('Was?!'),
  npc('Ja, was soll ich denn machen?! Alle waren die ganze Zeit mit irgendwas beschäftigt.'),
  npc('Deine Schwester hat die Sachen organisiert, dein Papa hat an der Uhr rumgeschraubt und Flo war sowieso die ganze Zeit damit beschäftigt, alles für dich vorzubereiten.'),
  npc('Und ich dachte mir halt, dann kümmer ich mich wenigstens darum, dass die Uhr läuft.'),
  player('Und deshalb hast du sie einfach gestartet?'),
  npc('JA, MIR HAT JA AUCH KEINER GESAGT, DASS ICH DAS NICHT DARF!'),
  player('Hat dir denn irgendjemand gesagt, dass du das machen sollst?'),
  npc('…'),
  npc('Nein.'),
  player('Aha.'),
  npc('Ich dachte halt, das wäre ganz einfach.'),
  npc('Schlüssel rein, einmal drehen, fertig.'),
  player('Und dann?'),
  npc('Dann ist dieser bescheuerte Schlüssel abgebrochen und plötzlich war alles hell.'),
  npc('Und seitdem steht die Uhr still.'),
  player('Warum hast du denn niemandem was gesagt?'),
  npc('Weil …'),
  narrator('Er senkt den Blick.'),
  npc('Ach, keine Ahnung.'),
  npc('Du weißt doch gar nicht, wie viel Mühe sich Flo mit dem ganzen Zeug hier gegeben hat.'),
  npc('Der hat sich so darauf gefreut, dir das alles zu zeigen.'),
  npc('Und dann komm ich daher und mach innerhalb von zwei Sekunden alles kaputt.'),
  player('Aber du wusstest doch gar nicht, was passieren würde.'),
  npc('Ja, trotzdem.'),
  npc('Als wir dann auch noch gemerkt haben, dass Flo verschwunden ist …'),
  npc('Ich hatte echt Schiss, dass das auch meine Schuld ist.'),
  narrator('Für einen Moment ist es still.'),
  player('Deshalb hast du die Detektei gegründet?'),
  npc('Ja.'),
  npc('Ich wollte herausfinden, was ich da überhaupt angestellt hab.'),
  npc('Und ich dachte, wenn ich das wieder hinbekomme, bevor du hier ankommst, dann merkt vielleicht keiner was.'),
  player('Und dein Plan war, dich selbst zu suchen?'),
  npc('Ja gut, wenn du das jetzt so formulierst …'),
  player('😂'),
  player('Du bist schon manchmal ein ganz schöner Depp.'),
  npc('Danke.'),
  player('Aber ein lieber Depp. ❤️'),
  npc('Das macht\'s jetzt auch nicht besser.'),
  player('Du wolltest Flo helfen. Das weiß ich doch.'),
  player('Und du hast das ja nicht mit Absicht gemacht.'),
  npc('Bist du mir jetzt arg böse?'),
  player('Nein.'),
  player('Aber du hättest uns das einfach sagen können, du Idiot.'),
  npc('Ja, ich weiß.'),
  player('Außerdem wissen wir doch noch gar nicht, was mit Flo passiert ist.'),
  player('Also finden wir das jetzt raus und bringen die ganze Sache wieder in Ordnung.'),
  npc('Zusammen?'),
  player('Ja, zusammen.'),
  npc('Als offizielles Ermittlerteam?'),
  player('Übertreib\'s nicht.'),
  npc('Ich könnte dir auch ein Diplom ausstellen.'),
  player('NEIN!'),
  npc('Musst ja nicht gleich so schreien.'),
];

function buildConfession(includeFalseAlibi: boolean): StorySequence {
  const lines: StoryLine[] = [
    ...CONFESSION_PREFIX,
    ...(includeFalseAlibi ? CONFESSION_ALIBI_INSERT : []),
    ...CONFESSION_SUFFIX,
  ];

  return sequence(
    includeFalseAlibi
      ? 'confrontation-confession-with-alibi'
      : 'confrontation-confession',
    'detective',
    'Meisterdetektiv',
    lines,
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
    player('Papa, dein Schraubenschlüssel ist beschädigt.'),
    npc('Richtig.'),
    player('Und ich hab am Wartungskasten ein abgebrochenes Metallstück gefunden.'),
    npc('Auch richtig.'),
    player('Na?!'),
    npc('Was „Na“?'),
    player('Das ist doch verdächtig!'),
    npc('Hast du denn schon überprüft, ob dein Metallstück überhaupt zu meinem Schraubenschlüssel passt?'),
    player('…'),
    npc('Dachte ich mir.'),
  ]),
  sequence('confrontation-papa-tool-access', 'papa', 'Papa', [
    player('Papa, dein Schraubenschlüssel ist beschädigt.'),
    npc('Richtig.'),
    player('Und ich hab am Wartungskasten ein abgebrochenes Metallstück gefunden.'),
    npc('Auch richtig.'),
    player('Na?!'),
    npc('Was „Na“?'),
    player('Das ist doch verdächtig!'),
    player('Außerdem hattest du Zugang zum Uhrwerk!'),
    npc('Natürlich hatte ich Zugang zum Uhrwerk. Ich bin der Uhrmacher.'),
    npc('Hast du denn schon überprüft, ob dein Metallstück überhaupt zu meinem Schraubenschlüssel passt?'),
    player('Das werde ich jetzt machen.'),
    npc('Sehr gut. Soll ich dir das Ergebnis dann auch noch ausdrucken?'),
    player('Nein!'),
  ]),
  sequence('confrontation-papa-tool-v5', 'papa', 'Papa', [
    player('Papa, dein Schraubenschlüssel ist beschädigt.'),
    npc('Ja?'),
    player('Und ich hab da so einen Verdacht.'),
    npc('Du hast doch selbst festgestellt, dass das Metallstück nicht zu meinem Schraubenschlüssel passt.'),
    player('Ja, aber …'),
    npc('Aber?'),
    player('Ich wollte nur noch mal deine Reaktion testen.'),
    npc('Aha.'),
    player('Hat funktioniert.'),
  ]),
  sequence('confrontation-papa-tool-no-fragment', 'papa', 'Papa', [
    player('Papa, dein Schraubenschlüssel ist beschädigt.'),
    npc('Das hast du richtig erkannt.'),
    npc('Und wie genau soll mein Schraubenschlüssel jetzt mit dem Lichtblitz zusammenhängen?'),
    player('Das finde ich noch heraus.'),
    npc('Vielleicht findest du ja am Uhrwerk eine Spur, die du mit meinem Werkzeug vergleichen kannst.'),
    player('Gute Idee.'),
    npc('Dafür bin ich doch da.'),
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
