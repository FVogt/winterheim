import type { DocumentId } from './documents';

/**
 * E4.1 — Clock tower workbench notes (Aufzeichnungen).
 * Chapter 5 context only; not part of the Chapter 4 investigation case file.
 * Discovery state is reusable for E4.2 fifth-socket document access.
 */

export type ClockTowerNoteId =
  | 'aufzeichnung-01-schneekugel'
  | 'aufzeichnung-02-fassungen'
  | 'aufzeichnung-03-letzter-versuch';

export type ClockTowerNoteMeta = {
  id: ClockTowerNoteId;
  documentId: DocumentId;
  title: string;
  source: string;
};

export const CLOCK_TOWER_NOTE_SOURCE = 'Arbeitstisch im Glockenturm';

export const CLOCK_TOWER_NOTE_IDS: readonly ClockTowerNoteId[] = [
  'aufzeichnung-01-schneekugel',
  'aufzeichnung-02-fassungen',
  'aufzeichnung-03-letzter-versuch',
] as const;

export const CLOCK_TOWER_NOTES: Record<ClockTowerNoteId, ClockTowerNoteMeta> = {
  'aufzeichnung-01-schneekugel': {
    id: 'aufzeichnung-01-schneekugel',
    documentId: 'aufzeichnung-01-schneekugel',
    title: 'Aufzeichnung 01 — Die Schneekugel',
    source: CLOCK_TOWER_NOTE_SOURCE,
  },
  'aufzeichnung-02-fassungen': {
    id: 'aufzeichnung-02-fassungen',
    documentId: 'aufzeichnung-02-fassungen',
    title: 'Aufzeichnung 02 — Die Fassungen',
    source: CLOCK_TOWER_NOTE_SOURCE,
  },
  'aufzeichnung-03-letzter-versuch': {
    id: 'aufzeichnung-03-letzter-versuch',
    documentId: 'aufzeichnung-03-letzter-versuch',
    title: 'Aufzeichnung 03 — Letzter Versuch',
    source: CLOCK_TOWER_NOTE_SOURCE,
  },
};

export function isClockTowerNoteId(
  value: unknown,
): value is ClockTowerNoteId {
  return (
    typeof value === 'string' &&
    (CLOCK_TOWER_NOTE_IDS as readonly string[]).includes(value)
  );
}

export function getClockTowerNoteMetaByDocumentId(
  documentId: DocumentId,
): ClockTowerNoteMeta | null {
  for (const noteId of CLOCK_TOWER_NOTE_IDS) {
    const meta = CLOCK_TOWER_NOTES[noteId];
    if (meta.documentId === documentId) {
      return meta;
    }
  }
  return null;
}

export function normalizeDiscoveredClockTowerNotes(
  value: unknown,
): ClockTowerNoteId[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<ClockTowerNoteId>();
  const result: ClockTowerNoteId[] = [];
  for (const entry of value) {
    if (isClockTowerNoteId(entry) && !seen.has(entry)) {
      seen.add(entry);
      result.push(entry);
    }
  }
  return result;
}

export function applyClockTowerNoteDiscovery(
  discovered: readonly ClockTowerNoteId[],
  noteId: ClockTowerNoteId,
): readonly ClockTowerNoteId[] {
  if (discovered.includes(noteId)) {
    return discovered;
  }
  return [...discovered, noteId];
}
