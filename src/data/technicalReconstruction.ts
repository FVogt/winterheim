import type { InvestigationDocumentId } from './investigationDocuments';
import type {
  DiscoveredInvestigationEvidence,
  InvestigationEvidenceDiscovery,
} from './investigationEvidence';
import {
  hasDiscoveredAllMaintenanceIndicators,
  MAINTENANCE_INDICATORS,
  type MaintenanceIndicatorId,
} from './maintenanceBox';

export type TechnicalOperatingMode = 'normal' | 'maintenance';
export type TechnicalImpulseSource = 'inner' | 'outer' | 'automatic';
export type TechnicalImpulseType = 'test' | 'start';
export type TechnicalMainGear = 'free' | 'blocked';

export type TechnicalReconstructionFieldId =
  | 'operatingMode'
  | 'impulseSource'
  | 'impulseType'
  | 'mainGear';

export type TechnicalEvidenceSelections = {
  impulseType: MaintenanceIndicatorId[];
  mainGear: MaintenanceIndicatorId[];
  operatingMode: MaintenanceIndicatorId[];
  impulseSource: MaintenanceIndicatorId[];
};

export type TechnicalReconstructionDraft = {
  operatingMode: TechnicalOperatingMode | null;
  impulseSource: TechnicalImpulseSource | null;
  impulseType: TechnicalImpulseType | null;
  mainGear: TechnicalMainGear | null;
  evidence: TechnicalEvidenceSelections;
};

export type TechnicalOption<T extends string> = {
  value: T;
  label: string;
};

export type TechnicalFieldDefinition =
  | {
      id: 'impulseType';
      title: string;
      prompt: string;
      requiredEvidenceCount: 1;
      options: readonly TechnicalOption<TechnicalImpulseType>[];
    }
  | {
      id: 'mainGear';
      title: string;
      prompt: string;
      requiredEvidenceCount: 1;
      options: readonly TechnicalOption<TechnicalMainGear>[];
    }
  | {
      id: 'operatingMode';
      title: string;
      prompt: string;
      requiredEvidenceCount: 2;
      options: readonly TechnicalOption<TechnicalOperatingMode>[];
    }
  | {
      id: 'impulseSource';
      title: string;
      prompt: string;
      requiredEvidenceCount: 2;
      options: readonly TechnicalOption<TechnicalImpulseSource>[];
    };

export const TECHNICAL_RECONSTRUCTION_INCORRECT_FEEDBACK =
  'Deine Rekonstruktion oder deren Begründung enthält noch Widersprüche.';

export const TECHNICAL_RECONSTRUCTION_CORRECT_FEEDBACK =
  'Ein äußerer Startimpuls wurde ausgelöst, während die Uhr im Wartungsbetrieb war. Die Sicherheitsabschaltung erfolgte trotz frei beweglichem Getriebe.';

export const TECHNICAL_RECONSTRUCTION_OBSERVATIONS_FEEDBACK =
  'Untersuche noch weitere Zustandsanzeigen am äußeren Wartungskasten, bevor die Rekonstruktion als Beweismittel gilt.';

export const TECHNICAL_RECONSTRUCTION_DOCUMENT_IDS: InvestigationDocumentId[] = [
  'clock-operating-manual-005',
  'clock-control-schematic-006',
];

export const TECHNICAL_RECONSTRUCTION_CORRECT_ANSWERS = {
  operatingMode: 'maintenance' as const,
  impulseSource: 'outer' as const,
  impulseType: 'start' as const,
  mainGear: 'free' as const,
};

export const TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE: TechnicalEvidenceSelections =
  {
    impulseType: ['S'],
    mainGear: ['L'],
    operatingMode: ['S', 'L'],
    impulseSource: ['H', 'K'],
  };

/** @deprecated Prefer TECHNICAL_RECONSTRUCTION_CORRECT_ANSWERS; kept for answer shape helpers. */
export const TECHNICAL_RECONSTRUCTION_CORRECT: Pick<
  TechnicalReconstructionDraft,
  'operatingMode' | 'impulseSource' | 'impulseType' | 'mainGear'
> = TECHNICAL_RECONSTRUCTION_CORRECT_ANSWERS;

export const TECHNICAL_RECONSTRUCTION_FIELDS: readonly TechnicalFieldDefinition[] =
  [
    {
      id: 'impulseType',
      title: 'Impulsart',
      prompt: 'Welche Anzeige schließt die andere Impulsart aus?',
      requiredEvidenceCount: 1,
      options: [
        { value: 'test', label: 'Prüfimpuls' },
        { value: 'start', label: 'Startimpuls' },
      ],
    },
    {
      id: 'mainGear',
      title: 'Hauptgetriebe',
      prompt:
        'Welche Anzeige belegt bei der von dir gewählten Impulsart den Getriebezustand?',
      requiredEvidenceCount: 1,
      options: [
        { value: 'free', label: 'Frei beweglich' },
        { value: 'blocked', label: 'Blockiert' },
      ],
    },
    {
      id: 'operatingMode',
      title: 'Betriebsart',
      prompt: 'Welche zwei Anzeigen belegen gemeinsam die Betriebsart?',
      requiredEvidenceCount: 2,
      options: [
        { value: 'normal', label: 'Normalbetrieb' },
        { value: 'maintenance', label: 'Wartungsbetrieb' },
      ],
    },
    {
      id: 'impulseSource',
      title: 'Impulsgeber',
      prompt: 'Welche zwei Anzeigen grenzen den Impulsgeber eindeutig ein?',
      requiredEvidenceCount: 2,
      options: [
        { value: 'inner', label: 'Inneres Bedienfeld' },
        { value: 'outer', label: 'Äußerer Wartungskasten' },
        { value: 'automatic', label: 'Automatische Steuerung' },
      ],
    },
  ];

export function createInitialTechnicalEvidenceSelections(): TechnicalEvidenceSelections {
  return {
    impulseType: [],
    mainGear: [],
    operatingMode: [],
    impulseSource: [],
  };
}

export function createInitialTechnicalReconstructionDraft(): TechnicalReconstructionDraft {
  return {
    operatingMode: null,
    impulseSource: null,
    impulseType: null,
    mainGear: null,
    evidence: createInitialTechnicalEvidenceSelections(),
  };
}

function isOperatingMode(value: unknown): value is TechnicalOperatingMode {
  return value === 'normal' || value === 'maintenance';
}

function isImpulseSource(value: unknown): value is TechnicalImpulseSource {
  return value === 'inner' || value === 'outer' || value === 'automatic';
}

function isImpulseType(value: unknown): value is TechnicalImpulseType {
  return value === 'test' || value === 'start';
}

function isMainGear(value: unknown): value is TechnicalMainGear {
  return value === 'free' || value === 'blocked';
}

function isMaintenanceIndicatorId(
  value: unknown,
): value is MaintenanceIndicatorId {
  return value === 'S' || value === 'L' || value === 'K' || value === 'H';
}

function normalizeEvidenceList(
  value: unknown,
  maxCount: number,
): MaintenanceIndicatorId[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const unique: MaintenanceIndicatorId[] = [];
  for (const entry of value) {
    if (!isMaintenanceIndicatorId(entry)) {
      continue;
    }
    if (unique.includes(entry)) {
      continue;
    }
    unique.push(entry);
    if (unique.length >= maxCount) {
      break;
    }
  }
  return unique;
}

export function normalizeTechnicalEvidenceSelections(
  value: unknown,
): TechnicalEvidenceSelections {
  if (!value || typeof value !== 'object') {
    return createInitialTechnicalEvidenceSelections();
  }

  const record = value as Record<string, unknown>;
  return {
    impulseType: normalizeEvidenceList(record.impulseType, 1),
    mainGear: normalizeEvidenceList(record.mainGear, 1),
    operatingMode: normalizeEvidenceList(record.operatingMode, 2),
    impulseSource: normalizeEvidenceList(record.impulseSource, 2),
  };
}

export function normalizeTechnicalReconstructionDraft(
  value: unknown,
): TechnicalReconstructionDraft {
  const initial = createInitialTechnicalReconstructionDraft();
  if (!value || typeof value !== 'object') {
    return initial;
  }

  const record = value as Record<string, unknown>;
  return {
    operatingMode: isOperatingMode(record.operatingMode)
      ? record.operatingMode
      : null,
    impulseSource: isImpulseSource(record.impulseSource)
      ? record.impulseSource
      : null,
    impulseType: isImpulseType(record.impulseType) ? record.impulseType : null,
    mainGear: isMainGear(record.mainGear) ? record.mainGear : null,
    evidence: normalizeTechnicalEvidenceSelections(record.evidence),
  };
}

function sameIndicatorSet(
  selected: readonly MaintenanceIndicatorId[],
  required: readonly MaintenanceIndicatorId[],
): boolean {
  if (selected.length !== required.length) {
    return false;
  }
  const selectedSet = new Set(selected);
  return required.every((id) => selectedSet.has(id));
}

export function areTechnicalReconstructionInputsFilled(
  draft: TechnicalReconstructionDraft,
): boolean {
  return (
    draft.operatingMode !== null &&
    draft.impulseSource !== null &&
    draft.impulseType !== null &&
    draft.mainGear !== null
  );
}

export function areTechnicalReconstructionEvidenceFilled(
  draft: TechnicalReconstructionDraft,
): boolean {
  return TECHNICAL_RECONSTRUCTION_FIELDS.every(
    (field) =>
      draft.evidence[field.id].length === field.requiredEvidenceCount,
  );
}

export function areTechnicalReconstructionAnswersCorrect(
  draft: TechnicalReconstructionDraft,
): boolean {
  return (
    draft.operatingMode ===
      TECHNICAL_RECONSTRUCTION_CORRECT_ANSWERS.operatingMode &&
    draft.impulseSource ===
      TECHNICAL_RECONSTRUCTION_CORRECT_ANSWERS.impulseSource &&
    draft.impulseType === TECHNICAL_RECONSTRUCTION_CORRECT_ANSWERS.impulseType &&
    draft.mainGear === TECHNICAL_RECONSTRUCTION_CORRECT_ANSWERS.mainGear
  );
}

export function areTechnicalReconstructionEvidenceCorrect(
  draft: TechnicalReconstructionDraft,
): boolean {
  return (
    sameIndicatorSet(
      draft.evidence.impulseType,
      TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.impulseType,
    ) &&
    sameIndicatorSet(
      draft.evidence.mainGear,
      TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.mainGear,
    ) &&
    sameIndicatorSet(
      draft.evidence.operatingMode,
      TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.operatingMode,
    ) &&
    sameIndicatorSet(
      draft.evidence.impulseSource,
      TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.impulseSource,
    )
  );
}

/** Full puzzle correctness: conclusions and Begründung selections. */
export function areTechnicalReconstructionInputsCorrect(
  draft: TechnicalReconstructionDraft,
): boolean {
  return (
    areTechnicalReconstructionAnswersCorrect(draft) &&
    areTechnicalReconstructionEvidenceCorrect(draft)
  );
}

export function withCorrectTechnicalEvidence(
  draft: TechnicalReconstructionDraft,
): TechnicalReconstructionDraft {
  return {
    ...draft,
    evidence: {
      impulseType: [...TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.impulseType],
      mainGear: [...TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.mainGear],
      operatingMode: [
        ...TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.operatingMode,
      ],
      impulseSource: [
        ...TECHNICAL_RECONSTRUCTION_CORRECT_EVIDENCE.impulseSource,
      ],
    },
  };
}

/**
 * Save migration for D4.2a:
 * - Completed + U1: keep solved; ensure evidence displays as complete.
 * - Provisional solved without U1: keep answers, clear solved so evidence can be added.
 */
export function migrateTechnicalReconstructionForEvidenceRules(options: {
  draft: TechnicalReconstructionDraft;
  technicalReconstructionSolved: boolean;
  investigationEvidence: readonly DiscoveredInvestigationEvidence[];
}): {
  draft: TechnicalReconstructionDraft;
  technicalReconstructionSolved: boolean;
} {
  const hasU1 = hasTechnicalReconstructionEvidence(
    options.investigationEvidence,
  );

  if (options.technicalReconstructionSolved && hasU1) {
    return {
      draft: areTechnicalReconstructionEvidenceCorrect(options.draft)
        ? options.draft
        : withCorrectTechnicalEvidence(options.draft),
      technicalReconstructionSolved: true,
    };
  }

  if (options.technicalReconstructionSolved && !hasU1) {
    const answersOk = areTechnicalReconstructionAnswersCorrect(options.draft);
    const evidenceOk = areTechnicalReconstructionEvidenceCorrect(options.draft);

    if (answersOk && evidenceOk) {
      return {
        draft: options.draft,
        technicalReconstructionSolved: true,
      };
    }

    return {
      draft: {
        ...options.draft,
        evidence: evidenceOk
          ? options.draft.evidence
          : createInitialTechnicalEvidenceSelections(),
      },
      technicalReconstructionSolved: false,
    };
  }

  return {
    draft: options.draft,
    technicalReconstructionSolved: false,
  };
}

export function toggleTechnicalEvidenceSelection(
  draft: TechnicalReconstructionDraft,
  fieldId: TechnicalReconstructionFieldId,
  indicatorId: MaintenanceIndicatorId,
  maxCount: number,
): TechnicalReconstructionDraft {
  const current = draft.evidence[fieldId];
  const alreadySelected = current.includes(indicatorId);

  let next: MaintenanceIndicatorId[];
  if (alreadySelected) {
    next = current.filter((id) => id !== indicatorId);
  } else if (current.length >= maxCount) {
    return draft;
  } else {
    next = [...current, indicatorId];
  }

  return {
    ...draft,
    evidence: {
      ...draft.evidence,
      [fieldId]: next,
    },
  };
}

export function getDiscoveredTechnicalObservations(
  evidence: readonly DiscoveredInvestigationEvidence[],
): Array<{
  id: MaintenanceIndicatorId;
  code: string;
  label: string;
  state: string;
}> {
  return MAINTENANCE_INDICATORS.filter((indicator) =>
    evidence.some(
      (entry) =>
        entry.id === indicator.evidenceId && entry.sources.length > 0,
    ),
  ).map((indicator) => ({
    id: indicator.id,
    code: indicator.code,
    label: indicator.label,
    state: indicator.state,
  }));
}

export function hasTechnicalReconstructionEvidence(
  evidence: readonly DiscoveredInvestigationEvidence[],
): boolean {
  return evidence.some(
    (entry) => entry.id === 'u1' && entry.sources.length > 0,
  );
}

export function collectTechnicalReconstructionEvidenceDiscoveries(options: {
  technicalReconstructionSolved: boolean;
  technicalReconstructionDraft: TechnicalReconstructionDraft;
  investigationEvidence: readonly DiscoveredInvestigationEvidence[];
}): InvestigationEvidenceDiscovery[] {
  if (!options.technicalReconstructionSolved) {
    return [];
  }

  if (!hasDiscoveredAllMaintenanceIndicators(options.investigationEvidence)) {
    return [];
  }

  // Legacy saves already holding U1 remain eligible; new grants need evidence.
  if (
    !hasTechnicalReconstructionEvidence(options.investigationEvidence) &&
    !areTechnicalReconstructionEvidenceCorrect(
      options.technicalReconstructionDraft,
    )
  ) {
    return [];
  }

  return [{ id: 'u1', source: 'Technische Rekonstruktion' }];
}

export function buildTechnicalReconstructionHints(
  investigationEvidence: readonly DiscoveredInvestigationEvidence[],
): [string, string, string] {
  const hasAllObservations = hasDiscoveredAllMaintenanceIndicators(
    investigationEvidence,
  );

  return [
    'Begründe jede Schlussfolgerung mit den passenden Zustandsanzeigen S, L, K und H. Eine Anzeige darf in mehreren Gruppen vorkommen.',
    hasAllObservations
      ? 'Die ausgelöste Sperrklinke schließt Prüfimpulse aus. Mit der neutralen Lastanzeige folgt daraus der Wartungsbetrieb; H und K grenzen den Impulsgeber ein.'
      : 'Untersuche die Zustandsanzeigen am äußeren Wartungskasten am Glockenturm, bevor du die Begründungen ausfüllen kannst.',
    hasAllObservations
      ? 'Impulsart: Startimpuls (S). Hauptgetriebe: frei beweglich (L). Betriebsart: Wartungsbetrieb (S und L). Impulsgeber: äußerer Wartungskasten (H und K).'
      : 'Sammle zuerst alle vier Zustandsanzeigen am äußeren Wartungskasten, bevor die vollständige Lösung sinnvoll ist.',
  ];
}
