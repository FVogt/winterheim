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
  const brass = `release-brass-${label}`;
  return (
    <div className="emergency-release-overlay__wheel" role="img" aria-label={`Rad ${label}, Zeiger auf ${position === 0 ? 12 : position * 2} Uhr`}>
      <span className="emergency-release-overlay__wheel-label">{label}</span>
      <div className="emergency-release-overlay__wheel-frame" aria-hidden="true">
        <span className="emergency-release-overlay__reference" />
        <svg
          className="emergency-release-overlay__wheel-art"
          viewBox="0 0 120 120"
        >
          <defs>
            <linearGradient id={brass} x2=".35" y2="1">
              <stop stopColor="#fff2b5" />
              <stop offset=".3" stopColor="#b47336" />
              <stop offset=".65" stopColor="#f4cb7c" />
              <stop offset="1" stopColor="#835027" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="55" fill={`url(#${brass})`} stroke="#100f09" strokeWidth="2" />
          <circle cx="60" cy="60" r="50" fill="none" stroke="#573717" strokeWidth="5" strokeDasharray="2 3.236" />
          <circle cx="60" cy="60" r="46" fill="#10292b" stroke="#ffe0a2" />
          <circle cx="60" cy="60" r="29" fill="#19383a" stroke="#967344" />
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
          <g className="emergency-release-overlay__needle"
            style={{ transform: `rotate(${rotation}deg)` }}>
            <path d="M60 16 68 39 64 37 63 72 57 72 56 37 52 39Z"
              fill={solved ? '#ade1af' : '#f48557'} stroke="#ffe8b6" strokeWidth="1.5" />
          </g>
          <circle cx="60" cy="60" r="10" fill={`url(#${brass})`} stroke="#442916" strokeWidth="2" />
          <path d="M56 64 64 56" stroke="#583715" strokeWidth="3" strokeLinecap="round" />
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
              Anleitung Nr. 007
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
                      <span aria-hidden="true">↶</span> Links
                    </button>
                    <button
                      type="button"
                      className="emergency-release-overlay__step"
                      disabled={solved}
                      onClick={() => onStepWheel(wheelIndex, 1)}
                      aria-label={`Rad ${label} nach rechts drehen`}
                    >
                      <span aria-hidden="true">↷</span> Rechts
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
