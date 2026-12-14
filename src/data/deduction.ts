import type { ProgressFlags } from '../game/types';

/** Stable letter IDs used by deduction rules (chapter 2 + future cases). */
export type EvidenceLetter =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J';

export type DeductionSuspectId = 'brother' | 'dog' | 'bird' | 'gang';

export type DeductionCaseId = 'missing-package';

export type DeductionSuspect = {
  id: DeductionSuspectId;
  label: string;
};

export type DeductionEvidence = {
  id: EvidenceLetter;
  /** Short label shown in the deduction UI. */
  label: string;
  isDiscovered: (flags: ProgressFlags) => boolean;
};

export type DeductionCaseDefinition = {
  id: DeductionCaseId;
  title: string;
  intro: string;
  suspects: DeductionSuspect[];
  evidence: DeductionEvidence[];
  correctSuspectId: DeductionSuspectId;
  /** Complete valid chains; order within a chain does not matter. */
  validChains: EvidenceLetter[][];
  /** Evidence letters that may support a successful accusation. */
  supportingEvidence: EvidenceLetter[];
  minEvidence: number;
  maxEvidence: number;
};

export type DeductionDraft = {
  caseId: DeductionCaseId;
  suspectId: DeductionSuspectId | null;
  evidenceIds: EvidenceLetter[];
};

export type DeductionVerdict =
  | 'wrong-suspect'
  | 'incomplete-chain'
  | 'irrelevant-evidence'
  | 'success';

export type DeductionValidationResult = {
  verdict: DeductionVerdict;
  feedback: string[];
};

/**
 * Chapter 2 missing-package deduction.
 * Maps to existing discovery flags from B3/B4 plus C/D from B5.1.
 */
export const MISSING_PACKAGE_DEDUCTION: DeductionCaseDefinition = {
  id: 'missing-package',
  title: 'Wer hat das Paket genommen?',
  intro:
    'Wähle einen Verdächtigen und drei oder vier entdeckte Hinweise. Dann präsentiere deine Theorie.',
  suspects: [
    { id: 'brother', label: 'Der Bruder' },
    { id: 'dog', label: 'Der Hund' },
    { id: 'bird', label: 'Ein Vogel' },
    { id: 'gang', label: 'Eine Diebesbande' },
  ],
  evidence: [
    {
      id: 'A',
      label: 'Verpackungspapier von W-17',
      isDiscovered: (flags) => flags.discoveredPackageWrapping,
    },
    {
      id: 'B',
      label: 'Bissspuren am Papier',
      isDiscovered: (flags) => flags.discoveredBiteMarks,
    },
    {
      id: 'C',
      label: 'Pfotenspuren vom Tatort',
      isDiscovered: (flags) => flags.discoveredTrailPawPrints,
    },
    {
      id: 'D',
      label: 'Vergleichsabdrücke des Hundes',
      isDiscovered: (flags) => flags.discoveredDogReferencePrints,
    },
    {
      id: 'E',
      label: 'Zeuge: Hund mit gestreiftem Band',
      isDiscovered: (flags) => flags.learnedBruderWitness,
    },
    {
      id: 'F',
      label: 'W-17 mit rot-weißem Band',
      isDiscovered: (flags) => flags.readShippingRecord,
    },
    {
      id: 'G',
      label: 'Menschlicher Schuhabdruck',
      isDiscovered: (flags) => flags.discoveredHumanFootprint,
    },
    {
      id: 'H',
      label: 'Sohlenprofil vom Fitnessstudio',
      isDiscovered: (flags) => flags.observedShoeProfile,
    },
    {
      id: 'I',
      label: 'Schwarze Feder',
      isDiscovered: (flags) => flags.discoveredBlackFeather,
    },
    {
      id: 'J',
      label: 'Theorie einer Diebesbande',
      isDiscovered: (flags) => flags.learnedGangTheory,
    },
  ],
  correctSuspectId: 'dog',
  validChains: [
    ['A', 'C', 'D'],
    ['A', 'E', 'F'],
  ],
  supportingEvidence: ['A', 'B', 'C', 'D', 'E', 'F'],
  minEvidence: 3,
  maxEvidence: 4,
};

export const DEDUCTION_CASES: Record<
  DeductionCaseId,
  DeductionCaseDefinition
> = {
  'missing-package': MISSING_PACKAGE_DEDUCTION,
};

export function getDeductionCase(
  caseId: DeductionCaseId,
): DeductionCaseDefinition {
  return DEDUCTION_CASES[caseId];
}

export function getDiscoveredDeductionEvidence(
  caseDef: DeductionCaseDefinition,
  flags: ProgressFlags,
): DeductionEvidence[] {
  return caseDef.evidence.filter((entry) => entry.isDiscovered(flags));
}

export function isEvidenceLetter(value: unknown): value is EvidenceLetter {
  return (
    typeof value === 'string' &&
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].includes(value)
  );
}

export function isDeductionSuspectId(
  value: unknown,
): value is DeductionSuspectId {
  return (
    typeof value === 'string' &&
    ['brother', 'dog', 'bird', 'gang'].includes(value)
  );
}

export function isDeductionCaseId(value: unknown): value is DeductionCaseId {
  return value === 'missing-package';
}

export function createEmptyDeductionDraft(
  caseId: DeductionCaseId,
): DeductionDraft {
  return {
    caseId,
    suspectId: null,
    evidenceIds: [],
  };
}

function includesChain(
  selected: ReadonlySet<EvidenceLetter>,
  chain: readonly EvidenceLetter[],
): boolean {
  return chain.every((letter) => selected.has(letter));
}

export function getWrongSuspectFeedback(suspectId: DeductionSuspectId): string {
  switch (suspectId) {
    case 'brother':
      return 'Dein Bruder? Möglich. Aber rein aus Bauchgefühl überzeugt mich das nicht – und Beweise sehen anders aus.';
    case 'bird':
      return 'Ein Vogel? Dramatisch. Leider stehlen die meisten Vögel keine nummerierten Zahnradpakete.';
    case 'gang':
      return 'Eine organisierte Bande klingt großartig – für einen Roman. Für diesen Fall brauche ich greifbarere Beweise.';
    case 'dog':
      return 'Der Hund? Interessant. Aber so überzeugend ist das noch nicht.';
  }
}

/**
 * Rule-based validation kept separate from UI presentation.
 */
export function validateDeductionSubmission(options: {
  caseDef: DeductionCaseDefinition;
  suspectId: DeductionSuspectId | null;
  evidenceIds: readonly EvidenceLetter[];
  flags: ProgressFlags;
}): DeductionValidationResult {
  const { caseDef, suspectId, evidenceIds, flags } = options;
  const unique = [...new Set(evidenceIds)];

  if (
    !suspectId ||
    unique.length < caseDef.minEvidence ||
    unique.length > caseDef.maxEvidence
  ) {
    return {
      verdict: 'incomplete-chain',
      feedback: [
        'Wähle einen Verdächtigen und drei oder vier entdeckte Hinweise.',
      ],
    };
  }

  for (const letter of unique) {
    const def = caseDef.evidence.find((entry) => entry.id === letter);
    if (!def || !def.isDiscovered(flags)) {
      return {
        verdict: 'incomplete-chain',
        feedback: [
          'Möglich wäre es. Aber was verbindet den Hund mit genau diesem Paket?',
        ],
      };
    }
  }

  if (suspectId !== caseDef.correctSuspectId) {
    return {
      verdict: 'wrong-suspect',
      feedback: [getWrongSuspectFeedback(suspectId)],
    };
  }

  const selected = new Set(unique);
  const hasCompleteChain = caseDef.validChains.some((chain) =>
    includesChain(selected, chain),
  );
  const supporting = new Set(caseDef.supportingEvidence);
  const hasIrrelevant = unique.some((letter) => !supporting.has(letter));

  if (!hasCompleteChain) {
    return {
      verdict: 'incomplete-chain',
      feedback: [
        'Möglich wäre es. Aber was verbindet den Hund mit genau diesem Paket?',
      ],
    };
  }

  if (hasIrrelevant) {
    return {
      verdict: 'irrelevant-evidence',
      feedback: [
        'Interessante Theorie, aber einige deiner Hinweise haben damit überhaupt nichts zu tun. Konzentrier dich auf die wirklich wichtigen Beweise.',
      ],
    };
  }

  return {
    verdict: 'success',
    feedback: [
      'Okay, das ergibt tatsächlich Sinn. Natürlich hatte ich den Hund auch schon im Verdacht.',
      'Aber wo er das Paket hingeschleppt hat, weiß ich leider auch nicht. Das müssen wir noch herausfinden.',
    ],
  };
}

/** Prefer the valid chain for which the player already has the most letters. */
export function getPreferredValidChain(
  caseDef: DeductionCaseDefinition,
  flags: ProgressFlags,
): EvidenceLetter[] {
  let best = caseDef.validChains[0];
  let bestCount = -1;

  for (const chain of caseDef.validChains) {
    const count = chain.filter((letter) => {
      const def = caseDef.evidence.find((entry) => entry.id === letter);
      return def?.isDiscovered(flags) ?? false;
    }).length;

    if (count > bestCount) {
      best = chain;
      bestCount = count;
    }
  }

  return [...best];
}

export function formatEvidenceChainLabel(
  caseDef: DeductionCaseDefinition,
  chain: readonly EvidenceLetter[],
): string {
  return chain
    .map((letter) => {
      const def = caseDef.evidence.find((entry) => entry.id === letter);
      return def ? `${letter} (${def.label})` : letter;
    })
    .join(' + ');
}
