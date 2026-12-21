import { useId, useLayoutEffect, useRef } from 'react';
import {
  CLOCK_OFFSET_CARDS,
  CLOCK_OFFSET_DOCUMENT_IDS,
  CLOCK_OFFSET_MAX,
  CLOCK_OFFSET_MIN,
  formatClockOffset,
  formatDigitalTime,
  getAnalogHandAngles,
  getClockOffsetForCard,
  getDisplayedMinutes,
  type AdjustableClockId,
  type ClockOffsetState,
} from '../data/clockOffsetPuzzle';
import {
  INVESTIGATION_DOCUMENTS,
  type InvestigationDocumentId,
} from '../data/investigationDocuments';

type ClockOffsetOverlayProps = {
  offsets: ClockOffsetState;
  solved: boolean;
  feedback: string | null;
  discoveredDocumentIds: readonly InvestigationDocumentId[];
  documentsExpanded: boolean;
  scrollTop: number;
  /** When true, render content only for the investigation workspace. */
  embedded?: boolean;
  onClose: () => void;
  onStepOffset: (clockId: AdjustableClockId, direction: -1 | 1) => void;
  onResetOffsets: () => void;
  onSubmit: () => void;
  onOpenDocument: (documentId: InvestigationDocumentId) => void;
  onDocumentsExpandedChange: (expanded: boolean) => void;
  onScrollTopChange: (scrollTop: number) => void;
};

const emblems = {
  workshop: 'M-6 0H6M0 -6V6M-4 -4L4 4M-4 4L4 -4M-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
  postOffice: 'M-6 -4H6V4H-6Z M-6 -4L0 1 6 -4',
  cafe: 'M-5 -2H3Q3 4 -1 4Q-5 4 -5 -2ZM3 -1Q9 -1 3 2M-6 5H5M-2 -4V-6M1 -4V-6',
  gym: 'M-7 0H7M-5 -4V4M-3 -5V5M5 -4V4M3 -5V5',
};

function AnalogClockFace({
  clock,
  totalMinutes,
  label,
}: {
  clock: keyof typeof emblems;
  totalMinutes: number;
  label: string;
}) {
  const { hourDegrees, minuteDegrees } = getAnalogHandAngles(totalMinutes);
  const metal = useId();

  return (
    <svg
      className="clock-offset-overlay__face"
      viewBox="0 0 100 100"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={metal} x2=".45" y2="1">
          <stop stopColor="var(--rim)" /><stop offset=".23" stopColor="#fff4cc" />
          <stop offset=".44" stopColor="var(--rim)" /><stop offset=".62" stopColor="#69462c" />
          <stop offset=".84" stopColor="var(--shine)" /><stop offset="1" stopColor="var(--rim)" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="49" fill={`url(#${metal})`} stroke="#241c15" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="#36251b" strokeWidth=".7" />
      <circle cx="50" cy="50" r="43" fill="var(--ivory)" stroke="#44301e" strokeWidth="1.6" />
      {Array.from({ length: 60 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 6} 50 50)`} stroke="var(--dial-ink)"
          strokeWidth={i % 5 ? .55 : 1.5} d={i % 5 ? 'M50 9v2' : 'M50 9v4'} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * Math.PI / 6;
        return (
          <text key={i} x={50 + 31 * Math.sin(angle)} y={53.5 - 31 * Math.cos(angle)}
            textAnchor="middle" fill="var(--dial-ink)" fontSize="10" fontWeight="bold"
            fontFamily={clock === 'gym' ? 'sans-serif' : 'Georgia, serif'}>
            {i || 12}
          </text>
        );
      })}
      <circle cx="50" cy="50" r="23" fill="none" stroke="var(--rim)" strokeWidth=".6" />
      <path d={emblems[clock]} transform="translate(50 64)" fill="none" stroke="var(--dial-ink)" strokeWidth="1.2" />
      <path d="M50 26L53 42 51 54H49L47 42Z" transform={`rotate(${hourDegrees} 50 50)`} fill="#171c23" />
      <path d="M50 12L51.6 45 51 57H49L48.4 45Z" transform={`rotate(${minuteDegrees} 50 50)`} fill="#941f18" />
      <circle cx="50" cy="50" r="3" fill={`url(#${metal})`} stroke="#402a15" />
      <path d="M12 43Q24 4 67 13Q31 20 21 63Z" fill="#fff" opacity=".23" />
    </svg>
  );
}

export function ClockOffsetOverlay({
  offsets,
  solved,
  feedback,
  discoveredDocumentIds,
  documentsExpanded,
  scrollTop,
  embedded = false,
  onClose,
  onStepOffset,
  onResetOffsets,
  onSubmit,
  onOpenDocument,
  onDocumentsExpandedChange,
  onScrollTopChange,
}: ClockOffsetOverlayProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const initialScrollTopRef = useRef(scrollTop);
  const discoveredSet = new Set(discoveredDocumentIds);
  const availableDocuments = CLOCK_OFFSET_DOCUMENT_IDS.filter((id) =>
    discoveredSet.has(id),
  );

  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (!node) {
      return;
    }
    // Restore once on mount (e.g. after returning from a document view).
    node.scrollTop = initialScrollTopRef.current;
  }, []);

  const scrollBody = (
        <div
          className="clock-offset-overlay__scroll"
          ref={scrollRef}
          onScroll={(event) => {
            onScrollTopChange(event.currentTarget.scrollTop);
          }}
        >
          <p className="clock-offset-overlay__intro">
            Rekonstruiere die historischen Abweichungen der Dorfuhren zur
            Werkstattuhr. Die Anzeigen beziehen sich auf die Referenzzeit 23:59.
          </p>

          <div
            className="clock-offset-overlay__grid"
            role="group"
            aria-label="Dorfuhren"
          >
            {CLOCK_OFFSET_CARDS.map((card) => {
              const offset = getClockOffsetForCard(offsets, card.id);
              const displayedMinutes = getDisplayedMinutes(offset);
              const digital = formatDigitalTime(displayedMinutes);
              const adjustable = card.adjustable && !solved;
              const clockId = card.id as AdjustableClockId;

              return (
                <article
                  key={card.id}
                  data-clock={card.id}
                  className={[
                    'clock-offset-overlay__card',
                    !card.adjustable
                      ? 'clock-offset-overlay__card--reference'
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <header className="clock-offset-overlay__card-header">
                    <h3 className="clock-offset-overlay__card-title">
                      {card.label}
                    </h3>
                    {!card.adjustable ? (
                      <span className="clock-offset-overlay__badge">
                        Referenz
                      </span>
                    ) : null}
                  </header>

                  <AnalogClockFace
                    clock={card.id}
                    totalMinutes={displayedMinutes}
                    label={`${card.label}: ${digital}`}
                  />

                  <p className="clock-offset-overlay__digital">{digital}</p>

                  <div className="clock-offset-overlay__offset-row">
                    <span className="clock-offset-overlay__offset-label">
                      Abweichung
                    </span>
                    {adjustable ? (
                      <div className="clock-offset-overlay__controls">
                        <button
                          type="button"
                          className="clock-offset-overlay__step"
                          aria-label={`${card.label}: Abweichung verringern`}
                          disabled={offset <= CLOCK_OFFSET_MIN}
                          onClick={() => onStepOffset(clockId, -1)}
                        >
                          −
                        </button>
                        <span
                          className="clock-offset-overlay__offset-value"
                          aria-live="polite"
                        >
                          {formatClockOffset(offset)}
                        </span>
                        <button
                          type="button"
                          className="clock-offset-overlay__step"
                          aria-label={`${card.label}: Abweichung erhöhen`}
                          disabled={offset >= CLOCK_OFFSET_MAX}
                          onClick={() => onStepOffset(clockId, 1)}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <span className="clock-offset-overlay__offset-value">
                        {formatClockOffset(offset)}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <details
            className="clock-offset-overlay__documents"
            open={documentsExpanded}
            onToggle={(event) => {
              onDocumentsExpandedChange(event.currentTarget.open);
            }}
          >
            <summary>Gesammelte Aufzeichnungen</summary>
            {availableDocuments.length === 0 ? (
              <p className="clock-offset-overlay__documents-empty">
                Noch keine zeitlichen Aufzeichnungen gelesen.
              </p>
            ) : (
              <ul className="clock-offset-overlay__document-list">
                {availableDocuments.map((documentId) => {
                  const meta = INVESTIGATION_DOCUMENTS[documentId];
                  return (
                    <li key={documentId}>
                      <button
                        type="button"
                        className="clock-offset-overlay__document-button"
                        onClick={() => onOpenDocument(documentId)}
                      >
                        <span className="clock-offset-overlay__document-title">
                          {meta.title}
                        </span>
                        <span className="clock-offset-overlay__document-source">
                          Quelle: {meta.source}
                          {meta.clockBasis
                            ? ` · Zeitbasis: ${meta.clockBasis}`
                            : ''}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </details>

          {feedback ? (
            <p
              className={[
                'clock-offset-overlay__feedback',
                solved ? 'clock-offset-overlay__feedback--success' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}

          {solved ? (
            <p className="clock-offset-overlay__solved-note">
              Die Abweichungen sind festgelegt und bleiben für die weitere
              Ermittlung erhalten.
            </p>
          ) : (
            <div className="clock-offset-overlay__actions">
              <button
                type="button"
                className="overlay__primary"
                onClick={onSubmit}
              >
                Zeitabweichungen überprüfen
              </button>
              <button
                type="button"
                className="clock-offset-overlay__reset"
                onClick={onResetOffsets}
              >
                Abweichungen zurücksetzen
              </button>
            </div>
          )}
        </div>
  );

  if (embedded) {
    return (
      <div
        className={[
          'clock-offset-overlay',
          'clock-offset-overlay--embedded',
          solved ? 'clock-offset-overlay--solved' : '',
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
      aria-label="Uhrabweichungen rekonstruieren"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={[
          'overlay__panel',
          'clock-offset-overlay',
          solved ? 'clock-offset-overlay--solved' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="overlay__header">
          <h2 className="overlay__title">Uhrabweichungen</h2>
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
