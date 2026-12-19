type GameHeaderProps = {
  sceneName: string;
  showClock?: boolean;
  /** Authoritative live central clock (E5). Historical texts stay unchanged. */
  clockTime?: string;
};

export function GameHeader({
  sceneName,
  showClock = false,
  clockTime = '23:59',
}: GameHeaderProps) {
  return (
    <header className="game-header">
      <h1 className="game-header__title">{sceneName}</h1>
      {showClock ? (
        <div
          className="game-header__clock"
          aria-label={`Uhrzeit ${clockTime}`}
        >
          <svg
            className="game-header__clock-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <circle
              cx="12"
              cy="12"
              r="8.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M12 7.5 V12.2 L15.2 14.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="game-header__clock-time">{clockTime}</span>
        </div>
      ) : null}
    </header>
  );
}
