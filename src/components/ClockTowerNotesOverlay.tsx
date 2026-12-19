import {
  CLOCK_TOWER_NOTE_IDS,
  CLOCK_TOWER_NOTES,
  type ClockTowerNoteId,
} from '../data/clockTowerNotes';
import { DOCUMENTS } from '../data/documents';

type ClockTowerNotesOverlayProps = {
  discoveredNoteIds: readonly ClockTowerNoteId[];
  onClose: () => void;
  onOpenNote: (noteId: ClockTowerNoteId) => void;
};

export function ClockTowerNotesOverlay({
  discoveredNoteIds,
  onClose,
  onOpenNote,
}: ClockTowerNotesOverlayProps) {
  const discovered = new Set(discoveredNoteIds);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Aufzeichnungen"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel letter-tray-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Aufzeichnungen</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <p className="letter-tray-overlay__intro">
          Drei handschriftliche Aufzeichnungen liegen auf dem Arbeitstisch. Du
          kannst sie einzeln lesen.
        </p>

        <div className="letter-tray-overlay__list">
          {CLOCK_TOWER_NOTE_IDS.map((noteId) => {
            const meta = CLOCK_TOWER_NOTES[noteId];
            const document = DOCUMENTS[meta.documentId];
            const alreadyRead = discovered.has(noteId);
            return (
              <button
                key={noteId}
                type="button"
                className="letter-tray-overlay__item"
                onClick={() => onOpenNote(noteId)}
              >
                <span className="letter-tray-overlay__item-title">
                  {meta.title}
                </span>
                {alreadyRead ? (
                  <span className="letter-tray-overlay__item-meta">
                    Bereits gelesen
                  </span>
                ) : null}
                <span className="letter-tray-overlay__item-preview">
                  {document.body}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
