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
    <div className="app-shell">
      <div className="title-screen" role="main" aria-label="Titelbildschirm">
        <div className="title-screen__glow" aria-hidden="true" />
        <svg
          className="title-screen__ornament"
          viewBox="0 0 120 40"
          aria-hidden="true"
        >
          <path
            d="M10 20 H40 M80 20 H110 M60 8 L64 16 L72 16 L66 22 L68 30 L60 25 L52 30 L54 22 L48 16 L56 16 Z"
            fill="none"
            stroke="#c9a35a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M60 8 L64 16 L72 16 L66 22 L68 30 L60 25 L52 30 L54 22 L48 16 L56 16 Z" fill="#c9a35a" />
        </svg>

        <p className="title-screen__eyebrow">Winterheim</p>
        <h1 className="title-screen__title">
          Das Geheimnis der letzten Weihnachtsminute
        </h1>
        <p className="title-screen__subtitle">Ein Weihnachtsabenteuer für dich</p>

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
  );
}
