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
              viewBox="0 0 280 174"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="fifth-socket-brass" x2="75%" y2="100%">
                  <stop offset="0%" stopColor="#78512c" />
                  <stop offset="26%" stopColor="#e9c88d" />
                  <stop offset="54%" stopColor="#956638" />
                  <stop offset="78%" stopColor="#bd925a" />
                  <stop offset="100%" stopColor="#654529" />
                </linearGradient>
                <radialGradient id="fifth-socket-recess" cx="45%" cy="74%" r="70%">
                  <stop offset="0%" stopColor="#2b3c44" />
                  <stop offset="80%" stopColor="#0d161c" />
                </radialGradient>
              </defs>
              <rect x="2" y="2" width="276" height="170" rx="23" fill="url(#fifth-socket-brass)" />
              <rect x="7" y="7" width="266" height="160" rx="19" fill="#19262c" stroke="#573c28" strokeWidth="2" />
              <g fill="#b08b57" stroke="#30231a" strokeWidth="1.5">
                <circle cx="18" cy="18" r="4" />
                <circle cx="262" cy="18" r="4" />
                <circle cx="18" cy="156" r="4" />
                <circle cx="262" cy="156" r="4" />
              </g>
              <circle cx="83" cy="85" r="61" fill="url(#fifth-socket-brass)" stroke="#0f171c" strokeWidth="2" />
              <circle cx="83" cy="85" r="54" fill="url(#fifth-socket-recess)" stroke="#593d28" strokeWidth="2" />
              <circle cx="83" cy="85" r="45" fill="none" stroke="#d7a364" strokeOpacity=".65" strokeDasharray="2 6" />
              <path d="M56 116q27 19 54 0" fill="none" stroke="#a57c4d" strokeOpacity=".45" />
              <text
                x="83"
                y="94"
                textAnchor="middle"
                className="fifth-socket-overlay__roman"
              >
                V
              </text>
              <text
                x="83"
                y="128"
                textAnchor="middle"
                className="fifth-socket-overlay__empty-label"
              >
                leer
              </text>

              <rect x="155" y="24" width="100" height="122" rx="16" fill="url(#fifth-socket-brass)" stroke="#131d24" strokeWidth="2" />
              <rect x="161" y="30" width="88" height="110" rx="12" fill="url(#fifth-socket-recess)" stroke="#654529" strokeWidth="2" />
              <path d="M181 54 Q205 39 229 54" fill="none" stroke="#987046" strokeWidth="9" strokeLinecap="round" />
              <path d="M181 54 Q205 39 229 54" fill="none" stroke="#10171c" strokeWidth="5" strokeLinecap="round" />
              <circle cx="205" cy="101" r="23" fill="#1f2c32" stroke="#87633f" strokeWidth="2" />
              <g
                className="fifth-socket-overlay__lever"
                style={{
                  transform:
                    leverPosition === 'freilauf'
                      ? 'rotate(27deg)'
                      : 'rotate(-27deg)',
                }}
              >
                <rect x="200" y="47" width="10" height="57" rx="4" fill="url(#fifth-socket-brass)" stroke="#38251a" />
                <circle cx="205" cy="47" r="9" fill="url(#fifth-socket-brass)" stroke="#36251b" strokeWidth="2" />
                <path d="M201 44h8" stroke="#ffe0a6" strokeOpacity=".85" strokeLinecap="round" />
              </g>
              <circle cx="205" cy="101" r="9" fill="url(#fifth-socket-brass)" stroke="#30231a" strokeWidth="2" />
              <path d="M202 101h6" stroke="#58402d" />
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
