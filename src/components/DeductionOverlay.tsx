import {
  getDeductionCase,
  getDiscoveredDeductionEvidence,
  type DeductionCaseId,
  type DeductionSuspectId,
  type EvidenceLetter,
} from '../data/deduction';
import type { ProgressFlags } from '../game/types';

type DeductionOverlayProps = {
  caseId: DeductionCaseId;
  progressFlags: ProgressFlags;
  suspectId: DeductionSuspectId | null;
  evidenceIds: EvidenceLetter[];
  feedback: string[] | null;
  solved: boolean;
  onClose: () => void;
  onSelectSuspect: (suspectId: DeductionSuspectId) => void;
  onToggleEvidence: (evidenceId: EvidenceLetter) => void;
  onClearEvidence: () => void;
  onSubmit: () => void;
};

export function DeductionOverlay({
  caseId,
  progressFlags,
  suspectId,
  evidenceIds,
  feedback,
  solved,
  onClose,
  onSelectSuspect,
  onToggleEvidence,
  onClearEvidence,
  onSubmit,
}: DeductionOverlayProps) {
  const caseDef = getDeductionCase(caseId);
  const discovered = getDiscoveredDeductionEvidence(caseDef, progressFlags);
  const selected = new Set(evidenceIds);
  const canSubmit =
    !solved &&
    suspectId !== null &&
    evidenceIds.length >= caseDef.minEvidence &&
    evidenceIds.length <= caseDef.maxEvidence;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={caseDef.title}
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel deduction-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">{caseDef.title}</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="deduction-overlay__scroll">
          <p className="deduction-overlay__intro">{caseDef.intro}</p>

          <section
            className="deduction-overlay__section"
            aria-label="Verdächtige"
          >
            <h3 className="deduction-overlay__heading">Verdächtiger</h3>
            <div className="deduction-overlay__choices" role="group">
              {caseDef.suspects.map((suspect) => {
                const isSelected = suspectId === suspect.id;
                return (
                  <button
                    key={suspect.id}
                    type="button"
                    className={[
                      'deduction-overlay__choice',
                      isSelected ? 'deduction-overlay__choice--selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    disabled={solved}
                    aria-pressed={isSelected}
                    onClick={() => onSelectSuspect(suspect.id)}
                  >
                    {suspect.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section
            className="deduction-overlay__section"
            aria-label="Hinweise"
          >
            <div className="deduction-overlay__evidence-header">
              <h3 className="deduction-overlay__heading">
                Hinweise ({evidenceIds.length}/{caseDef.maxEvidence})
              </h3>
              {!solved ? (
                <button
                  type="button"
                  className="deduction-overlay__clear"
                  onClick={onClearEvidence}
                  disabled={evidenceIds.length === 0}
                >
                  Auswahl leeren
                </button>
              ) : null}
            </div>

            {discovered.length === 0 ? (
              <p className="deduction-overlay__empty">
                Du hast noch keine Hinweise für diese Theorie entdeckt.
              </p>
            ) : (
              <div className="deduction-overlay__choices" role="group">
                {discovered.map((entry) => {
                  const isSelected = selected.has(entry.id);
                  const atLimit =
                    !isSelected && evidenceIds.length >= caseDef.maxEvidence;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className={[
                        'deduction-overlay__choice',
                        isSelected
                          ? 'deduction-overlay__choice--selected'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      disabled={solved || atLimit}
                      aria-pressed={isSelected}
                      onClick={() => onToggleEvidence(entry.id)}
                    >
                      <span className="deduction-overlay__letter">
                        {entry.id}
                      </span>
                      {entry.label}
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {feedback && feedback.length > 0 ? (
            <div className="deduction-overlay__feedback" aria-live="polite">
              {feedback.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ) : null}
        </div>

        {!solved ? (
          <button
            type="button"
            className="overlay__primary"
            disabled={!canSubmit}
            onClick={onSubmit}
          >
            Theorie präsentieren
          </button>
        ) : (
          <button type="button" className="overlay__primary" onClick={onClose}>
            Weiter
          </button>
        )}
      </div>
    </div>
  );
}
