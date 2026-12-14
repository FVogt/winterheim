import { useLayoutEffect, useRef } from 'react';
import {
  buildTimelinePreview,
  formatTimelineClock,
  formatTimelineOffset,
  TIMELINE_DOCUMENT_IDS,
  TIMELINE_INCOMPLETE_FEEDBACK,
  TIMELINE_OFFSET_REFERENCE,
  TIMELINE_TIME_OPTIONS,
  type TimelineDraft,
  type TimelineEventDefinition,
  type TimelineEventId,
} from '../data/timelineReconstruction';
import {
  INVESTIGATION_DOCUMENTS,
  type InvestigationDocumentId,
} from '../data/investigationDocuments';
import type { InvestigationEvidenceDisplay } from '../data/investigationEvidence';

type TimelineOverlayProps = {
  draft: TimelineDraft;
  solved: boolean;
  feedback: string | null;
  discoveredEvents: readonly TimelineEventDefinition[];
  allSourcesDiscovered: boolean;
  discoveredDocumentIds: readonly InvestigationDocumentId[];
  witnessObservations: readonly InvestigationEvidenceDisplay[];
  documentsExpanded: boolean;
  scrollTop: number;
  /** When true, render content only for the investigation workspace. */
  embedded?: boolean;
  onClose: () => void;
  onSelectTime: (eventId: TimelineEventId, minutes: number | null) => void;
  onResetDraft: () => void;
  onSubmit: () => void;
  onOpenDocument: (documentId: InvestigationDocumentId) => void;
  onDocumentsExpandedChange: (expanded: boolean) => void;
  onScrollTopChange: (scrollTop: number) => void;
};

export function TimelineOverlay({
  draft,
  solved,
  feedback,
  discoveredEvents,
  allSourcesDiscovered,
  discoveredDocumentIds,
  witnessObservations,
  documentsExpanded,
  scrollTop,
  embedded = false,
  onClose,
  onSelectTime,
  onResetDraft,
  onSubmit,
  onOpenDocument,
  onDocumentsExpandedChange,
  onScrollTopChange,
}: TimelineOverlayProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const initialScrollTopRef = useRef(scrollTop);
  const discoveredSet = new Set(discoveredDocumentIds);
  const availableDocuments = TIMELINE_DOCUMENT_IDS.filter((id) =>
    discoveredSet.has(id),
  );
  const preview = buildTimelinePreview(draft, discoveredEvents);
  const missingSources = !allSourcesDiscovered;

  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (!node) {
      return;
    }
    node.scrollTop = initialScrollTopRef.current;
  }, []);

  const scrollBody = (
        <div
          className="timeline-overlay__scroll"
          ref={scrollRef}
          onScroll={(event) => {
            onScrollTopChange(event.currentTarget.scrollTop);
          }}
        >
          <p className="timeline-overlay__intro">
            Ordne den entdeckten Ereignissen die korrigierte Referenzzeit zu. Der
            Lichtblitz bleibt fest bei 23:59.
          </p>

          <section
            className="timeline-overlay__offsets"
            aria-label="Validierte Zeitabweichungen"
          >
            <h3 className="timeline-overlay__section-title">
              Validierte Abweichungen
            </h3>
            <ul className="timeline-overlay__offset-list">
              {TIMELINE_OFFSET_REFERENCE.map((entry) => (
                <li key={entry.label}>
                  <span>{entry.label}</span>
                  <span>{formatTimelineOffset(entry.offset)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Entdeckte Ereignisse">
            <h3 className="timeline-overlay__section-title">
              Entdeckte Ereignisse
            </h3>
            {discoveredEvents.length === 0 ? (
              <p className="timeline-overlay__empty">
                Noch keine zeitlichen Aufzeichnungen entdeckt.
              </p>
            ) : (
              <ul className="timeline-overlay__events">
                {discoveredEvents.map((event) => {
                  const value = draft[event.id];
                  return (
                    <li key={event.id} className="timeline-overlay__event">
                      <div className="timeline-overlay__event-head">
                        <p className="timeline-overlay__event-title">
                          {event.title}
                        </p>
                        <p className="timeline-overlay__event-meta">
                          {event.sourceLabel} · {event.clockBasisLabel}{' '}
                          {formatTimelineClock(event.originalMinutes)}
                        </p>
                      </div>
                      <label className="timeline-overlay__select-label">
                        <span>Korrigierte Zeit</span>
                        <select
                          className="timeline-overlay__select"
                          value={value === null ? '' : String(value)}
                          disabled={solved}
                          onChange={(eventChange) => {
                            const raw = eventChange.target.value;
                            onSelectTime(
                              event.id,
                              raw === '' ? null : Number(raw),
                            );
                          }}
                        >
                          <option value="">— wählen —</option>
                          {TIMELINE_TIME_OPTIONS.map((minutes) => (
                            <option key={minutes} value={minutes}>
                              {formatTimelineClock(minutes)}
                            </option>
                          ))}
                        </select>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
            {missingSources ? (
              <p className="timeline-overlay__missing">
                {TIMELINE_INCOMPLETE_FEEDBACK}
              </p>
            ) : null}
          </section>

          <section aria-label="Chronologische Vorschau">
            <h3 className="timeline-overlay__section-title">
              Chronologische Vorschau
            </h3>
            {preview.length === 1 && preview[0]?.kind === 'flash' ? (
              <p className="timeline-overlay__empty">
                Noch keine korrigierten Zeiten eingetragen. Der Lichtblitz bleibt
                bei 23:59.
              </p>
            ) : (
              <ol className="timeline-overlay__preview">
                {preview.map((entry) => (
                  <li
                    key={
                      entry.kind === 'flash'
                        ? 'flash'
                        : `${entry.id}-${entry.minutes}`
                    }
                    className={
                      entry.kind === 'flash'
                        ? 'timeline-overlay__preview-item timeline-overlay__preview-item--flash'
                        : 'timeline-overlay__preview-item'
                    }
                  >
                    <span className="timeline-overlay__preview-time">
                      {formatTimelineClock(entry.minutes)}
                    </span>
                    <span>{entry.title}</span>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <details
            className="timeline-overlay__documents"
            open={documentsExpanded}
            onToggle={(event) => {
              onDocumentsExpandedChange(event.currentTarget.open);
            }}
          >
            <summary>Gesammelte Aufzeichnungen</summary>
            {availableDocuments.length === 0 &&
            witnessObservations.length === 0 ? (
              <p className="timeline-overlay__empty">
                Noch keine zeitlichen Aufzeichnungen gelesen.
              </p>
            ) : (
              <ul className="timeline-overlay__document-list">
                {availableDocuments.map((documentId) => {
                  const meta = INVESTIGATION_DOCUMENTS[documentId];
                  return (
                    <li key={documentId}>
                      <button
                        type="button"
                        className="timeline-overlay__document-button"
                        onClick={() => onOpenDocument(documentId)}
                      >
                        <span className="timeline-overlay__document-title">
                          {meta.title}
                        </span>
                        <span className="timeline-overlay__document-source">
                          Quelle: {meta.source}
                          {meta.clockBasis
                            ? ` · Zeitbasis: ${meta.clockBasis}`
                            : ''}
                        </span>
                      </button>
                    </li>
                  );
                })}
                {witnessObservations.map((observation) => (
                  <li
                    key={observation.id}
                    className="timeline-overlay__observation"
                  >
                    <p className="timeline-overlay__document-title">
                      {observation.title}
                    </p>
                    <p className="timeline-overlay__observation-text">
                      {observation.text}
                    </p>
                    <p className="timeline-overlay__document-source">
                      Quelle: {observation.sources.join(', ')}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </details>

          {feedback ? (
            <p
              className={[
                'timeline-overlay__feedback',
                solved ? 'timeline-overlay__feedback--success' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}

          {solved ? (
            <p className="timeline-overlay__solved-note">
              Die Zeitleiste ist festgelegt und bleibt für die weitere Ermittlung
              erhalten.
            </p>
          ) : (
            <div className="timeline-overlay__actions">
              <button
                type="button"
                className="overlay__primary"
                onClick={onSubmit}
              >
                Zeitleiste überprüfen
              </button>
              <button
                type="button"
                className="timeline-overlay__reset"
                onClick={onResetDraft}
              >
                Eingaben zurücksetzen
              </button>
            </div>
          )}
        </div>
  );

  if (embedded) {
    return (
      <div
        className={[
          'timeline-overlay',
          'timeline-overlay--embedded',
          solved ? 'timeline-overlay--solved' : '',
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
      aria-label="Zeitleiste rekonstruieren"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={[
          'overlay__panel',
          'timeline-overlay',
          solved ? 'timeline-overlay--solved' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="overlay__header">
          <h2 className="overlay__title">Zeitleiste</h2>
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
