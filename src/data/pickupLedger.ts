export type PickupPersonId =
  | 'wirt'
  | 'mama'
  | 'bruder'
  | 'meisterdetektiv'
  | 'koechin'
  | 'cafebesitzerin';

export type PickupSlotId =
  | 'P-43'
  | 'P-16'
  | 'P-82'
  | 'W-17'
  | 'P-59'
  | 'P-27';

export type ScratchMark = 'unknown' | 'excluded' | 'confirmed';

export type PickupPerson = {
  id: PickupPersonId;
  label: string;
};

export const PICKUP_SLOTS: readonly PickupSlotId[] = [
  'P-43',
  'P-16',
  'P-82',
  'W-17',
  'P-59',
  'P-27',
];

/**
 * Canonical person order for scratchpad row indices and save normalization.
 * Do not reorder — saved markings are stored by these indices.
 */
export const PICKUP_PEOPLE: readonly PickupPerson[] = [
  { id: 'wirt', label: 'Wirt' },
  { id: 'mama', label: 'Mama' },
  { id: 'bruder', label: 'Bruder' },
  { id: 'meisterdetektiv', label: 'Meisterdetektiv' },
  { id: 'koechin', label: 'Köchin' },
  { id: 'cafebesitzerin', label: 'Cafébesitzerin' },
];

/**
 * Alphabetical UI presentation only. Scratchpad access must still use
 * {@link getPickupPersonStorageIndex} into {@link PICKUP_PEOPLE}.
 */
export const PICKUP_PEOPLE_DISPLAY: readonly PickupPerson[] = [
  { id: 'bruder', label: 'Bruder' },
  { id: 'cafebesitzerin', label: 'Cafébesitzerin' },
  { id: 'koechin', label: 'Köchin' },
  { id: 'mama', label: 'Mama' },
  { id: 'meisterdetektiv', label: 'Meisterdetektiv' },
  { id: 'wirt', label: 'Wirt' },
];

/** Correct chronological assignment for slots P-43 … P-27 (unchanged). */
export const CORRECT_PICKUP_ORDER: readonly PickupPersonId[] = [
  'wirt',
  'mama',
  'bruder',
  'meisterdetektiv',
  'koechin',
  'cafebesitzerin',
];

export const INCORRECT_PICKUP_FEEDBACK =
  'Hmm… so ganz passt das noch nicht zu dem, was ich in Erinnerung habe.';

export const CORRECT_PICKUP_FEEDBACK =
  'Genau! Dann hat der Meisterdetektiv W-17 abgeholt. Das Paket war bei ihm.';

export function createEmptyPickupAssignments(): Array<PickupPersonId | null> {
  return PICKUP_SLOTS.map(() => null);
}

export function createEmptyPickupScratchpad(): ScratchMark[][] {
  return PICKUP_PEOPLE.map(() => PICKUP_SLOTS.map(() => 'unknown' as ScratchMark));
}

export function cycleScratchMark(current: ScratchMark): ScratchMark {
  if (current === 'unknown') {
    return 'excluded';
  }
  if (current === 'excluded') {
    return 'confirmed';
  }
  return 'unknown';
}

export function cyclePickupScratchpadCell(
  scratchpad: ScratchMark[][],
  personIndex: number,
  slotIndex: number,
): ScratchMark[][] {
  const row = scratchpad[personIndex];
  if (!row || row[slotIndex] === undefined) {
    return scratchpad;
  }

  const next = [...scratchpad];
  const nextRow = [...row];
  nextRow[slotIndex] = cycleScratchMark(row[slotIndex]);
  next[personIndex] = nextRow;
  return next;
}

export function isCorrectPickupAssignment(
  assignments: Array<PickupPersonId | null>,
): boolean {
  if (assignments.length !== CORRECT_PICKUP_ORDER.length) {
    return false;
  }

  return CORRECT_PICKUP_ORDER.every(
    (personId, index) => assignments[index] === personId,
  );
}

export function getPickupPersonLabel(personId: PickupPersonId): string {
  return (
    PICKUP_PEOPLE.find((person) => person.id === personId)?.label ?? personId
  );
}

/** Storage / scratchpad row index for a person id (canonical PICKUP_PEOPLE). */
export function getPickupPersonStorageIndex(
  personId: PickupPersonId,
): number {
  return PICKUP_PEOPLE.findIndex((person) => person.id === personId);
}
