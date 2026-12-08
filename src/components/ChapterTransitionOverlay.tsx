type ChapterTransitionOverlayProps = {
  onContinue: () => void;
};

export function ChapterTransitionOverlay({
  onContinue,
}: ChapterTransitionOverlayProps) {
  return (
    <div
      className="overlay chapter-transition-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Kapitelübergang"
    >
      <div className="overlay__backdrop" aria-hidden="true" />
      <div className="overlay__panel chapter-transition-overlay__panel">
        <div className="chapter-transition-overlay__glow" aria-hidden="true" />
        <svg
          className="chapter-transition-overlay__ornament"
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
          <path
            d="M60 8 L64 16 L72 16 L66 22 L68 30 L60 25 L52 30 L54 22 L48 16 L56 16 Z"
            fill="#c9a35a"
          />
        </svg>

        <p className="chapter-transition-overlay__eyebrow">Kapitel II</p>
        <h2 className="chapter-transition-overlay__title">
          Der Fall der verschwundenen Teile
        </h2>
        <p className="chapter-transition-overlay__text">
          Was als kleine Überraschung begann, scheint ein echtes Geheimnis zu
          sein.
        </p>
        <p className="chapter-transition-overlay__text">
          Was ist hier passiert? Und wo steckt er?
        </p>

        <button
          type="button"
          className="title-screen__button title-screen__button--primary chapter-transition-overlay__continue"
          onClick={onContinue}
        >
          Weiter
        </button>
      </div>
    </div>
  );
}
