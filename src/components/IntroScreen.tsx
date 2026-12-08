const INTRO_TEXT = `Als du die Augen öffnest, hörst du das leise Knistern eines Kamins.

Draußen fällt Schnee. Du befindest dich in einer kleinen, weihnachtlich geschmückten Holzhütte.

Du kannst dich nicht erinnern, wie du hierhergekommen bist.

Auf einem Tisch neben dir liegt ein Brief. Irgendetwas daran kommt dir vertraut vor.`;

type IntroScreenProps = {
  onLookAround: () => void;
};

export function IntroScreen({ onLookAround }: IntroScreenProps) {
  return (
    <div className="app-shell">
      <div className="intro-screen" role="main" aria-label="Einführung">
        <div className="intro-screen__panel">
          <h1 className="intro-screen__title">Ankunft</h1>
          <pre className="intro-screen__text">{INTRO_TEXT}</pre>
          <button
            type="button"
            className="title-screen__button title-screen__button--primary"
            onClick={onLookAround}
          >
            Umsehen
          </button>
        </div>
      </div>
    </div>
  );
}
