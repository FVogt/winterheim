import type { DocumentId } from './documents';
import type { InvestigationEvidenceDiscovery } from './investigationEvidence';

export type RawTimeRecordId = 'A' | 'B' | 'C' | 'D' | 'E' | 'G';

export type InvestigationDocumentId =
  | 'maintenance-log'
  | 'pickup-confirmation-018'
  | 'clock-operating-manual-005'
  | 'clock-control-schematic-006'
  | 'post-day-log'
  | 'diploma-sign-order'
  | 'confidential-message-copy'
  | 'cafe-evening-records'
  | 'gym-notes-loans'
  | 'mechanical-event-strip'
  | 'emergency-release-instructions-007';

export type InvestigationFolderId =
  | 'workshop-records'
  | 'post-records'
  | 'cafe-records'
  | 'gym-records';

export type InvestigationDocumentMeta = {
  id: InvestigationDocumentId;
  documentId: DocumentId;
  title: string;
  source: string;
  clockBasis: string | null;
  rawTimeRecord: RawTimeRecordId | null;
  evidence: InvestigationEvidenceDiscovery[];
  presentation: 'text' | 'schematic';
};

export type InvestigationFolderDefinition = {
  id: InvestigationFolderId;
  title: string;
  intro: string;
  documentIds: InvestigationDocumentId[];
};

export const INVESTIGATION_DOCUMENT_IDS: InvestigationDocumentId[] = [
  'maintenance-log',
  'pickup-confirmation-018',
  'clock-operating-manual-005',
  'clock-control-schematic-006',
  'post-day-log',
  'diploma-sign-order',
  'confidential-message-copy',
  'cafe-evening-records',
  'gym-notes-loans',
  'mechanical-event-strip',
  'emergency-release-instructions-007',
];

export const INVESTIGATION_DOCUMENTS: Record<
  InvestigationDocumentId,
  InvestigationDocumentMeta
> = {
  'maintenance-log': {
    id: 'maintenance-log',
    documentId: 'maintenance-log',
    title: 'Wartungsbuch',
    source: 'Uhrmacherwerkstatt',
    clockBasis: 'Werkstattuhr',
    rawTimeRecord: 'A',
    evidence: [],
    presentation: 'text',
  },
  'pickup-confirmation-018': {
    id: 'pickup-confirmation-018',
    documentId: 'pickup-confirmation-018',
    title: 'Abholbestätigung Nr. 018',
    source: 'Uhrmacherwerkstatt',
    clockBasis: 'Werkstattuhr',
    rawTimeRecord: 'E',
    evidence: [],
    presentation: 'text',
  },
  'clock-operating-manual-005': {
    id: 'clock-operating-manual-005',
    documentId: 'clock-operating-manual-005',
    title: 'Betriebsanleitung der Weihnachtsuhr — Nr. 005',
    source: 'Uhrmacherwerkstatt',
    clockBasis: null,
    rawTimeRecord: null,
    evidence: [
      { id: 'z5', source: 'Betriebsanleitung Nr. 005' },
      { id: 'u5', source: 'Betriebsanleitung Nr. 005' },
    ],
    presentation: 'text',
  },
  'clock-control-schematic-006': {
    id: 'clock-control-schematic-006',
    documentId: 'clock-control-schematic-006',
    title: 'Steuerwege der Weihnachtsuhr — Nr. 006',
    source: 'Uhrmacherwerkstatt',
    clockBasis: null,
    rawTimeRecord: null,
    evidence: [],
    presentation: 'schematic',
  },
  'post-day-log': {
    id: 'post-day-log',
    documentId: 'post-day-log',
    title: 'Tagesprotokoll',
    source: 'Postamt',
    clockBasis: 'Postuhr',
    rawTimeRecord: 'B',
    evidence: [],
    presentation: 'text',
  },
  'diploma-sign-order': {
    id: 'diploma-sign-order',
    documentId: 'diploma-sign-order',
    title: 'Auftrag für Diplom und Türschild',
    source: 'Postamt',
    clockBasis: null,
    rawTimeRecord: null,
    evidence: [{ id: 'a3', source: 'Auftrag für Diplom und Türschild' }],
    presentation: 'text',
  },
  'confidential-message-copy': {
    id: 'confidential-message-copy',
    documentId: 'confidential-message-copy',
    title: 'Abschrift der vertraulichen Nachricht',
    source: 'Postamt',
    clockBasis: null,
    rawTimeRecord: null,
    evidence: [{ id: 'e4', source: 'Abschrift der vertraulichen Nachricht' }],
    presentation: 'text',
  },
  'cafe-evening-records': {
    id: 'cafe-evening-records',
    documentId: 'cafe-evening-records',
    title: 'Aufzeichnungen des Abends',
    source: 'Weihnachtscafé',
    clockBasis: 'Caféuhr',
    rawTimeRecord: 'C',
    evidence: [],
    presentation: 'text',
  },
  'gym-notes-loans': {
    id: 'gym-notes-loans',
    documentId: 'gym-notes-loans',
    title: 'Notizen & Ausleihen',
    source: 'Fitnessstudio',
    clockBasis: 'Fitnessstudiouhr',
    rawTimeRecord: 'D',
    evidence: [{ id: 'v2', source: 'Notizen & Ausleihen' }],
    presentation: 'text',
  },
  'mechanical-event-strip': {
    id: 'mechanical-event-strip',
    documentId: 'mechanical-event-strip',
    title: 'Mechanischer Ereignisstreifen',
    source: 'Äußerer Wartungskasten',
    clockBasis: 'Zentrales Uhrwerk',
    rawTimeRecord: 'G',
    evidence: [
      { id: 'u2', source: 'Mechanischer Ereignisstreifen' },
      { id: 'u3', source: 'Mechanischer Ereignisstreifen' },
      { id: 'u4', source: 'Mechanischer Ereignisstreifen' },
    ],
    presentation: 'text',
  },
  'emergency-release-instructions-007': {
    id: 'emergency-release-instructions-007',
    documentId: 'emergency-release-instructions-007',
    title: 'Anleitung zur Notentriegelung — Nr. 007',
    source: 'Papa',
    clockBasis: null,
    rawTimeRecord: null,
    evidence: [],
    presentation: 'text',
  },
};

export const INVESTIGATION_FOLDERS: Record<
  InvestigationFolderId,
  InvestigationFolderDefinition
> = {
  'workshop-records': {
    id: 'workshop-records',
    title: 'Uhrunterlagen',
    intro:
      'In Papas Ordner liegen mehrere Unterlagen zur Weihnachtsuhr. Du kannst sie jederzeit erneut lesen.',
    documentIds: [
      'maintenance-log',
      'pickup-confirmation-018',
      'clock-operating-manual-005',
      'clock-control-schematic-006',
      'emergency-release-instructions-007',
    ],
  },
  'post-records': {
    id: 'post-records',
    title: 'Ablageordner',
    intro:
      'Im Ablageordner des Postamts findest du mehrere Aufzeichnungen vom Abend des Lichtblitzes.',
    documentIds: [
      'post-day-log',
      'diploma-sign-order',
      'confidential-message-copy',
    ],
  },
  'cafe-records': {
    id: 'cafe-records',
    title: 'Café-Aufzeichnungen',
    intro: 'Hinter der Theke liegt das Abendbuch des Cafés.',
    documentIds: ['cafe-evening-records'],
  },
  'gym-records': {
    id: 'gym-records',
    title: 'Notizen & Ausleihen',
    intro: 'Am Trainingsplan hängen handschriftliche Notizen und Ausleihvermerke.',
    documentIds: ['gym-notes-loans'],
  },
};

export function isInvestigationDocumentId(
  value: unknown,
): value is InvestigationDocumentId {
  return (
    typeof value === 'string' &&
    (INVESTIGATION_DOCUMENT_IDS as readonly string[]).includes(value)
  );
}

export function isInvestigationFolderId(
  value: unknown,
): value is InvestigationFolderId {
  return (
    typeof value === 'string' &&
    Object.prototype.hasOwnProperty.call(INVESTIGATION_FOLDERS, value)
  );
}

export function isRawTimeRecordId(value: unknown): value is RawTimeRecordId {
  return (
    value === 'A' ||
    value === 'B' ||
    value === 'C' ||
    value === 'D' ||
    value === 'E' ||
    value === 'G'
  );
}

export function getInvestigationDocumentMetaByDocumentId(
  documentId: DocumentId,
): InvestigationDocumentMeta | null {
  const match = INVESTIGATION_DOCUMENT_IDS.find(
    (id) => INVESTIGATION_DOCUMENTS[id].documentId === documentId,
  );
  return match ? INVESTIGATION_DOCUMENTS[match] : null;
}

export function normalizeDiscoveredInvestigationDocuments(
  value: unknown,
): InvestigationDocumentId[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<InvestigationDocumentId>();
  for (const entry of value) {
    if (isInvestigationDocumentId(entry)) {
      seen.add(entry);
    }
  }

  return INVESTIGATION_DOCUMENT_IDS.filter((id) => seen.has(id));
}

export function normalizeDiscoveredRawTimeRecords(
  value: unknown,
): RawTimeRecordId[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const order: RawTimeRecordId[] = ['A', 'B', 'C', 'D', 'E', 'G'];
  const seen = new Set<RawTimeRecordId>();
  for (const entry of value) {
    if (isRawTimeRecordId(entry)) {
      seen.add(entry);
    }
  }

  return order.filter((id) => seen.has(id));
}
