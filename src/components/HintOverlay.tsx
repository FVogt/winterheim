import type { HintGroup } from '../data/hints';

type HintOverlayProps = {
  group: HintGroup | null;
  revealedCount: number;
  onRevealNext: () => void;
  onClose: () => void;
};

export function HintOverlay({
  group,
  revealedCount,
  onRevealNext,
  onClose,
}: HintOverlayProps) {
  const allRevealed = group ? revealedCount >= group.hints.length : true;

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Hilfe">
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel hint-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Hilfe</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        {!group ? (
          <p className="hint-overlay__empty">
            Für den aktuellen Schritt brauchst du gerade keinen Hinweis.
          </p>
        ) : (
          <>
            <h3 className="hint-overlay__group-title">{group.title}</h3>
            <ol className="hint-overlay__list">
              {group.hints.slice(0, revealedCount).map((hint, index) => (
                <li key={`hint-${group.id}-${index}`} className="hint-overlay__item">
                  {hint}
                </li>
              ))}
            </ol>

            {revealedCount === 0 ? (
              <p className="hint-overlay__prompt">
                Tippe auf „Hinweis anzeigen“, wenn du feststeckst.
              </p>
            ) : null}

            {!allRevealed ? (
              <button
                type="button"
                className="overlay__primary"
                onClick={onRevealNext}
              >
                Hinweis anzeigen
              </button>
            ) : (
              <p className="hint-overlay__complete">Alle Hinweise für diesen Schritt.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
