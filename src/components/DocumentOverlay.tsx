import type { GameDocument } from '../data/documents';
import { getInvestigationDocumentMetaByDocumentId } from '../data/investigationDocuments';
import { InvestigationDocumentView } from './InvestigationDocumentView';
import { IntroReadingText } from './IntroReadingText';

type DocumentOverlayProps = {
  document: GameDocument;
  onClose: () => void;
  /** Optional explicit continuation (e.g. revelation message). */
  continueLabel?: string | null;
  onContinue?: (() => void) | null;
};

export function DocumentOverlay({
  document,
  onClose,
  continueLabel = null,
  onContinue = null,
}: DocumentOverlayProps) {
  const record = getInvestigationDocumentMetaByDocumentId(document.id);
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Dokument">
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={record ? 'overlay__panel record-panel' : 'overlay__panel document-overlay'}
      >
        <div className="overlay__header">
          <h2 className="overlay__title">
            {record ? 'Dokument' : document.title ?? 'Brief'}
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
        {record ? (
          <div className="record-panel__scroll">
            <InvestigationDocumentView documentId={record.id} />
          </div>
        ) : document.id === 'letter' ? (
          <div className="document-overlay__parchment document-overlay__parchment--cabin-letter">
            <IntroReadingText className="document-overlay__body" text={document.body} pageCue />
          </div>
        ) : (
          <div className="document-overlay__parchment">
            <div className="document-overlay__scroll">
              {document.title ? (
                <h3 className="document-overlay__heading">{document.title}</h3>
              ) : null}
              {document.clockBasis ? (
                <p className="document-overlay__clock-basis">{document.clockBasis}</p>
              ) : null}
              <pre className="document-overlay__body">{document.body}</pre>
            </div>
          </div>
        )}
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
