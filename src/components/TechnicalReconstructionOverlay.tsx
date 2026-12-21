import { useLayoutEffect, useRef, useState } from 'react';
import {
  TECHNICAL_RECONSTRUCTION_DOCUMENT_IDS,
  TECHNICAL_RECONSTRUCTION_FIELDS,
  type TechnicalReconstructionDraft,
  type TechnicalReconstructionFieldId,
} from '../data/technicalReconstruction';
import {
  INVESTIGATION_DOCUMENTS,
  type InvestigationDocumentId,
} from '../data/investigationDocuments';
import type { MaintenanceIndicatorId } from '../data/maintenanceBox';

import { InstrumentDial } from './MaintenanceInstruments';
import { TechnicalReconstructionCutscene } from './TechnicalReconstructionCutscene';

type TechnicalObservation = {
  id: MaintenanceIndicatorId;
  code: string;
  label: string;
  state: string;
};

type TechnicalReconstructionOverlayProps = {
  savedSheet?: { current: number };
  draft: TechnicalReconstructionDraft;
  solved: boolean;
  evidenceGranted: boolean;
  feedback: string | null;
  observations: readonly TechnicalObservation[];
  discoveredDocumentIds: readonly InvestigationDocumentId[];
  documentsExpanded: boolean;
  scrollTop: number;
  /** When true, render content only for the investigation workspace. */
  embedded?: boolean;
  onClose: () => void;
  onSelectField: (
    fieldId: TechnicalReconstructionFieldId,
    value: string,
  ) => void;
  onToggleEvidence: (
    fieldId: TechnicalReconstructionFieldId,
    indicatorId: MaintenanceIndicatorId,
  ) => void;
  onResetDraft: () => void;
  onSubmit: () => void;
  onOpenDocument: (documentId: InvestigationDocumentId) => void;
  onDocumentsExpandedChange: (expanded: boolean) => void;
  onScrollTopChange: (scrollTop: number) => void;
};

function observationToneClass(state: string): string {
  if (state === 'Ausgelöst') {
    return 'technical-recon-overlay__observation--triggered';
  }
  if (state === 'Neutral') {
    return 'technical-recon-overlay__observation--neutral';
  }
  return 'technical-recon-overlay__observation--marked';
}

export function TechnicalReconstructionOverlay({
  savedSheet,
  draft,
  solved,
  evidenceGranted,
  feedback,
  observations,
  discoveredDocumentIds,
  documentsExpanded,
  scrollTop,
  embedded = false,
  onClose,
  onSelectField,
  onToggleEvidence,
  onResetDraft,
  onSubmit,
  onOpenDocument,
  onDocumentsExpandedChange,
  onScrollTopChange,
}: TechnicalReconstructionOverlayProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const initialScrollTopRef = useRef(scrollTop);
  const discoveredSet = new Set(discoveredDocumentIds);
  const availableDocuments = TECHNICAL_RECONSTRUCTION_DOCUMENT_IDS.filter((id) =>
    discoveredSet.has(id),
  );

  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (!node) {
      return;
    }
    node.scrollTop = initialScrollTopRef.current;
  }, []);

  const [sheet, setSheet] = useState(savedSheet?.current ?? 0);
  const [protocol, setProtocol] = useState(false);
  const [submittedHere, setSubmittedHere] = useState(false);
  const showCutscene = submittedHere && solved && evidenceGranted;
  const pages = ['Anzeigen', 'Protokoll', 'Unterlagen'] as const;
  const page = documentsExpanded ? 'Unterlagen' : protocol ? 'Protokoll' : 'Anzeigen';

  function showPage(next: typeof pages[number]) {
    setProtocol(next === 'Protokoll');
    onDocumentsExpandedChange(next === 'Unterlagen');
    scrollRef.current?.scrollTo(0, 0);
  }

  const scrollBody = showCutscene ? (
    <TechnicalReconstructionCutscene onContinue={() => setSubmittedHere(false)} />
  ) : (
    <>
      <div className="timeline-tabs" role="group" aria-label="Technische Rekonstruktion">
        {pages.map(name => (
          <button key={name} type="button" aria-pressed={page === name} onClick={() => showPage(name)}>
            {name}
          </button>
        ))}
      </div>
      {page === 'Protokoll' && (
        <div className="workshop-sheets" role="group" aria-label="Protokollblätter">
          {TECHNICAL_RECONSTRUCTION_FIELDS.map((field, index) => {
            const filled = !!draft[field.id] && draft.evidence[field.id].length === field.requiredEvidenceCount;
            return (
              <button key={field.id} type="button" aria-pressed={sheet === index}
                aria-label={`Blatt ${index + 1}, ${field.title}, ${filled ? 'ausgefüllt' : 'offen'}`}
                onClick={() => {
                  setSheet(index);
                  if (savedSheet) savedSheet.current = index;
                  scrollRef.current?.scrollTo(0, 0);
                }}>
                {String(index + 1).padStart(2, '0')} {filled ? '✓' : '○'}
              </button>
            );
          })}
        </div>
      )}
        <div
          className="technical-recon-overlay__scroll"
          ref={scrollRef}
          onScroll={(event) => {
            onScrollTopChange(event.currentTarget.scrollTop);
          }}
        >
          {page === 'Anzeigen' && <>
          <p className="technical-recon-overlay__intro">
            Rekonstruiere den letzten Steuerimpuls und begründe jede
            Schlussfolgerung mit den beobachteten Zustandsanzeigen.
          </p>

          <section aria-label="Beobachtete Zustandsanzeigen">
            <h3 className="technical-recon-overlay__section-title">
              Beobachtete Zustandsanzeigen
            </h3>
            {observations.length === 0 ? (
              <p className="technical-recon-overlay__empty">
                Noch keine Zustandsanzeigen am äußeren Wartungskasten
                untersucht.
              </p>
            ) : (
              <ul className="technical-recon-overlay__observations">
                {observations.map((observation) => (
                  <li
                    key={observation.id}
                    className={[
                      'technical-recon-overlay__observation',
                      observationToneClass(observation.state),
                    ].join(' ')}
                  >
                    <InstrumentDial state={observation.state} />
                    <span className="technical-recon-overlay__observation-code">
                      {observation.code}
                    </span>
                    <span className="technical-recon-overlay__observation-label">
                      {observation.label}
                    </span>
                    <span className="technical-recon-overlay__observation-state">
                      {observation.state}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <button type="button" className="overlay__primary" onClick={() => showPage('Protokoll')}>
            Zum Protokoll
          </button>
          </>}

          {page === 'Unterlagen' && <section className="technical-recon-overlay__documents">
            <h3 className="technical-recon-overlay__section-title">Technische Unterlagen</h3>
            {availableDocuments.length === 0 ? (
              <p className="technical-recon-overlay__empty">
                Noch keine technischen Unterlagen gelesen.
              </p>
            ) : (
              <ul className="technical-recon-overlay__document-list">
                {availableDocuments.map((documentId) => {
                  const meta = INVESTIGATION_DOCUMENTS[documentId];
                  return (
                    <li key={documentId}>
                      <button
                        type="button"
                        className="technical-recon-overlay__document-button"
                        onClick={() => onOpenDocument(documentId)}
                      >
                        <span className="technical-recon-overlay__document-title">
                          {meta.title}
                        </span>
                        <span className="technical-recon-overlay__document-source">
                          Quelle: {meta.source}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>}

          {page === 'Protokoll' && TECHNICAL_RECONSTRUCTION_FIELDS.map((field, index) => {
            if (index !== sheet) return null;
            const selected = draft[field.id];
            const evidenceSelected = draft.evidence[field.id];
            const evidenceCountLabel =
              field.requiredEvidenceCount === 1
                ? '1 Anzeige wählen'
                : `${field.requiredEvidenceCount} Anzeigen wählen`;

            return (
              <section
                key={field.id}
                className="technical-recon-overlay__field"
                aria-label={field.title}
              >
                <h3 className="technical-recon-overlay__section-title">
                  {field.title}
                </h3>
                <div
                  className="technical-recon-overlay__choices"
                  role="radiogroup"
                  aria-label={field.title}
                >
                  {field.options.map((option) => {
                    const isSelected = selected === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={[
                          'technical-recon-overlay__choice',
                          isSelected
                            ? 'technical-recon-overlay__choice--selected'
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        disabled={solved}
                        onClick={() => onSelectField(field.id, option.value)}
                      >
                        {isSelected ? '● ' : '○ '}{option.label}
                      </button>
                    );
                  })}
                </div>

                <div className="technical-recon-overlay__evidence">
                  <div className="technical-recon-overlay__evidence-head">
                    <h4 className="technical-recon-overlay__evidence-title">
                      Begründung
                    </h4>
                    <span className="technical-recon-overlay__evidence-count">
                      {evidenceSelected.length}/{field.requiredEvidenceCount} ·{' '}
                      {evidenceCountLabel}
                    </span>
                  </div>
                  <p className="technical-recon-overlay__evidence-prompt">
                    {field.prompt}
                  </p>
                  {observations.length === 0 ? (
                    <p className="technical-recon-overlay__empty">
                      Noch keine Anzeigen zur Begründung verfügbar.
                    </p>
                  ) : (
                    <div
                      className="technical-recon-overlay__evidence-choices"
                      role="group"
                      aria-label={`Begründung ${field.title}`}
                    >
                      {observations.map((observation) => {
                        const isSelected = evidenceSelected.includes(
                          observation.id,
                        );
                        const atLimit =
                          !isSelected &&
                          evidenceSelected.length >= field.requiredEvidenceCount;
                        return (
                          <button
                            key={`${field.id}-${observation.id}`}
                            type="button"
                            className={[
                              'technical-recon-overlay__evidence-choice',
                              isSelected
                                ? 'technical-recon-overlay__evidence-choice--selected'
                                : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            disabled={solved || atLimit}
                            aria-pressed={isSelected}
                            onClick={() =>
                              onToggleEvidence(field.id, observation.id)
                            }
                          >
                            <span className="technical-recon-overlay__evidence-code">
                              {isSelected && '✓ '}{observation.code}
                            </span>
                            <span className="technical-recon-overlay__evidence-label">
                              {observation.label}
                              <strong>{observation.state}</strong>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            );
          })}

        </div>
        {page === 'Protokoll' && <>
          {feedback ? (
            <p
              className={[
                'technical-recon-overlay__feedback',
                evidenceGranted
                  ? 'technical-recon-overlay__feedback--success'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}

          {solved ? (
            <p className="technical-recon-overlay__solved-note">
              {evidenceGranted
                ? 'Die technische Rekonstruktion ist abgeschlossen und bleibt als Beweismittel erhalten.'
                : 'Die Kombination ist festgelegt. Weitere Beobachtungen können den Beweis noch vervollständigen.'}
            </p>
          ) : (
            <div className="technical-recon-overlay__actions">
              <button
                type="button"
                className="overlay__primary"
                onClick={() => {
                  setSubmittedHere(true);
                  onSubmit();
                }}
              >
                Alle prüfen
              </button>
              <button
                type="button"
                className="technical-recon-overlay__reset"
                onClick={onResetDraft}
              >
                Alles zurücksetzen
              </button>
            </div>
          )}
        </>}
    </>
  );

  if (embedded) {
    return (
      <div
        className={[
          'technical-recon-overlay',
          'technical-recon-overlay--embedded',
          solved ? 'technical-recon-overlay--solved' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {scrollBody}
      </div>
    );
  }

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Technische Rekonstruktion"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={[
          'overlay__panel',
          'technical-recon-overlay',
          solved ? 'technical-recon-overlay--solved' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="overlay__header">
          <h2 className="overlay__title">Technische Rekonstruktion</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>
        {scrollBody}
      </div>
    </div>
  );
}
