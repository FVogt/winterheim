import {
  EMERGENCY_RELEASE_CORRECT_FEEDBACK,
  EMERGENCY_RELEASE_INCORRECT_FEEDBACK,
  EMERGENCY_RELEASE_WHEEL_LABELS,
  type EmergencyReleaseWheels,
} from '../data/emergencyRelease';

type EmergencyReleaseOverlayProps = {
  wheels: EmergencyReleaseWheels;
  solved: boolean;
  canUndo: boolean;
  feedback: string | null;
  onClose: () => void;
  onStepWheel: (wheelIndex: 0 | 1 | 2 | 3, direction: -1 | 1) => void;
  onUndo: () => void;
  onReset: () => void;
  onSubmit: () => void;
  onOpenInstructions: () => void;
};

function WheelFace({
  label,
  position,
  solved,
}: {
  label: string;
  position: number;
  solved: boolean;
}) {
  const rotation = position * 60;
  return (
    <div className="emergency-release-overlay__wheel">
      <span className="emergency-release-overlay__wheel-label">{label}</span>
      <div className="emergency-release-overlay__wheel-frame" aria-hidden="true">
        <span className="emergency-release-overlay__reference" />
        <svg
          className="emergency-release-overlay__wheel-art"
          viewBox="0 0 120 120"
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            className="emergency-release-overlay__rim"
          />
          <circle
            cx="60"
            cy="60"
            r="40"
            className="emergency-release-overlay__face"
          />
          {[0, 1, 2, 3, 4, 5].map((tick) => {
            const angle = tick * 60 - 90;
            const rad = (angle * Math.PI) / 180;
            const x1 = 60 + Math.cos(rad) * 34;
            const y1 = 60 + Math.sin(rad) * 34;
            const x2 = 60 + Math.cos(rad) * 44;
            const y2 = 60 + Math.sin(rad) * 44;
            return (
              <line
                key={tick}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="emergency-release-overlay__tick"
              />
            );
          })}
          <g
            style={{
              transform: `rotate(${rotation}deg)`,
              transformOrigin: '60px 60px',
              transition: solved ? 'none' : 'transform 160ms ease-out',
            }}
          >
            <line
              x1="60"
              y1="60"
              x2="60"
              y2="22"
              className="emergency-release-overlay__marker"
            />
            <circle
              cx="60"
              cy="22"
              r="5"
              className="emergency-release-overlay__marker-head"
            />
          </g>
          <circle
            cx="60"
            cy="60"
            r="5"
            className="emergency-release-overlay__hub"
          />
        </svg>
      </div>
    </div>
  );
}

export function EmergencyReleaseOverlay({
  wheels,
  solved,
  canUndo,
  feedback,
  onClose,
  onStepWheel,
  onUndo,
  onReset,
  onSubmit,
  onOpenInstructions,
}: EmergencyReleaseOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Mechanische Notentriegelung"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel emergency-release-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Notentriegelung</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="emergency-release-overlay__body">
          <div className="emergency-release-overlay__status-row">
            <p
              className={[
                'emergency-release-overlay__status',
                solved
                  ? 'emergency-release-overlay__status--open'
                  : 'emergency-release-overlay__status--locked',
              ].join(' ')}
            >
              {solved ? 'Entriegelt' : 'Verriegelt'}
            </p>
            <button
              type="button"
              className="emergency-release-overlay__link"
              onClick={onOpenInstructions}
            >
              Papas Anleitung lesen
            </button>
          </div>

          <p className="emergency-release-overlay__lede">
            Richte alle vier Stellräder auf die obere Markierung aus. Jede
            Drehung bewegt weitere Räder mit.
          </p>

          <div className="emergency-release-overlay__grid">
            {EMERGENCY_RELEASE_WHEEL_LABELS.map((label, index) => {
              const wheelIndex = index as 0 | 1 | 2 | 3;
              return (
                <div
                  key={label}
                  className="emergency-release-overlay__wheel-block"
                >
                  <WheelFace
                    label={label}
                    position={wheels[wheelIndex]}
                    solved={solved}
                  />
                  <div className="emergency-release-overlay__wheel-controls">
                    <button
                      type="button"
                      className="emergency-release-overlay__step"
                      disabled={solved}
                      onClick={() => onStepWheel(wheelIndex, -1)}
                      aria-label={`Rad ${label} nach links drehen`}
                    >
                      Links
                    </button>
                    <button
                      type="button"
                      className="emergency-release-overlay__step"
                      disabled={solved}
                      onClick={() => onStepWheel(wheelIndex, 1)}
                      aria-label={`Rad ${label} nach rechts drehen`}
                    >
                      Rechts
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="emergency-release-overlay__actions">
            <button
              type="button"
              className="emergency-release-overlay__secondary"
              disabled={solved || !canUndo}
              onClick={onUndo}
            >
              Rückgängig
            </button>
            <button
              type="button"
              className="emergency-release-overlay__secondary"
              disabled={solved}
              onClick={onReset}
            >
              Zurücksetzen
            </button>
            <button
              type="button"
              className="overlay__primary emergency-release-overlay__submit"
              disabled={solved}
              onClick={onSubmit}
            >
              Entriegelung überprüfen
            </button>
          </div>

          {feedback ? (
            <p
              className={[
                'emergency-release-overlay__feedback',
                feedback === EMERGENCY_RELEASE_CORRECT_FEEDBACK
                  ? 'emergency-release-overlay__feedback--success'
                  : '',
                feedback === EMERGENCY_RELEASE_INCORRECT_FEEDBACK
                  ? 'emergency-release-overlay__feedback--error'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
