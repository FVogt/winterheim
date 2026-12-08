type DoorLockOverlayProps = {
  unlocked: boolean;
  digits: string;
  feedback: string | null;
  onClose: () => void;
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onTryOpen: () => void;
  onLeaveCabin: () => void;
};

export function DoorLockOverlay({
  unlocked,
  digits,
  feedback,
  onClose,
  onDigit,
  onBackspace,
  onTryOpen,
  onLeaveCabin,
}: DoorLockOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Türschloss"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel door-lock-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">
            {unlocked ? 'Geöffnete Tür' : 'Zahlenschloss'}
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

        {unlocked ? (
          <div className="door-lock-overlay__open">
            <p className="door-lock-overlay__message">Klick! Die Tür ist geöffnet.</p>
            <button type="button" className="overlay__primary" onClick={onLeaveCabin}>
              Hütte verlassen
            </button>
          </div>
        ) : (
          <>
            <div className="door-lock-overlay__display" aria-live="polite">
              {(digits.padEnd(3, '•').slice(0, 3)).split('').map((char, index) => (
                <span key={`digit-${index}`} className="door-lock-overlay__slot">
                  {char}
                </span>
              ))}
            </div>

            <div className="door-lock-overlay__pad" role="group" aria-label="Ziffern">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  className="door-lock-overlay__key"
                  onClick={() => onDigit(digit)}
                  disabled={digits.length >= 3}
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                className="door-lock-overlay__key door-lock-overlay__key--wide"
                onClick={onBackspace}
                disabled={digits.length === 0}
              >
                Löschen
              </button>
            </div>

            {feedback ? (
              <p className="door-lock-overlay__feedback" aria-live="polite">
                {feedback}
              </p>
            ) : (
              <p className="door-lock-overlay__feedback door-lock-overlay__feedback--placeholder">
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
