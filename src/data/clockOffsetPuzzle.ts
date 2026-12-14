import type { InvestigationDocumentId } from './investigationDocuments';

export type AdjustableClockId = 'postOffice' | 'cafe' | 'gym';

export type ClockOffsetState = {
  postOffice: number;
  cafe: number;
  gym: number;
};

export const CLOCK_OFFSET_MIN = -8;
export const CLOCK_OFFSET_MAX = 8;
export const CLOCK_OFFSET_REFERENCE_MINUTES = 23 * 60 + 59;

export const CORRECT_CLOCK_OFFSETS: ClockOffsetState = {
  postOffice: 4,
  cafe: -2,
  gym: 1,
};

export const CLOCK_OFFSET_INCORRECT_FEEDBACK =
  'Die Einstellungen stimmen noch nicht mit allen Aufzeichnungen überein.';

export const CLOCK_OFFSET_CORRECT_FEEDBACK =
  'Alle Zeitabweichungen sind schlüssig rekonstruiert.';

/** Documents useful for offset calibration (raw time records A–E). */
export const CLOCK_OFFSET_DOCUMENT_IDS: InvestigationDocumentId[] = [
  'maintenance-log',
  'pickup-confirmation-018',
  'post-day-log',
  'cafe-evening-records',
  'gym-notes-loans',
];

export type ClockCardDefinition = {
  id: 'workshop' | AdjustableClockId;
  label: string;
  adjustable: boolean;
};

export const CLOCK_OFFSET_CARDS: ClockCardDefinition[] = [
  {
    id: 'workshop',
    label: 'Werkstatt',
    adjustable: false,
  },
  {
    id: 'postOffice',
    label: 'Postamt',
    adjustable: true,
  },
  {
    id: 'cafe',
    label: 'Weihnachtscafé',
    adjustable: true,
  },
  {
    id: 'gym',
    label: 'Fitnessstudio',
    adjustable: true,
  },
];

export function createInitialClockOffsets(): ClockOffsetState {
  return {
    postOffice: 0,
    cafe: 0,
    gym: 0,
  };
}

export function clampClockOffset(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  const rounded = Math.trunc(value);
  return Math.min(CLOCK_OFFSET_MAX, Math.max(CLOCK_OFFSET_MIN, rounded));
}

export function normalizeClockOffsets(value: unknown): ClockOffsetState {
  const initial = createInitialClockOffsets();
  if (!value || typeof value !== 'object') {
    return initial;
  }

  const record = value as Record<string, unknown>;
  return {
    postOffice: clampClockOffset(
      typeof record.postOffice === 'number' ? record.postOffice : initial.postOffice,
    ),
    cafe: clampClockOffset(
      typeof record.cafe === 'number' ? record.cafe : initial.cafe,
    ),
    gym: clampClockOffset(
      typeof record.gym === 'number' ? record.gym : initial.gym,
    ),
  };
}

export function stepClockOffset(
  current: number,
  direction: -1 | 1,
): number {
  return clampClockOffset(current + direction);
}

export function formatClockOffset(offset: number): string {
  if (offset > 0) {
    return `+${offset} Min.`;
  }
  if (offset < 0) {
    return `${offset} Min.`;
  }
  return '0 Min.';
}

export function getDisplayedMinutes(
  offset: number,
  referenceMinutes: number = CLOCK_OFFSET_REFERENCE_MINUTES,
): number {
  const total = referenceMinutes + offset;
  return ((total % 1440) + 1440) % 1440;
}

export function formatDigitalTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function getAnalogHandAngles(totalMinutes: number): {
  hourDegrees: number;
  minuteDegrees: number;
} {
  const hours12 = Math.floor(totalMinutes / 60) % 12;
  const minutes = totalMinutes % 60;
  return {
    minuteDegrees: minutes * 6,
    hourDegrees: hours12 * 30 + minutes * 0.5,
  };
}

export function getClockOffsetForCard(
  offsets: ClockOffsetState,
  cardId: ClockCardDefinition['id'],
): number {
  if (cardId === 'workshop') {
    return 0;
  }
  return offsets[cardId];
}

export function areClockOffsetsCorrect(offsets: ClockOffsetState): boolean {
  return (
    offsets.postOffice === CORRECT_CLOCK_OFFSETS.postOffice &&
    offsets.cafe === CORRECT_CLOCK_OFFSETS.cafe &&
    offsets.gym === CORRECT_CLOCK_OFFSETS.gym
  );
}
