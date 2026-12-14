import { DOCUMENTS } from '../data/documents';
import {
  INVESTIGATION_DOCUMENTS,
  INVESTIGATION_FOLDERS,
  type InvestigationDocumentId,
  type InvestigationFolderId,
} from '../data/investigationDocuments';

type InvestigationFolderOverlayProps = {
  folderId: InvestigationFolderId;
  discoveredDocumentIds: readonly InvestigationDocumentId[];
  onClose: () => void;
  onOpenDocument: (documentId: InvestigationDocumentId) => void;
};

export function InvestigationFolderOverlay({
  folderId,
  discoveredDocumentIds,
  onClose,
  onOpenDocument,
}: InvestigationFolderOverlayProps) {
  const folder = INVESTIGATION_FOLDERS[folderId];
  const discovered = new Set(discoveredDocumentIds);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={folder.title}
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel letter-tray-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">{folder.title}</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <p className="letter-tray-overlay__intro">{folder.intro}</p>

        <div className="letter-tray-overlay__list">
          {folder.documentIds.map((documentId) => {
            const meta = INVESTIGATION_DOCUMENTS[documentId];
            const document = DOCUMENTS[meta.documentId];
            const preview = discovered.has(documentId)
              ? document.body
              : 'Tippen, um diese Unterlage zu lesen.';

            return (
              <button
                key={documentId}
                type="button"
                className="letter-tray-overlay__item"
                onClick={() => onOpenDocument(documentId)}
              >
                <span className="letter-tray-overlay__item-title">
                  {meta.title}
                </span>
                {meta.clockBasis ? (
                  <span className="letter-tray-overlay__item-meta">
                    {meta.clockBasis}
                  </span>
                ) : null}
                <span className="letter-tray-overlay__item-preview">
                  {preview}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
