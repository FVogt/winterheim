import type { GameDocument } from '../data/documents';

type DocumentOverlayProps = {
  document: GameDocument;
  onClose: () => void;
};

export function DocumentOverlay({ document, onClose }: DocumentOverlayProps) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Dokument">
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel document-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">
            {document.title ?? 'Brief'}
          </h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>
        <div className="document-overlay__parchment">
          <div className="document-overlay__scroll">
            {document.title ? (
              <h3 className="document-overlay__heading">{document.title}</h3>
            ) : null}
            <pre className="document-overlay__body">{document.body}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
