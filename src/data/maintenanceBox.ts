import type { DiscoveredInvestigationEvidence } from './investigationEvidence';

export type MaintenanceIndicatorId = 'S' | 'L' | 'K' | 'H';

export type MaintenanceIndicatorDefinition = {
  id: MaintenanceIndicatorId;
  code: string;
  label: string;
  state: string;
  /** Fallakte observation evidence id. */
  evidenceId:
    | 'obs-maintenance-s'
    | 'obs-maintenance-l'
    | 'obs-maintenance-k'
    | 'obs-maintenance-h';
  inspectionText: string;
};

export const MAINTENANCE_BOX_CLOSED_INTRO =
  'Am Fuß des Glockenturms sitzt ein äußerer Wartungskasten. Die Metallabdeckung ist fest verschraubt.';

export const MAINTENANCE_BOX_NEED_SCREWDRIVER =
  'Die Abdeckung ist mit mehreren Schrauben gesichert. Mit einem Schraubendreher könntest du sie öffnen.';

export const MAINTENANCE_BOX_OPEN_SUCCESS =
  'Die Schrauben geben nach. Die Abdeckung lässt sich öffnen und gibt den Blick auf den Mechanismus frei.';

export const MAINTENANCE_BOX_OPEN_INTRO =
  'Der äußere Wartungskasten ist geöffnet. Darin liegen ein mechanischer Ereignisstreifen, vier Zustandsanzeigen, eine blockierte Schlüsselaufnahme, ein separater Notmechanismus und ein schmales unteres Fach.';

export const MAINTENANCE_KEY_SOCKET_TEXT =
  'In der Schlüsselaufnahme steckt nichts Brauchbares. Die ausgelöste Sperrklinke blockiert den Mechanismus; eine normale Betätigung ist derzeit nicht möglich.';

export const MAINTENANCE_INDICATORS: MaintenanceIndicatorDefinition[] = [
  {
    id: 'S',
    code: 'S',
    label: 'Sperrklinke',
    state: 'Ausgelöst',
    evidenceId: 'obs-maintenance-s',
    inspectionText:
      'S — Sperrklinke: Ausgelöst. Die Anzeige bewahrt den Zustand desselben letzten Steuerimpulses zum Zeitpunkt der Sicherheitsabschaltung.',
  },
  {
    id: 'L',
    code: 'L',
    label: 'Lastanzeige',
    state: 'Neutral',
    evidenceId: 'obs-maintenance-l',
    inspectionText:
      'L — Lastanzeige: Neutral. Die Anzeige bewahrt den Zustand desselben letzten Steuerimpulses zum Zeitpunkt der Sicherheitsabschaltung.',
  },
  {
    id: 'K',
    code: 'K',
    label: 'Hauptkanal',
    state: 'Markiert',
    evidenceId: 'obs-maintenance-k',
    inspectionText:
      'K — Hauptkanal: Markiert. Die Anzeige bewahrt den Zustand desselben letzten Steuerimpulses zum Zeitpunkt der Sicherheitsabschaltung.',
  },
  {
    id: 'H',
    code: 'H',
    label: 'Handimpuls',
    state: 'Markiert',
    evidenceId: 'obs-maintenance-h',
    inspectionText:
      'H — Handimpuls: Markiert. Die Anzeige bewahrt den Zustand desselben letzten Steuerimpulses zum Zeitpunkt der Sicherheitsabschaltung.',
  },
];

export const MAINTENANCE_INDICATOR_EVIDENCE_IDS = MAINTENANCE_INDICATORS.map(
  (entry) => entry.evidenceId,
);

export function hasDiscoveredAllMaintenanceIndicators(
  evidence: readonly DiscoveredInvestigationEvidence[],
): boolean {
  return MAINTENANCE_INDICATOR_EVIDENCE_IDS.every((id) =>
    evidence.some((entry) => entry.id === id && entry.sources.length > 0),
  );
}

export function getDiscoveredMaintenanceIndicatorIds(
  evidence: readonly DiscoveredInvestigationEvidence[],
): MaintenanceIndicatorId[] {
  return MAINTENANCE_INDICATORS.filter((indicator) =>
    evidence.some(
      (entry) =>
        entry.id === indicator.evidenceId && entry.sources.length > 0,
    ),
  ).map((indicator) => indicator.id);
}

export function getMaintenanceIndicator(
  id: MaintenanceIndicatorId,
): MaintenanceIndicatorDefinition {
  const match = MAINTENANCE_INDICATORS.find((entry) => entry.id === id);
  if (!match) {
    throw new Error(`Unknown maintenance indicator: ${id}`);
  }
  return match;
}
