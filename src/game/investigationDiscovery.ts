import {
  INVESTIGATION_DOCUMENTS,
  type InvestigationDocumentId,
  type RawTimeRecordId,
} from '../data/investigationDocuments';
import {
  mergeInvestigationEvidence,
  type InvestigationEvidenceDiscovery,
} from '../data/investigationEvidence';
import { collectTimelineDerivedEvidenceDiscoveries } from '../data/timelineReconstruction';
import { collectTechnicalReconstructionEvidenceDiscoveries } from '../data/technicalReconstruction';
import type { GameProgress } from './types';

const RAW_RECORD_EVIDENCE: Record<
  RawTimeRecordId,
  InvestigationEvidenceDiscovery
> = {
  A: { id: 'raw-record-a', source: 'Wartungsbuch' },
  B: { id: 'raw-record-b', source: 'Tagesprotokoll' },
  C: { id: 'raw-record-c', source: 'Aufzeichnungen des Abends' },
  D: { id: 'raw-record-d', source: 'Notizen & Ausleihen' },
  E: { id: 'raw-record-e', source: 'Abholbestätigung Nr. 018' },
  G: { id: 'raw-record-g', source: 'Mechanischer Ereignisstreifen' },
};

/**
 * D7.1a — Recover Nr. 007 if Papa's emergency-release dialogue already
 * completed (crank granted / topic discussed) but the instructions were never
 * persisted into discoveredInvestigationDocuments.
 */
export function recoverEmergencyReleaseInstructions(
  progress: GameProgress,
): GameProgress {
  const documentId = 'emergency-release-instructions-007' as const;
  const shouldHaveInstructions =
    progress.flags.emergencyReleaseCrankTaken ||
    progress.discussedDialogueTopics.includes('papa-emergency-release');

  if (!shouldHaveInstructions) {
    return progress;
  }

  if (progress.discoveredInvestigationDocuments.includes(documentId)) {
    return progress;
  }

  return applyInvestigationDocumentDiscovery(progress, documentId);
}

export function applyInvestigationDocumentDiscovery(
  progress: GameProgress,
  documentId: InvestigationDocumentId,
): GameProgress {
  const meta = INVESTIGATION_DOCUMENTS[documentId];
  const alreadyDiscovered =
    progress.discoveredInvestigationDocuments.includes(documentId);

  const nextDocuments = alreadyDiscovered
    ? progress.discoveredInvestigationDocuments
    : [...progress.discoveredInvestigationDocuments, documentId];

  const discoveries: InvestigationEvidenceDiscovery[] = [...meta.evidence];
  let nextRawRecords = progress.discoveredRawTimeRecords;

  if (meta.rawTimeRecord) {
    if (!nextRawRecords.includes(meta.rawTimeRecord)) {
      nextRawRecords = [...nextRawRecords, meta.rawTimeRecord];
    }
    discoveries.push(RAW_RECORD_EVIDENCE[meta.rawTimeRecord]);
  }

  const nextEvidence = mergeInvestigationEvidence(
    progress.investigationEvidence,
    discoveries,
  );

  if (
    alreadyDiscovered &&
    nextEvidence === progress.investigationEvidence &&
    nextRawRecords === progress.discoveredRawTimeRecords
  ) {
    return applyChapter4DerivedEvidence(progress);
  }

  return applyChapter4DerivedEvidence({
    ...progress,
    discoveredInvestigationDocuments: nextDocuments,
    discoveredRawTimeRecords: nextRawRecords,
    investigationEvidence: nextEvidence,
  });
}

export function applyDiplomaInscriptionDiscovery(
  progress: GameProgress,
): GameProgress {
  const nextEvidence = mergeInvestigationEvidence(
    progress.investigationEvidence,
    [{ id: 'a2', source: 'Detektiv-Diplom' }],
  );

  if (nextEvidence === progress.investigationEvidence) {
    return progress;
  }

  return {
    ...progress,
    investigationEvidence: nextEvidence,
  };
}

export function applyTimelineDerivedEvidence(
  progress: GameProgress,
): GameProgress {
  return applyChapter4DerivedEvidence(progress);
}

export function applyChapter4DerivedEvidence(
  progress: GameProgress,
): GameProgress {
  const discoveries = [
    ...collectTimelineDerivedEvidenceDiscoveries({
      timelineSolved: progress.flags.timelinePuzzleSolved,
      discoveredDocuments: progress.discoveredInvestigationDocuments,
      investigationEvidence: progress.investigationEvidence,
    }),
    ...collectTechnicalReconstructionEvidenceDiscoveries({
      technicalReconstructionSolved:
        progress.flags.technicalReconstructionSolved,
      technicalReconstructionDraft: progress.technicalReconstructionDraft,
      investigationEvidence: progress.investigationEvidence,
    }),
  ];

  if (discoveries.length === 0) {
    return progress;
  }

  const nextEvidence = mergeInvestigationEvidence(
    progress.investigationEvidence,
    discoveries,
  );

  if (nextEvidence === progress.investigationEvidence) {
    return progress;
  }

  return {
    ...progress,
    investigationEvidence: nextEvidence,
  };
}
