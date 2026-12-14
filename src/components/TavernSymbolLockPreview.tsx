import {
  TAVERN_SYMBOL_LABELS,
  TAVERN_SYMBOL_LOCK_PREVIEW_SYMBOLS,
  type TavernSymbolLockWheels,
} from '../data/tavernSymbolLock';
import type { TavernDeliverySymbolId } from '../data/tavernDeliverySymbols';
import { DeliverySymbolIcon } from './DeliverySymbolIcon';

type TavernSymbolLockPreviewProps = {
  symbols?: TavernSymbolLockWheels | readonly TavernDeliverySymbolId[];
  className?: string;
  interactive?: boolean;
  solved?: boolean;
  onStepWheel?: (index: number, direction: -1 | 1) => void;
  onConfirm?: () => void;
};

/**
 * Brass symbol lock nested in the bookshelf side panel.
 * C5.2: interactive wheels + confirmation when unlocked for play.
 */
export function TavernSymbolLockPreview({
  symbols = TAVERN_SYMBOL_LOCK_PREVIEW_SYMBOLS,
  className,
  interactive = false,
  solved = false,
  onStepWheel,
  onConfirm,
}: TavernSymbolLockPreviewProps) {
  const canInteract = interactive && !solved;

  return (
    <div
      className={[
        'tavern-symbol-lock-preview',
        solved ? 'tavern-symbol-lock-preview--solved' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label={
        solved
          ? 'Entriegeltes Symbolschloss'
          : 'Symbolschloss mit fünf Rädern'
      }
    >
      <div className="tavern-symbol-lock-preview__frame">
        <div className="tavern-symbol-lock-preview__wheels">
          {symbols.map((symbolId, index) => {
            const label = TAVERN_SYMBOL_LABELS[symbolId];
            const wheelNumber = index + 1;

            return (
              <div
                key={`wheel-${index}`}
                className="tavern-symbol-lock-preview__wheel"
              >
                {canInteract ? (
                  <button
                    type="button"
                    className="tavern-symbol-lock-preview__arrow"
                    aria-label={`Rad ${wheelNumber}: nächstes Symbol`}
                    onClick={() => onStepWheel?.(index, 1)}
                  >
                    ▲
                  </button>
                ) : null}

                {canInteract ? (
                  <button
                    type="button"
                    className="tavern-symbol-lock-preview__wheel-face tavern-symbol-lock-preview__wheel-face--button"
                    aria-label={`Rad ${wheelNumber}: ${label}. Tippen für nächstes Symbol`}
                    onClick={() => onStepWheel?.(index, 1)}
                  >
                    <DeliverySymbolIcon
                      symbolId={symbolId}
                      className="tavern-symbol-lock-preview__symbol"
                    />
                  </button>
                ) : (
                  <span
                    className="tavern-symbol-lock-preview__wheel-face"
                    aria-label={`Rad ${wheelNumber}: ${label}`}
                  >
                    <DeliverySymbolIcon
                      symbolId={symbolId}
                      className="tavern-symbol-lock-preview__symbol"
                    />
                  </span>
                )}

                {canInteract ? (
                  <button
                    type="button"
                    className="tavern-symbol-lock-preview__arrow"
                    aria-label={`Rad ${wheelNumber}: vorheriges Symbol`}
                    onClick={() => onStepWheel?.(index, -1)}
                  >
                    ▼
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        {canInteract ? (
          <button
            type="button"
            className="tavern-symbol-lock-preview__confirm-button"
            onClick={onConfirm}
            aria-label="Bestätigen"
          >
            <span className="tavern-symbol-lock-preview__confirm-knob" aria-hidden="true" />
            <span className="tavern-symbol-lock-preview__confirm-label">
              Bestätigen
            </span>
          </button>
        ) : (
          <div
            className="tavern-symbol-lock-preview__confirm"
            aria-hidden="true"
          >
            <span className="tavern-symbol-lock-preview__confirm-knob" />
            {solved ? (
              <span className="tavern-symbol-lock-preview__confirm-label">
                Entriegelt
              </span>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
