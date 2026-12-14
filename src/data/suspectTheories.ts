import {
  CHARACTERS,
  type CharacterDefinition,
} from './characters';
import {
  INVESTIGATION_EVIDENCE,
  isInvestigationEvidenceId,
  type InvestigationEvidenceId,
} from './investigationEvidence';

function isArgumentationEvidenceId(
  value: unknown,
): value is InvestigationEvidenceId {
  return (
    isInvestigationEvidenceId(value) &&
    INVESTIGATION_EVIDENCE[value].kind === 'evidence'
  );
}

/** Eight human NPCs available as equal suspects in Chapter 4. */
export type InvestigationSuspectId =
  | 'mama'
  | 'papa'
  | 'schwester'
  | 'bruder'
  | 'detective'
  | 'beste-freundin'
  | 'wirt'
  | 'koechin';

export type TheorySectionId =
  | 'opportunity'
  | 'access'
  | 'cause'
  | 'connection'
  | 'contradiction';

export type TheorySlotRef = {
  sectionId: TheorySectionId;
  slotIndex: number;
};

export type SuspectTheory = {
  opportunity: [
    InvestigationEvidenceId | null,
    InvestigationEvidenceId | null,
  ];
  access: [InvestigationEvidenceId | null];
  cause: [InvestigationEvidenceId | null];
  connection: [
    InvestigationEvidenceId | null,
    InvestigationEvidenceId | null,
  ];
  contradiction: [
    InvestigationEvidenceId | null,
    InvestigationEvidenceId | null,
    InvestigationEvidenceId | null,
  ];
};

export type SuspectTheories = Record<InvestigationSuspectId, SuspectTheory>;

export type TheorySectionDefinition = {
  id: TheorySectionId;
  title: string;
  prompt: string;
  slotCount: number;
  optional: boolean;
};

export const INVESTIGATION_SUSPECT_IDS: readonly InvestigationSuspectId[] = [
  'mama',
  'papa',
  'schwester',
  'bruder',
  'detective',
  'beste-freundin',
  'wirt',
  'koechin',
] as const;

export const THEORY_SECTION_DEFINITIONS: readonly TheorySectionDefinition[] = [
  {
    id: 'opportunity',
    title: 'Gelegenheit',
    prompt:
      'Welche Hinweise sprechen dafür, dass diese Person beim Glockenturm sein konnte?',
    slotCount: 2,
    optional: false,
  },
  {
    id: 'access',
    title: 'Zugang',
    prompt: 'Wie konnte diese Person den Mechanismus bedienen?',
    slotCount: 1,
    optional: false,
  },
  {
    id: 'cause',
    title: 'Unfallursache',
    prompt: 'Was hat den Lichtblitz ausgelöst?',
    slotCount: 1,
    optional: false,
  },
  {
    id: 'connection',
    title: 'Verbindung zum Unfall',
    prompt: 'Welche Spuren verbinden diese Person mit dem Unfall?',
    slotCount: 2,
    optional: false,
  },
  {
    id: 'contradiction',
    title: 'Widerspruch in einer Aussage',
    prompt: 'Optional: Zusätzliche Argumente vorbringen.',
    slotCount: 3,
    optional: true,
  },
] as const;

const SECTION_SLOT_COUNTS: Record<TheorySectionId, number> = {
  opportunity: 2,
  access: 1,
  cause: 1,
  connection: 2,
  contradiction: 3,
};

export function isInvestigationSuspectId(
  value: unknown,
): value is InvestigationSuspectId {
  return (
    typeof value === 'string' &&
    (INVESTIGATION_SUSPECT_IDS as readonly string[]).includes(value)
  );
}

export function getInvestigationSuspectCharacter(
  suspectId: InvestigationSuspectId,
): CharacterDefinition {
  return CHARACTERS[suspectId];
}

export function createEmptySuspectTheory(): SuspectTheory {
  return {
    opportunity: [null, null],
    access: [null],
    cause: [null],
    connection: [null, null],
    contradiction: [null, null, null],
  };
}

export function createEmptySuspectTheories(): SuspectTheories {
  return {
    mama: createEmptySuspectTheory(),
    papa: createEmptySuspectTheory(),
    schwester: createEmptySuspectTheory(),
    bruder: createEmptySuspectTheory(),
    detective: createEmptySuspectTheory(),
    'beste-freundin': createEmptySuspectTheory(),
    wirt: createEmptySuspectTheory(),
    koechin: createEmptySuspectTheory(),
  };
}

function createEmptySlots(
  count: number,
): Array<InvestigationEvidenceId | null> {
  return Array.from({ length: count }, () => null);
}

function normalizeSlotArray(
  value: unknown,
  count: number,
  used: Set<InvestigationEvidenceId>,
): Array<InvestigationEvidenceId | null> {
  const source = Array.isArray(value) ? value : [];
  const next = createEmptySlots(count);

  for (let index = 0; index < count; index += 1) {
    const entry = source[index];
    if (!isArgumentationEvidenceId(entry)) {
      continue;
    }
    if (used.has(entry)) {
      continue;
    }
    used.add(entry);
    next[index] = entry;
  }

  return next;
}

export function normalizeSuspectTheory(value: unknown): SuspectTheory {
  const record =
    value && typeof value === 'object'
      ? (value as Record<string, unknown>)
      : {};
  const used = new Set<InvestigationEvidenceId>();

  return {
    opportunity: normalizeSlotArray(
      record.opportunity,
      SECTION_SLOT_COUNTS.opportunity,
      used,
    ) as SuspectTheory['opportunity'],
    access: normalizeSlotArray(
      record.access,
      SECTION_SLOT_COUNTS.access,
      used,
    ) as SuspectTheory['access'],
    cause: normalizeSlotArray(
      record.cause,
      SECTION_SLOT_COUNTS.cause,
      used,
    ) as SuspectTheory['cause'],
    connection: normalizeSlotArray(
      record.connection,
      SECTION_SLOT_COUNTS.connection,
      used,
    ) as SuspectTheory['connection'],
    contradiction: normalizeSlotArray(
      record.contradiction,
      SECTION_SLOT_COUNTS.contradiction,
      used,
    ) as SuspectTheory['contradiction'],
  };
}

export function normalizeSuspectTheories(value: unknown): SuspectTheories {
  const record =
    value && typeof value === 'object'
      ? (value as Record<string, unknown>)
      : {};

  const next = createEmptySuspectTheories();
  for (const suspectId of INVESTIGATION_SUSPECT_IDS) {
    next[suspectId] = normalizeSuspectTheory(record[suspectId]);
  }
  return next;
}

export function listTheorySlots(
  theory: SuspectTheory,
): Array<TheorySlotRef & { evidenceId: InvestigationEvidenceId | null }> {
  return THEORY_SECTION_DEFINITIONS.flatMap((section) =>
    Array.from({ length: section.slotCount }, (_, slotIndex) => ({
      sectionId: section.id,
      slotIndex,
      evidenceId: theory[section.id][slotIndex] ?? null,
    })),
  );
}

export function collectAssignedEvidenceIds(
  theory: SuspectTheory,
  exclude?: TheorySlotRef,
): Set<InvestigationEvidenceId> {
  const assigned = new Set<InvestigationEvidenceId>();

  for (const slot of listTheorySlots(theory)) {
    if (
      exclude &&
      slot.sectionId === exclude.sectionId &&
      slot.slotIndex === exclude.slotIndex
    ) {
      continue;
    }
    if (slot.evidenceId) {
      assigned.add(slot.evidenceId);
    }
  }

  return assigned;
}

export function getTheorySlotEvidence(
  theory: SuspectTheory,
  sectionId: TheorySectionId,
  slotIndex: number,
): InvestigationEvidenceId | null {
  const slots = theory[sectionId];
  if (slotIndex < 0 || slotIndex >= slots.length) {
    return null;
  }
  return slots[slotIndex] ?? null;
}

function withUpdatedSlot(
  theory: SuspectTheory,
  sectionId: TheorySectionId,
  slotIndex: number,
  evidenceId: InvestigationEvidenceId | null,
): SuspectTheory {
  const current = theory[sectionId];
  if (slotIndex < 0 || slotIndex >= current.length) {
    return theory;
  }
  if (current[slotIndex] === evidenceId) {
    return theory;
  }

  const nextSlots = [...current];
  nextSlots[slotIndex] = evidenceId;

  return {
    ...theory,
    [sectionId]: nextSlots,
  };
}

/**
 * Assign an evidence card to a theory slot.
 * Rejects unknown slots and duplicate IDs within the same theory.
 */
export function assignTheoryEvidence(
  theories: SuspectTheories,
  suspectId: InvestigationSuspectId,
  sectionId: TheorySectionId,
  slotIndex: number,
  evidenceId: InvestigationEvidenceId,
): SuspectTheories {
  const theory = theories[suspectId];
  const slots = theory[sectionId];
  if (slotIndex < 0 || slotIndex >= slots.length) {
    return theories;
  }

  if (!isArgumentationEvidenceId(evidenceId)) {
    return theories;
  }

  if (slots[slotIndex] === evidenceId) {
    return theories;
  }

  const assignedElsewhere = collectAssignedEvidenceIds(theory, {
    sectionId,
    slotIndex,
  });
  if (assignedElsewhere.has(evidenceId)) {
    return theories;
  }

  return {
    ...theories,
    [suspectId]: withUpdatedSlot(theory, sectionId, slotIndex, evidenceId),
  };
}

export function clearTheoryEvidence(
  theories: SuspectTheories,
  suspectId: InvestigationSuspectId,
  sectionId: TheorySectionId,
  slotIndex: number,
): SuspectTheories {
  const theory = theories[suspectId];
  const slots = theory[sectionId];
  if (slotIndex < 0 || slotIndex >= slots.length) {
    return theories;
  }
  if (slots[slotIndex] == null) {
    return theories;
  }

  return {
    ...theories,
    [suspectId]: withUpdatedSlot(theory, sectionId, slotIndex, null),
  };
}

export function countFilledTheorySlots(theory: SuspectTheory): number {
  return listTheorySlots(theory).filter((slot) => slot.evidenceId != null)
    .length;
}
