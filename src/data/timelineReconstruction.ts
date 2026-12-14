import type { InvestigationDocumentId, RawTimeRecordId } from './investigationDocuments';
import type {
  DiscoveredInvestigationEvidence,
  InvestigationEvidenceDiscovery,
  InvestigationEvidenceId,
} from './investigationEvidence';
import { formatDigitalTime } from './clockOffsetPuzzle';

export type TimelineEventId =
  | 'T1'
  | 'T2'
  | 'T3'
  | 'T4'
  | 'T5'
  | 'T6'
  | 'T7'
  | 'T8'
  | 'T9'
  | 'T10';

export type TimelineDraft = Record<TimelineEventId, number | null>;

export type TimelineEventSource =
  | { kind: 'raw'; record: RawTimeRecordId }
  | { kind: 'observation'; evidenceId: 'obs-tower-figure-0002' };

export type TimelineEventDefinition = {
  id: TimelineEventId;
  title: string;
  sourceLabel: string;
  clockBasisLabel: string;
  originalMinutes: number;
  correctMinutes: number;
  discovery: TimelineEventSource;
  relatedDocumentId: InvestigationDocumentId | null;
};

export const TIMELINE_INCORRECT_FEEDBACK =
  'Deine Rekonstruktion enthält noch zeitliche Widersprüche.';

export const TIMELINE_CORRECT_FEEDBACK =
  'Alle Ereignisse wurden zeitlich korrekt rekonstruiert.';

export const TIMELINE_INCOMPLETE_FEEDBACK =
  'Sammle weitere Aufzeichnungen zum Unfall.';

export const TIMELINE_LIGHT_FLASH_MINUTES = 23 * 60 + 59;

/** Inclusive selectable window: 23:45 … 00:03 (19 values). */
export const TIMELINE_TIME_MIN = 23 * 60 + 45;
export const TIMELINE_TIME_MAX_WRAPPED = 0 * 60 + 3;

export const TIMELINE_EVENT_IDS: TimelineEventId[] = [
  'T1',
  'T2',
  'T3',
  'T4',
  'T5',
  'T6',
  'T7',
  'T8',
  'T9',
  'T10',
];

export const TIMELINE_EVENTS: TimelineEventDefinition[] = [
  {
    id: 'T1',
    title: 'Gestalt am Turm beobachtet',
    sourceLabel: 'Beobachtung der Schwester',
    clockBasisLabel: 'Postuhr',
    originalMinutes: 0 * 60 + 2,
    correctMinutes: 23 * 60 + 58,
    discovery: { kind: 'observation', evidenceId: 'obs-tower-figure-0002' },
    relatedDocumentId: null,
  },
  {
    id: 'T2',
    title: 'Küchenuhr abgeholt',
    sourceLabel: 'Abholbestätigung Nr. 018',
    clockBasisLabel: 'Werkstattuhr',
    originalMinutes: 23 * 60 + 57,
    correctMinutes: 23 * 60 + 57,
    discovery: { kind: 'raw', record: 'E' },
    relatedDocumentId: 'pickup-confirmation-018',
  },
  {
    id: 'T3',
    title: 'Wartungsschlüssel ausgeliehen',
    sourceLabel: 'Notizen & Ausleihen',
    clockBasisLabel: 'Fitnessstudiouhr',
    originalMinutes: 23 * 60 + 54,
    correctMinutes: 23 * 60 + 53,
    discovery: { kind: 'raw', record: 'D' },
    relatedDocumentId: 'gym-notes-loans',
  },
  {
    id: 'T4',
    title: 'Meisterdetektiv bezahlt',
    sourceLabel: 'Aufzeichnungen des Abends',
    clockBasisLabel: 'Caféuhr',
    originalMinutes: 23 * 60 + 53,
    correctMinutes: 23 * 60 + 55,
    discovery: { kind: 'raw', record: 'C' },
    relatedDocumentId: 'cafe-evening-records',
  },
  {
    id: 'T5',
    title: 'Wartungsklappe geöffnet',
    sourceLabel: 'Mechanischer Ereignisstreifen',
    clockBasisLabel: 'Zentrales Uhrwerk',
    originalMinutes: 23 * 60 + 58,
    correctMinutes: 23 * 60 + 58,
    discovery: { kind: 'raw', record: 'G' },
    relatedDocumentId: 'mechanical-event-strip',
  },
  {
    id: 'T6',
    title: 'Nachricht am Turm hinterlegt',
    sourceLabel: 'Tagesprotokoll',
    clockBasisLabel: 'Postuhr',
    originalMinutes: 23 * 60 + 55,
    correctMinutes: 23 * 60 + 51,
    discovery: { kind: 'raw', record: 'B' },
    relatedDocumentId: 'post-day-log',
  },
  {
    id: 'T7',
    title: 'Bruder bestellt im Café',
    sourceLabel: 'Aufzeichnungen des Abends',
    clockBasisLabel: 'Caféuhr',
    originalMinutes: 23 * 60 + 54,
    correctMinutes: 23 * 60 + 56,
    discovery: { kind: 'raw', record: 'C' },
    relatedDocumentId: 'cafe-evening-records',
  },
  {
    id: 'T8',
    title: 'Gebäcklieferung von Mama',
    sourceLabel: 'Tagesprotokoll',
    clockBasisLabel: 'Postuhr',
    originalMinutes: 23 * 60 + 57,
    correctMinutes: 23 * 60 + 53,
    discovery: { kind: 'raw', record: 'B' },
    relatedDocumentId: 'post-day-log',
  },
  {
    id: 'T9',
    title: 'Innerer Umschaltimpuls',
    sourceLabel: 'Mechanischer Ereignisstreifen',
    clockBasisLabel: 'Zentrales Uhrwerk',
    originalMinutes: 23 * 60 + 56,
    correctMinutes: 23 * 60 + 56,
    discovery: { kind: 'raw', record: 'G' },
    relatedDocumentId: 'mechanical-event-strip',
  },
  {
    id: 'T10',
    title: 'Papa kehrt in die Werkstatt zurück',
    sourceLabel: 'Wartungsbuch',
    clockBasisLabel: 'Werkstattuhr',
    originalMinutes: 23 * 60 + 46,
    correctMinutes: 23 * 60 + 46,
    discovery: { kind: 'raw', record: 'A' },
    relatedDocumentId: 'maintenance-log',
  },
];

export const TIMELINE_DOCUMENT_IDS: InvestigationDocumentId[] = [
  'maintenance-log',
  'pickup-confirmation-018',
  'post-day-log',
  'cafe-evening-records',
  'gym-notes-loans',
  'mechanical-event-strip',
];

export const TIMELINE_OFFSET_REFERENCE = [
  { label: 'Werkstatt', offset: 0 },
  { label: 'Postamt', offset: 4 },
  { label: 'Weihnachtscafé', offset: -2 },
  { label: 'Fitnessstudio', offset: 1 },
  { label: 'Zentrales Uhrwerk', offset: 0 },
] as const;

/** Build 23:45 … 23:59, then 00:00 … 00:03. */
export function buildTimelineTimeOptions(): number[] {
  const options: number[] = [];
  for (let minutes = TIMELINE_TIME_MIN; minutes < 24 * 60; minutes += 1) {
    options.push(minutes);
  }
  for (let minutes = 0; minutes <= TIMELINE_TIME_MAX_WRAPPED; minutes += 1) {
    options.push(minutes);
  }
  return options;
}

export const TIMELINE_TIME_OPTIONS = buildTimelineTimeOptions();

export function isTimelineEventId(value: unknown): value is TimelineEventId {
  return (
    typeof value === 'string' &&
    (TIMELINE_EVENT_IDS as readonly string[]).includes(value)
  );
}

export function createInitialTimelineDraft(): TimelineDraft {
  return {
    T1: null,
    T2: null,
    T3: null,
    T4: null,
    T5: null,
    T6: null,
    T7: null,
    T8: null,
    T9: null,
    T10: null,
  };
}

export function isSelectableTimelineMinutes(value: number): boolean {
  return TIMELINE_TIME_OPTIONS.includes(value);
}

export function normalizeTimelineDraft(value: unknown): TimelineDraft {
  const initial = createInitialTimelineDraft();
  if (!value || typeof value !== 'object') {
    return initial;
  }

  const record = value as Record<string, unknown>;
  const next = { ...initial };
  for (const id of TIMELINE_EVENT_IDS) {
    const entry = record[id];
    if (typeof entry === 'number' && isSelectableTimelineMinutes(entry)) {
      next[id] = entry;
    } else {
      next[id] = null;
    }
  }
  return next;
}

export function formatTimelineOffset(offset: number): string {
  if (offset > 0) {
    return `+${offset} Min.`;
  }
  if (offset < 0) {
    return `${offset} Min.`;
  }
  return '0 Min.';
}

export function formatTimelineClock(minutes: number): string {
  return formatDigitalTime(((minutes % 1440) + 1440) % 1440);
}

/** Sort key so 00:00–00:03 follow 23:59 within the accident window. */
export function getTimelineSortKey(minutes: number): number {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  if (normalized <= TIMELINE_TIME_MAX_WRAPPED) {
    return normalized + 1440;
  }
  return normalized;
}

export function hasDiscoveredTimelineEventSource(
  event: TimelineEventDefinition,
  discoveredRawTimeRecords: readonly RawTimeRecordId[],
  investigationEvidence: readonly DiscoveredInvestigationEvidence[],
): boolean {
  if (event.discovery.kind === 'raw') {
    return discoveredRawTimeRecords.includes(event.discovery.record);
  }

  const evidenceId = event.discovery.evidenceId;
  return investigationEvidence.some(
    (entry) => entry.id === evidenceId && entry.sources.length > 0,
  );
}

export function getDiscoveredTimelineEvents(
  discoveredRawTimeRecords: readonly RawTimeRecordId[],
  investigationEvidence: readonly DiscoveredInvestigationEvidence[],
): TimelineEventDefinition[] {
  return TIMELINE_EVENTS.filter((event) =>
    hasDiscoveredTimelineEventSource(
      event,
      discoveredRawTimeRecords,
      investigationEvidence,
    ),
  );
}

export function areAllTimelineSourcesDiscovered(
  discoveredRawTimeRecords: readonly RawTimeRecordId[],
  investigationEvidence: readonly DiscoveredInvestigationEvidence[],
): boolean {
  return TIMELINE_EVENTS.every((event) =>
    hasDiscoveredTimelineEventSource(
      event,
      discoveredRawTimeRecords,
      investigationEvidence,
    ),
  );
}

export function areAllTimelineInputsFilled(draft: TimelineDraft): boolean {
  return TIMELINE_EVENT_IDS.every((id) => draft[id] !== null);
}

export function areTimelineInputsCorrect(draft: TimelineDraft): boolean {
  return TIMELINE_EVENTS.every(
    (event) => draft[event.id] === event.correctMinutes,
  );
}

export type TimelinePreviewEntry =
  | {
      kind: 'event';
      id: TimelineEventId;
      title: string;
      minutes: number;
      orderIndex: number;
    }
  | {
      kind: 'flash';
      title: string;
      minutes: number;
    };

export function buildTimelinePreview(
  draft: TimelineDraft,
  discoveredEvents: readonly TimelineEventDefinition[],
): TimelinePreviewEntry[] {
  const entries: TimelinePreviewEntry[] = discoveredEvents.flatMap(
    (event, orderIndex) => {
      const minutes = draft[event.id];
      if (minutes === null) {
        return [];
      }
      return [
        {
          kind: 'event' as const,
          id: event.id,
          title: event.title,
          minutes,
          orderIndex,
        },
      ];
    },
  );

  entries.push({
    kind: 'flash',
    title: 'Lichtblitz',
    minutes: TIMELINE_LIGHT_FLASH_MINUTES,
  });

  return entries.sort((a, b) => {
    const keyDiff = getTimelineSortKey(a.minutes) - getTimelineSortKey(b.minutes);
    if (keyDiff !== 0) {
      return keyDiff;
    }
    if (a.kind === 'flash') {
      return 1;
    }
    if (b.kind === 'flash') {
      return -1;
    }
    return a.orderIndex - b.orderIndex;
  });
}

export function buildTimelineSolutionHint(
  discoveredRawTimeRecords: readonly RawTimeRecordId[],
  investigationEvidence: readonly DiscoveredInvestigationEvidence[],
): string {
  const discovered = getDiscoveredTimelineEvents(
    discoveredRawTimeRecords,
    investigationEvidence,
  );

  if (discovered.length === 0) {
    return 'Sammle zunächst zeitliche Aufzeichnungen. Danach kannst du die korrigierten Zeiten zuordnen.';
  }

  const lines = discovered.map(
    (event) =>
      `${event.id}: ${formatTimelineClock(event.correctMinutes)} (${event.title})`,
  );

  if (discovered.length < TIMELINE_EVENTS.length) {
    return `${lines.join(' · ')}. Sammle weitere Aufzeichnungen, um die übrigen Ereignisse zu ergänzen.`;
  }

  return `${lines.join(' · ')}. Der Lichtblitz bleibt fest bei 23:59.`;
}

export function collectTimelineDerivedEvidenceDiscoveries(options: {
  timelineSolved: boolean;
  discoveredDocuments: readonly InvestigationDocumentId[];
  investigationEvidence: readonly DiscoveredInvestigationEvidence[];
}): InvestigationEvidenceDiscovery[] {
  if (!options.timelineSolved) {
    return [];
  }

  const discoveries: InvestigationEvidenceDiscovery[] = [];
  const hasF = options.investigationEvidence.some(
    (entry) =>
      entry.id === 'obs-tower-figure-0002' && entry.sources.length > 0,
  );
  const hasCafeDeparture = options.investigationEvidence.some(
    (entry) =>
      entry.id === 'obs-cafe-detective-departure' && entry.sources.length > 0,
  );
  const hasDocumentD = options.discoveredDocuments.includes('gym-notes-loans');

  if (hasCafeDeparture) {
    discoveries.push({ id: 'o1', source: 'Zeitliche Rekonstruktion' });
    discoveries.push({ id: 'o1', source: 'Abgang aus dem Café' });
  }

  if (hasF) {
    discoveries.push({ id: 'o2', source: 'Zeitliche Rekonstruktion' });
    discoveries.push({ id: 'o2', source: 'Beobachtung der Schwester' });
  }

  discoveries.push(
    { id: 'o4', source: 'Zeitliche Rekonstruktion' },
    { id: 'o5', source: 'Zeitliche Rekonstruktion' },
    { id: 'o6', source: 'Zeitliche Rekonstruktion' },
    { id: 'o7', source: 'Zeitliche Rekonstruktion' },
    { id: 'o8', source: 'Zeitliche Rekonstruktion' },
  );

  if (hasDocumentD) {
    discoveries.push({ id: 'z1', source: 'Zeitliche Rekonstruktion' });
    discoveries.push({ id: 'z1', source: 'Notizen & Ausleihen' });
  }

  return discoveries;
}

export const TIMELINE_DERIVED_EVIDENCE_IDS: InvestigationEvidenceId[] = [
  'o1',
  'o2',
  'o4',
  'o5',
  'o6',
  'o7',
  'o8',
  'z1',
];
