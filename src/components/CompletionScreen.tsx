import { getChestCodeDisplay } from '../data/chestCode';
import { SNOW_GLOBE_IMAGE_SRC } from '../data/items';

type CompletionScreenProps = {
  onExplore: () => void;
  onReturnToTitle: () => void;
};

export function CompletionScreen({ onExplore, onReturnToTitle }: CompletionScreenProps) {
  const chestCode = getChestCodeDisplay();

  return (
    <div className="app-shell">
      <div
        className="completion-screen"
        role="main"
        aria-label="Spielabschluss"
      >
        <div className="completion-screen__scroll">
          <p className="completion-screen__eyebrow">Für dich, mein Schatz</p>
          <h1 className="completion-screen__title">Unser nächstes Abenteuer</h1>

          <img
            className="completion-screen__globe"
            src={SNOW_GLOBE_IMAGE_SRC}
            width={768}
            height={768}
            alt=""
            draggable={false}
          />

          <div className="completion-screen__message">
            <p>
              So schön all die Erinnerungen sind, die wir bereits gesammelt
              haben, am meisten freue ich mich auf die, die noch vor uns liegen.
            </p>
            <p>
              Auf all die gemeinsamen Abenteuer. Auf die besonderen Momente.
              Aber auch auf die ganz normalen Tage mit dir.
            </p>
            <p>
              Und vielleicht beginnt unsere nächste schöne Erinnerung genau
              jetzt.
            </p>
            <p>Ich liebe dich.</p>
            <p>Frohe Weihnachten, mein Schatz.</p>
          </div>

          <section
            className="completion-screen__code-block"
            aria-label="Truhencode"
          >
            <h2 className="completion-screen__code-heading">Dein Truhencode</h2>
            <p className="completion-screen__code-value">{chestCode}</p>
          </section>

          <p className="completion-screen__closing">
            Zeit, die nächste Erinnerung zu entdecken.
          </p>

          <p className="completion-screen__ende" aria-hidden="true">
            Ende
          </p>
        </div>

        <div className="completion-screen__footer">
          <button
            type="button"
            className="completion-screen__menu-button completion-screen__explore-button"
            onClick={onExplore}
          >
            Umschauen
          </button>
          <button
            type="button"
            className="completion-screen__menu-button"
            onClick={onReturnToTitle}
          >
            Zum Hauptmenü
          </button>
        </div>
      </div>
    </div>
  );
}
