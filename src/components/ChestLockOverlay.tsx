import { CHEST_SYMBOLS, type ChestSymbolId } from '../data/chestLock';
import { ITEMS } from '../data/items';

type ChestLockOverlayProps = {
  solved: boolean;
  crankTaken: boolean;
  wheels: ChestSymbolId[];
  feedback: string | null;
  onClose: () => void;
  onStepWheel: (index: number, direction: -1 | 1) => void;
  onTryOpen: () => void;
  onTakeCrank: () => void;
  onReadRouteNote: () => void;
};

export function ChestLockOverlay({
  solved,
  crankTaken,
  wheels,
  feedback,
  onClose,
  onStepWheel,
  onTryOpen,
  onTakeCrank,
  onReadRouteNote,
}: ChestLockOverlayProps) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Truhenschloss">
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel chest-lock-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">
            {solved ? 'Geöffnete Truhe' : 'Symbolschloss'}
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

        {solved ? (
          <div className="chest-lock-overlay__open">
            <p className="chest-lock-overlay__message">
              {crankTaken
                ? 'In der Truhe liegt ein Zettel.'
                : 'Klick! Die Truhe öffnet sich.'}
            </p>
            {!crankTaken ? (
              <div className="chest-lock-overlay__crank">
                <img
                  className="chest-lock-overlay__crank-icon"
                  src={ITEMS.crank.iconSrc}
                  alt=""
                  draggable={false}
                />
                <button
                  type="button"
                  className="overlay__primary"
                  onClick={onTakeCrank}
                >
                  Kurbel aufnehmen
                </button>
              </div>
            ) : null}
            <button
              type="button"
              className="overlay__primary"
              onClick={onReadRouteNote}
            >
              Wegnotiz lesen
            </button>
          </div>
        ) : (
          <>
            <p className="chest-lock-overlay__hint">
              Stelle die vier Weihnachtssymbole in die richtige Reihenfolge.
            </p>
            <div className="chest-lock-overlay__wheels" role="group" aria-label="Symbolräder">
              {wheels.map((symbolId, index) => {
                const symbol = CHEST_SYMBOLS[symbolId];

                return (
                  <div key={`wheel-${index}`} className="symbol-wheel">
                    <button
                      type="button"
                      className="symbol-wheel__control"
                      aria-label={`Rad ${index + 1}: vorheriges Symbol`}
                      onClick={() => onStepWheel(index, -1)}
                    >
                      ▲
                    </button>
                    <div className="symbol-wheel__face" aria-label={symbol.label}>
                      <img
                        className="symbol-wheel__icon"
                        src={symbol.iconSrc}
                        alt={symbol.label}
                        draggable={false}
                      />
                      <span className="symbol-wheel__label">{symbol.label}</span>
                    </div>
                    <button
                      type="button"
                      className="symbol-wheel__control"
                      aria-label={`Rad ${index + 1}: nächstes Symbol`}
                      onClick={() => onStepWheel(index, 1)}
                    >
                      ▼
                    </button>
                  </div>
                );
              })}
            </div>
            {feedback ? (
              <p className="chest-lock-overlay__feedback" aria-live="polite">
                {feedback}
              </p>
            ) : (
              <p className="chest-lock-overlay__feedback chest-lock-overlay__feedback--placeholder">
                &nbsp;
              </p>
            )}
            <button type="button" className="overlay__primary" onClick={onTryOpen}>
              Schloss öffnen
            </button>
          </>
        )}
      </div>
    </div>
  );
}
