import { useEffect, useRef, useState } from 'react';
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

type ResolvedSubmission = {
  suspectId: DeductionSuspectId | null;
  evidenceIds: EvidenceLetter[];
};

const SUCCESS_FEEDBACK = [
  'Okay, das ergibt tatsächlich Sinn. Natürlich hatte ich den Hund auch schon im Verdacht.',
  'Aber wo er das Paket hingeschleppt hat, weiß ich leider auch nicht. Das müssen wir noch herausfinden.',
] as const;

function SuspectIllustration({
  suspectId,
  className,
}: {
  suspectId: DeductionSuspectId;
  className?: string;
}) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      {suspectId === 'brother' ? (
        <g {...common}>
          <circle cx="24" cy="16" r="7.5" />
          <path d="M10 40c2.2-9.2 8-13.5 14-13.5S35.8 30.8 38 40" />
          <path d="M17.5 15.2c1.2-2.4 3.2-3.6 6.5-3.6s5.3 1.2 6.5 3.6" />
        </g>
      ) : null}
      {suspectId === 'dog' ? (
        <g {...common}>
          <circle cx="16" cy="16" r="4.2" />
          <circle cx="32" cy="16" r="4.2" />
          <circle cx="12" cy="32" r="4.2" />
          <circle cx="36" cy="32" r="4.2" />
          <ellipse cx="24" cy="28" rx="6.5" ry="7.5" />
          <path d="M21.2 30.5h5.6" />
          <path d="M24 26.2v7.2" />
        </g>
      ) : null}
      {suspectId === 'bird' ? (
        <g {...common}>
          <path d="M10 30c6-1.5 10-6.5 12.5-13.5 1.2 4.8 4.8 9.2 10.5 12.2" />
          <path d="M22.5 16.5c3.2-5.5 7.8-8.8 13.5-9.8-1.8 4.2-1.5 8.2.4 12.2" />
          <path d="M12.5 31.5c2.8 2.2 5.6 3.2 9 3" />
          <path d="M34 18.5l4.5-1.8" />
        </g>
      ) : null}
      {suspectId === 'gang' ? (
        <g {...common}>
          <path d="M9 24c0-8.3 6.7-15 15-15s15 6.7 15 15" />
          <path d="M9 24h30" />
          <path d="M9 24c1.8 3.8 5.8 6.5 15 6.5s13.2-2.7 15-6.5" />
          <circle cx="17.5" cy="22.5" r="2.1" fill="currentColor" stroke="none" />
          <circle cx="30.5" cy="22.5" r="2.1" fill="currentColor" stroke="none" />
          <path d="M21 31.5h6" />
        </g>
      ) : null}
    </svg>
  );
}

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

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [resolvedSubmission, setResolvedSubmission] =
    useState<ResolvedSubmission | null>(null);
  const wasSolvedRef = useRef(solved);

  // Keep the actual submitted theory for the result view (session-local).
  // Deduction draft usually survives success; this also covers mid-session solve.
  useEffect(() => {
    if (!solved) {
      return;
    }

    if (
      !resolvedSubmission &&
      (suspectId !== null || evidenceIds.length > 0)
    ) {
      setResolvedSubmission({
        suspectId,
        evidenceIds: [...evidenceIds],
      });
    }
  }, [solved, suspectId, evidenceIds, resolvedSubmission]);

  useEffect(() => {
    if (solved && !wasSolvedRef.current && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    wasSolvedRef.current = solved;
  }, [solved]);

  const resultSuspectId =
    resolvedSubmission?.suspectId ??
    suspectId ??
    (solved ? caseDef.correctSuspectId : null);
  const resultEvidenceIds =
    resolvedSubmission?.evidenceIds ?? (solved ? evidenceIds : []);
  const resultEvidence = resultEvidenceIds
    .map((id) => caseDef.evidence.find((entry) => entry.id === id))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  const resultSuspect =
    caseDef.suspects.find((entry) => entry.id === resultSuspectId) ?? null;
  const successLines =
    feedback && feedback.length > 0 ? feedback : [...SUCCESS_FEEDBACK];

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

        <div className="deduction-overlay__scroll" ref={scrollRef}>
          {solved ? (
            <div className="deduction-overlay__result">
              {resultSuspect ? (
                <div className="deduction-overlay__result-suspect">
                  <div className="deduction-overlay__result-art" aria-hidden="true">
                    <SuspectIllustration
                      suspectId={resultSuspect.id}
                      className="deduction-overlay__result-icon"
                    />
                  </div>
                  <p className="deduction-overlay__result-name">
                    {resultSuspect.label}
                  </p>
                </div>
              ) : null}

              <section
                className="deduction-overlay__result-evidence"
                aria-label="Deine Beweise"
              >
                <h3 className="deduction-overlay__heading">Deine Beweise</h3>
                {resultEvidence.length > 0 ? (
                  <ul className="deduction-overlay__result-list">
                    {resultEvidence.map((entry) => (
                      <li
                        key={entry.id}
                        className="deduction-overlay__result-row"
                      >
                        <span className="deduction-overlay__letter">
                          {entry.id}
                        </span>
                        <span>{entry.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="deduction-overlay__empty">
                    Die ursprünglich vorgelegten Hinweise sind in diesem
                    Spielstand nicht mehr hinterlegt.
                  </p>
                )}
              </section>

              <div
                className="deduction-overlay__feedback deduction-overlay__feedback--success"
                aria-live="polite"
              >
                {successLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          ) : (
            <>
              <p className="deduction-overlay__intro">{caseDef.intro}</p>

              <section
                className="deduction-overlay__section"
                aria-label="Verdächtige"
              >
                <h3 className="deduction-overlay__heading">Verdächtiger</h3>
                <div
                  className="deduction-overlay__suspect-grid"
                  role="group"
                  aria-label="Verdächtige auswählen"
                >
                  {caseDef.suspects.map((suspect) => {
                    const isSelected = suspectId === suspect.id;
                    return (
                      <button
                        key={suspect.id}
                        type="button"
                        className={[
                          'deduction-overlay__suspect-card',
                          isSelected
                            ? 'deduction-overlay__suspect-card--selected'
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-pressed={isSelected}
                        onClick={() => onSelectSuspect(suspect.id)}
                      >
                        <SuspectIllustration
                          suspectId={suspect.id}
                          className="deduction-overlay__suspect-icon"
                        />
                        <span className="deduction-overlay__suspect-label">
                          {suspect.label}
                        </span>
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
                    Hinweise · {evidenceIds.length} ausgewählt
                  </h3>
                  <button
                    type="button"
                    className="deduction-overlay__clear"
                    onClick={onClearEvidence}
                    disabled={evidenceIds.length === 0}
                  >
                    Auswahl leeren
                  </button>
                </div>
                <p className="deduction-overlay__evidence-hint">
                  Wähle drei oder vier entdeckte Hinweise für deine Theorie.
                </p>

                {discovered.length === 0 ? (
                  <p className="deduction-overlay__empty">
                    Du hast noch keine Hinweise für diese Theorie entdeckt.
                  </p>
                ) : (
                  <div
                    className="deduction-overlay__evidence-list"
                    role="group"
                    aria-label="Hinweise auswählen"
                  >
                    {discovered.map((entry) => {
                      const isSelected = selected.has(entry.id);
                      const atLimit =
                        !isSelected &&
                        evidenceIds.length >= caseDef.maxEvidence;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          className={[
                            'deduction-overlay__evidence-row',
                            isSelected
                              ? 'deduction-overlay__evidence-row--selected'
                              : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          disabled={atLimit}
                          aria-pressed={isSelected}
                          onClick={() => onToggleEvidence(entry.id)}
                        >
                          <span className="deduction-overlay__letter">
                            {entry.id}
                          </span>
                          <span className="deduction-overlay__evidence-label">
                            {entry.label}
                          </span>
                          {isSelected ? (
                            <svg
                              className="deduction-overlay__check"
                              viewBox="0 0 20 20"
                              aria-hidden="true"
                              focusable="false"
                            >
                              <path
                                d="M4.5 10.5 8.2 14l7.3-8"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>

              {feedback && feedback.length > 0 ? (
                <div
                  className="deduction-overlay__feedback"
                  aria-live="polite"
                >
                  {feedback.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              ) : null}
            </>
          )}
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
