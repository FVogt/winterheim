import {
  CLOCK_TOWER_NOTES,
  type ClockTowerNoteId,
} from '../data/clockTowerNotes';
import { DOCUMENTS } from '../data/documents';
import {
  FIFTH_SOCKET_INSPECTION,
  FIFTH_SOCKET_RUECKLAUF_FEEDBACK,
  type FifthSocketLeverPosition,
} from '../data/fifthSocket';

type FifthSocketOverlayProps = {
  leverPosition: FifthSocketLeverPosition;
  confirmed: boolean;
  feedback: string | null;
  discoveredNoteIds: readonly ClockTowerNoteId[];
  onClose: () => void;
  onSetLever: (position: FifthSocketLeverPosition) => void;
  onSubmit: () => void;
  onOpenNote: (noteId: ClockTowerNoteId) => void;
};

export function FifthSocketOverlay({
  leverPosition,
  confirmed,
  feedback,
  discoveredNoteIds,
  onClose,
  onSetLever,
  onSubmit,
  onOpenNote,
}: FifthSocketOverlayProps) {
  const discoveredNotes = discoveredNoteIds.map((id) => CLOCK_TOWER_NOTES[id]);

  return (
    <div
      className="overlay fifth-socket-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Die fünfte Fassung"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel fifth-socket-overlay__panel">
        <div className="overlay__header">
          <h2 className="overlay__title">Die fünfte Fassung</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Zurück"
          >
            Zurück
          </button>
        </div>

        <div className="fifth-socket-overlay__scroll">
          <p className="fifth-socket-overlay__inspection">
            {FIFTH_SOCKET_INSPECTION}
          </p>

          <div
            className="fifth-socket-overlay__mechanism"
            aria-label="Leere Fassung V mit Freilaufhebel"
          >
            <svg
              className="fifth-socket-overlay__art"
              viewBox="0 0 280 200"
              aria-hidden="true"
            >
              <circle
                cx="90"
                cy="100"
                r="62"
                fill="#1a2a30"
                stroke="#c9a35a"
                strokeWidth="4"
              />
              <circle
                cx="90"
                cy="100"
                r="42"
                fill="#121c20"
                stroke="rgba(201,163,90,0.55)"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
              <text
                x="90"
                y="108"
                textAnchor="middle"
                className="fifth-socket-overlay__roman"
              >
                V
              </text>
              <text
                x="90"
                y="172"
                textAnchor="middle"
                className="fifth-socket-overlay__empty-label"
              >
                leer
              </text>

              {/* Lever base */}
              <rect
                x="175"
                y="55"
                width="78"
                height="90"
                rx="10"
                fill="#243a42"
                stroke="#a8843d"
                strokeWidth="2"
              />
              <line
                x1="214"
                y1="70"
                x2="214"
                y2="130"
                stroke="rgba(201,163,90,0.45)"
                strokeWidth="2"
              />
              <circle cx="214" cy="100" r="7" fill="#c9a35a" />
              <g
                style={{
                  transformOrigin: '214px 100px',
                  transform:
                    leverPosition === 'freilauf'
                      ? 'rotate(28deg)'
                      : 'rotate(-28deg)',
                }}
              >
                <rect
                  x="208"
                  y="58"
                  width="12"
                  height="42"
                  rx="4"
                  fill="#e0c06a"
                  stroke="#8a6a32"
                  strokeWidth="1"
                />
              </g>
            </svg>

            <div
              className="fifth-socket-overlay__lever-controls"
              role="group"
              aria-label="Hebelstellung"
            >
              <button
                type="button"
                className={[
                  'fifth-socket-overlay__lever-btn',
                  leverPosition === 'ruecklauf'
                    ? 'fifth-socket-overlay__lever-btn--selected'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={leverPosition === 'ruecklauf'}
                disabled={confirmed}
                onClick={() => onSetLever('ruecklauf')}
              >
                Rücklauf
              </button>
              <button
                type="button"
                className={[
                  'fifth-socket-overlay__lever-btn',
                  leverPosition === 'freilauf'
                    ? 'fifth-socket-overlay__lever-btn--selected'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={leverPosition === 'freilauf'}
                disabled={confirmed}
                onClick={() => onSetLever('freilauf')}
              >
                Freilauf
              </button>
            </div>

            <p className="fifth-socket-overlay__current" aria-live="polite">
              Aktuelle Stellung:{' '}
              <strong>
                {leverPosition === 'freilauf' ? 'Freilauf' : 'Rücklauf'}
              </strong>
              {confirmed ? ' (fixiert)' : ''}
            </p>
          </div>

          <button
            type="button"
            className="overlay__primary fifth-socket-overlay__submit"
            disabled={confirmed}
            onClick={onSubmit}
          >
            Einstellung überprüfen
          </button>

          {feedback ? (
            <p
              className={[
                'fifth-socket-overlay__feedback',
                feedback === FIFTH_SOCKET_RUECKLAUF_FEEDBACK
                  ? 'fifth-socket-overlay__feedback--error'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}

          <section
            className="fifth-socket-overlay__notes"
            aria-label="Gesammelte Aufzeichnungen"
          >
            <h3 className="fifth-socket-overlay__notes-title">
              Gesammelte Aufzeichnungen
            </h3>
            {discoveredNotes.length === 0 ? (
              <p className="fifth-socket-overlay__notes-empty">
                Am Arbeitstisch im Glockenturm liegen weitere Aufzeichnungen.
              </p>
            ) : (
              <ul className="fifth-socket-overlay__notes-list">
                {discoveredNotes.map((meta) => {
                  const document = DOCUMENTS[meta.documentId];
                  return (
                    <li key={meta.id}>
                      <button
                        type="button"
                        className="fifth-socket-overlay__note"
                        onClick={() => onOpenNote(meta.id)}
                      >
                        <strong>{meta.title}</strong>
                        <span className="fifth-socket-overlay__note-source">
                          Quelle: {meta.source}
                        </span>
                        <span className="fifth-socket-overlay__note-body">
                          {document.body}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
