import type { DiscoveredInvestigationEvidence } from './investigationEvidence';
import {
  isInvestigationEvidenceId,
  type InvestigationEvidenceId,
} from './investigationEvidence';
import { hasTechnicalReconstructionEvidence } from './technicalReconstruction';
import type {
  InvestigationSuspectId,
  SuspectTheory,
  TheorySectionId,
} from './suspectTheories';

const THEORY_SECTIONS: readonly TheorySectionId[] = [
  'opportunity',
  'access',
  'cause',
  'connection',
  'contradiction',
] as const;

function listTheorySlots(theory: SuspectTheory): Array<{
  sectionId: TheorySectionId;
  slotIndex: number;
  evidenceId: InvestigationEvidenceId | null;
}> {
  return THEORY_SECTIONS.flatMap((sectionId) =>
    theory[sectionId].map((evidenceId, slotIndex) => ({
      sectionId,
      slotIndex,
      evidenceId,
    })),
  );
}

/** Preconditions drawn from existing puzzle / progress flags. */
export type ConfrontationProgressSnapshot = {
  clockOffsetPuzzleSolved: boolean;
  timelinePuzzleSolved: boolean;
  technicalReconstructionSolved: boolean;
};

export type ConfrontationOutcomeKind =
  | 'confession'
  | 'detective-false-alibi'
  | 'detective-key'
  | 'detective-weak'
  | 'papa-tool'
  | 'bruder-key-match'
  | 'schwester-message'
  | 'innocent-general';

/**
 * Submitted evidence context for D5.3 dialogue selection.
 * Only includes IDs that are assigned and actually discovered.
 */
export type SubmittedEvidenceContext = {
  suspectId: InvestigationSuspectId;
  /** Flat list of discovered evidence IDs present in the theory. */
  evidenceIds: InvestigationEvidenceId[];
  bySection: Record<TheorySectionId, InvestigationEvidenceId[]>;
  /** Convenience flags for dialogue variants (presented + discovered only). */
  presented: {
    o1: boolean;
    o2: boolean;
    o3: boolean;
    o6: boolean;
    z1: boolean;
    z3: boolean;
    u1: boolean;
    v1: boolean;
    v2: boolean;
    v3: boolean;
    v4: boolean;
    v5: boolean;
    a1: boolean;
    a4: boolean;
    e4: boolean;
  };
};

export type ConfrontationEvaluation = {
  /** Internal outcome for D5.3 dialogue routing. */
  outcome: ConfrontationOutcomeKind;
  /** True only for the successful main accusation against the detective. */
  mainArgumentationValid: boolean;
  /**
   * True when A1+A4 appear together in the optional contradiction section
   * (discovered). Does not by itself imply main success.
   */
  falseAlibiArgumentPresent: boolean;
  submitted: SubmittedEvidenceContext;
};

const OPPORTUNITY_PAIRS: ReadonlyArray<
  readonly [InvestigationEvidenceId, InvestigationEvidenceId]
> = [
  ['o1', 'o2'],
  ['o2', 'o3'],
  ['o1', 'o3'],
] as const;

const CONNECTION_PAIRS: ReadonlyArray<
  readonly [InvestigationEvidenceId, InvestigationEvidenceId]
> = [
  ['v1', 'v2'],
  ['v1', 'v3'],
] as const;

function createEmptyBySection(): Record<
  TheorySectionId,
  InvestigationEvidenceId[]
> {
  return {
    opportunity: [],
    access: [],
    cause: [],
    connection: [],
    contradiction: [],
  };
}

function buildDiscoveredSet(
  discovered: readonly DiscoveredInvestigationEvidence[],
): Set<InvestigationEvidenceId> {
  const set = new Set<InvestigationEvidenceId>();
  for (const entry of discovered) {
    if (
      isInvestigationEvidenceId(entry.id) &&
      entry.sources.length > 0
    ) {
      set.add(entry.id);
    }
  }
  return set;
}

function collectSubmittedContext(
  suspectId: InvestigationSuspectId,
  theory: SuspectTheory,
  discovered: Set<InvestigationEvidenceId>,
): SubmittedEvidenceContext {
  const bySection = createEmptyBySection();
  const evidenceIds: InvestigationEvidenceId[] = [];
  const seen = new Set<InvestigationEvidenceId>();

  for (const slot of listTheorySlots(theory)) {
    const id = slot.evidenceId;
    if (!id || !discovered.has(id)) {
      continue;
    }
    bySection[slot.sectionId].push(id);
    if (!seen.has(id)) {
      seen.add(id);
      evidenceIds.push(id);
    }
  }

  const has = (id: InvestigationEvidenceId) => seen.has(id);

  return {
    suspectId,
    evidenceIds,
    bySection,
    presented: {
      o1: has('o1'),
      o2: has('o2'),
      o3: has('o3'),
      o6: has('o6'),
      z1: has('z1'),
      z3: has('z3'),
      u1: has('u1'),
      v1: has('v1'),
      v2: has('v2'),
      v3: has('v3'),
      v4: has('v4'),
      v5: has('v5'),
      a1: has('a1'),
      a4: has('a4'),
      e4: has('e4'),
    },
  };
}

function matchesExactUnorderedPair(
  ids: readonly InvestigationEvidenceId[],
  pairs: ReadonlyArray<readonly [InvestigationEvidenceId, InvestigationEvidenceId]>,
): boolean {
  if (ids.length !== 2) {
    return false;
  }
  const first = ids[0];
  const second = ids[1];
  if (!first || !second || first === second) {
    return false;
  }

  return pairs.some(
    ([a, b]) =>
      (first === a && second === b) || (first === b && second === a),
  );
}

function matchesExactSingleton(
  ids: readonly InvestigationEvidenceId[],
  expected: InvestigationEvidenceId,
): boolean {
  return ids.length === 1 && ids[0] === expected;
}

/**
 * Core main-argumentation check (detective only). Side-effect free.
 */
export function isValidMainArgumentation(
  suspectId: InvestigationSuspectId,
  theory: SuspectTheory,
  discoveredEvidence: readonly DiscoveredInvestigationEvidence[],
  progress: ConfrontationProgressSnapshot,
): boolean {
  if (suspectId !== 'detective') {
    return false;
  }

  if (!progress.clockOffsetPuzzleSolved || !progress.timelinePuzzleSolved) {
    return false;
  }

  if (
    !progress.technicalReconstructionSolved ||
    !hasTechnicalReconstructionEvidence(discoveredEvidence)
  ) {
    return false;
  }

  const discovered = buildDiscoveredSet(discoveredEvidence);
  if (!discovered.has('u1') || !discovered.has('z1')) {
    return false;
  }

  const opportunity = theory.opportunity.filter(
    (id): id is InvestigationEvidenceId => id != null && discovered.has(id),
  );
  const access = theory.access.filter(
    (id): id is InvestigationEvidenceId => id != null && discovered.has(id),
  );
  const cause = theory.cause.filter(
    (id): id is InvestigationEvidenceId => id != null && discovered.has(id),
  );
  const connection = theory.connection.filter(
    (id): id is InvestigationEvidenceId => id != null && discovered.has(id),
  );

  if (!matchesExactUnorderedPair(opportunity, OPPORTUNITY_PAIRS)) {
    return false;
  }
  if (!matchesExactSingleton(access, 'z1')) {
    return false;
  }
  if (!matchesExactSingleton(cause, 'u1')) {
    return false;
  }
  if (!matchesExactUnorderedPair(connection, CONNECTION_PAIRS)) {
    return false;
  }

  return true;
}

function hasFalseAlibiInContradiction(
  theory: SuspectTheory,
  discovered: Set<InvestigationEvidenceId>,
): boolean {
  const contradiction = theory.contradiction.filter(
    (id): id is InvestigationEvidenceId => id != null && discovered.has(id),
  );
  return contradiction.includes('a1') && contradiction.includes('a4');
}

function hasDetectiveKeyArguments(
  submitted: SubmittedEvidenceContext,
): boolean {
  if (!submitted.presented.z1) {
    return false;
  }
  return (
    submitted.presented.v1 ||
    submitted.presented.v2 ||
    submitted.presented.v3
  );
}

function resolveInnocentOutcome(
  suspectId: InvestigationSuspectId,
  submitted: SubmittedEvidenceContext,
): ConfrontationOutcomeKind {
  if (suspectId === 'papa' && submitted.presented.v4) {
    return 'papa-tool';
  }
  if (suspectId === 'bruder' && submitted.presented.v1) {
    return 'bruder-key-match';
  }
  if (
    suspectId === 'schwester' &&
    (submitted.presented.o6 || submitted.presented.e4)
  ) {
    return 'schwester-message';
  }
  return 'innocent-general';
}

/**
 * Central validator / submission evaluation.
 * Deterministic and side-effect-free: does not mutate theories, evidence or flags.
 */
export function evaluateTheorySubmission(input: {
  suspectId: InvestigationSuspectId;
  theory: SuspectTheory;
  discoveredEvidence: readonly DiscoveredInvestigationEvidence[];
  progress: ConfrontationProgressSnapshot;
}): ConfrontationEvaluation {
  const { suspectId, theory, discoveredEvidence, progress } = input;
  const discovered = buildDiscoveredSet(discoveredEvidence);
  const submitted = collectSubmittedContext(suspectId, theory, discovered);
  const falseAlibiArgumentPresent = hasFalseAlibiInContradiction(
    theory,
    discovered,
  );
  const mainArgumentationValid = isValidMainArgumentation(
    suspectId,
    theory,
    discoveredEvidence,
    progress,
  );

  let outcome: ConfrontationOutcomeKind;

  if (suspectId === 'detective') {
    if (mainArgumentationValid) {
      outcome = 'confession';
    } else if (falseAlibiArgumentPresent) {
      outcome = 'detective-false-alibi';
    } else if (hasDetectiveKeyArguments(submitted)) {
      outcome = 'detective-key';
    } else {
      outcome = 'detective-weak';
    }
  } else {
    outcome = resolveInnocentOutcome(suspectId, submitted);
  }

  return {
    outcome,
    mainArgumentationValid,
    falseAlibiArgumentPresent,
    submitted,
  };
}

/**
 * Shared submission entry point for all eight NPCs.
 * Empty / partial theories are allowed; no minimum evidence count.
 * Does not persist results or advance story state.
 */
export function submitTheoryConfrontation(input: {
  suspectId: InvestigationSuspectId;
  theory: SuspectTheory;
  discoveredEvidence: readonly DiscoveredInvestigationEvidence[];
  progress: ConfrontationProgressSnapshot;
}): ConfrontationEvaluation {
  return evaluateTheorySubmission(input);
}

/** Development-only summary string; safe for console / DevPanel display. */
export function formatConfrontationEvaluationForDev(
  evaluation: ConfrontationEvaluation,
): string {
  const { outcome, mainArgumentationValid, falseAlibiArgumentPresent, submitted } =
    evaluation;
  const sections = (
    Object.entries(submitted.bySection) as Array<
      [TheorySectionId, InvestigationEvidenceId[]]
    >
  )
    .map(([section, ids]) => `${section}:[${ids.join(',') || '—'}]`)
    .join(' ');

  return [
    `suspect=${submitted.suspectId}`,
    `outcome=${outcome}`,
    `mainValid=${mainArgumentationValid}`,
    `falseAlibi=${falseAlibiArgumentPresent}`,
    `evidence=[${submitted.evidenceIds.join(',') || '—'}]`,
    sections,
  ].join(' | ');
}

/** Exported for structural review / one-shot verification. */
export const MAIN_ARGUMENTATION_OPPORTUNITY_PAIRS = OPPORTUNITY_PAIRS;
export const MAIN_ARGUMENTATION_CONNECTION_PAIRS = CONNECTION_PAIRS;
