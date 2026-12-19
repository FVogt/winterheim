import { publicUrl } from '../assets/publicUrl';
import { TITLE_SNOWFLAKES } from './snowfallConfig';

type TitleScreenProps = {
  hasStartedGame: boolean;
  onBegin: () => void;
  onContinue: () => void;
  onNewGame: () => void;
};

export function TitleScreen({
  hasStartedGame,
  onBegin,
  onContinue,
  onNewGame,
}: TitleScreenProps) {
  return (
    <div className="app-shell app-shell--cinematic">
      <div className="title-screen" role="main" aria-label="Titelbildschirm">
        <div className="title-screen__backdrop" aria-hidden="true">
          <img
            className="title-screen__art"
            src={publicUrl('scenes/title-winterheim.png')}
            alt=""
            draggable={false}
          />
          <div className="title-screen__scrim title-screen__scrim--top" />
          <div className="title-screen__scrim title-screen__scrim--bottom" />
        </div>

        <div className="title-screen__snow" aria-hidden="true">
          {TITLE_SNOWFLAKES.map((flake, index) => (
            <span
              key={`snow-${index}`}
              className={`title-screen__flake title-screen__flake--${flake.depth}`}
              style={{
                left: `${flake.left}%`,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                animationDelay: `${flake.delay}s`,
                animationDuration: `${flake.duration}s`,
                ['--title-snow-drift' as string]: `${flake.drift}px`,
              }}
            />
          ))}
        </div>

        <div className="title-screen__content">
          <header className="title-screen__upper">
            <p className="title-screen__eyebrow">Winterheim</p>
            <h1 className="title-screen__title">
              <span className="title-screen__title-line">Das Geheimnis der</span>
              <span className="title-screen__title-line">letzten</span>
              <span className="title-screen__title-line">Weihnachtsminute</span>
            </h1>
            <svg
              className="title-screen__ornament"
              viewBox="0 0 120 40"
              aria-hidden="true"
            >
              <path
                d="M10 20 H40 M80 20 H110 M60 8 L64 16 L72 16 L66 22 L68 30 L60 25 L52 30 L54 22 L48 16 L56 16 Z"
                fill="none"
                stroke="#C7A66A"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M60 8 L64 16 L72 16 L66 22 L68 30 L60 25 L52 30 L54 22 L48 16 L56 16 Z"
                fill="#C7A66A"
              />
            </svg>
            <p className="title-screen__subtitle">
              Ein Weihnachtsabenteuer für dich
            </p>
          </header>

          <div className="title-screen__middle" aria-hidden="true" />

          <div className="title-screen__lower">
            <div className="title-screen__actions">
              {hasStartedGame ? (
                <>
                  <button
                    type="button"
                    className="title-screen__button title-screen__button--primary"
                    onClick={onContinue}
                  >
                    Abenteuer fortsetzen
                  </button>
                  <button
                    type="button"
                    className="title-screen__button title-screen__button--secondary"
                    onClick={onNewGame}
                  >
                    Neues Spiel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="title-screen__button title-screen__button--primary"
                  onClick={onBegin}
                >
                  Abenteuer beginnen
                </button>
              )}
            </div>
            <p className="title-screen__footer">Weihnachten 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}
