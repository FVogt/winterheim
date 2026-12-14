import { DOCUMENTS, type DocumentId } from '../data/documents';

const LETTER_TRAY_DOCUMENT_IDS: DocumentId[] = [
  'cook-note',
  'cafe-pickup-note',
];

type LetterTrayOverlayProps = {
  onClose: () => void;
  onOpenDocument: (documentId: DocumentId) => void;
};

export function LetterTrayOverlay({
  onClose,
  onOpenDocument,
}: LetterTrayOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Briefablage"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel letter-tray-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Briefablage</h2>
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
          Zwei Zettel stechen hervor. Du kannst sie jederzeit erneut lesen.
        </p>

        <div className="letter-tray-overlay__list">
          {LETTER_TRAY_DOCUMENT_IDS.map((documentId) => {
            const document = DOCUMENTS[documentId];
            return (
              <button
                key={documentId}
                type="button"
                className="letter-tray-overlay__item"
                onClick={() => onOpenDocument(documentId)}
              >
                <span className="letter-tray-overlay__item-title">
                  {document.title ?? 'Notiz'}
                </span>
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
