import type { GameDocument } from '../data/documents';
import { ClockControlSchematic } from './ClockControlSchematic';

type DocumentOverlayProps = {
  document: GameDocument;
  onClose: () => void;
  /** Optional explicit continuation (e.g. revelation message). */
  continueLabel?: string | null;
  onContinue?: (() => void) | null;
  showSchematic?: boolean;
};

export function DocumentOverlay({
  document,
  onClose,
  continueLabel = null,
  onContinue = null,
  showSchematic = false,
}: DocumentOverlayProps) {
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
            {document.clockBasis ? (
              <p className="document-overlay__clock-basis">{document.clockBasis}</p>
            ) : null}
            {showSchematic ? <ClockControlSchematic /> : null}
            <pre className="document-overlay__body">{document.body}</pre>
          </div>
        </div>
        {continueLabel && onContinue ? (
          <button
            type="button"
            className="overlay__primary"
            onClick={onContinue}
          >
            {continueLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}
