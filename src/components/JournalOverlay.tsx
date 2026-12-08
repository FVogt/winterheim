import type { JournalContent } from '../data/journal';

type JournalOverlayProps = {
  content: JournalContent;
  onClose: () => void;
};

export function JournalOverlay({ content, onClose }: JournalOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Notizen"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel journal-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Notizen</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="journal-overlay__parchment">
          <div className="journal-overlay__scroll">
            <p className="journal-overlay__chapter">
              Kapitel {content.chapter}
              <span className="journal-overlay__chapter-title">
                {content.chapterTitle}
              </span>
            </p>

            <section className="journal-overlay__section" aria-label="Ziel">
              <h3 className="journal-overlay__heading">Aktuelles Ziel</h3>
              <p className="journal-overlay__objective">{content.objective}</p>
            </section>

            <section className="journal-overlay__section" aria-label="Hinweise">
              <h3 className="journal-overlay__heading">Gesammelte Hinweise</h3>
              {content.clues.length > 0 ? (
                <ul className="journal-overlay__list">
                  {content.clues.map((clue) => (
                    <li key={clue.id} className="journal-overlay__item">
                      <p className="journal-overlay__item-text">{clue.text}</p>
                      <p className="journal-overlay__item-source">
                        Quelle: {clue.source}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="journal-overlay__empty">
                  Noch keine Hinweise gesammelt.
                </p>
              )}
            </section>

            <section className="journal-overlay__section" aria-label="Fragen">
              <h3 className="journal-overlay__heading">Offene Fragen</h3>
              <ul className="journal-overlay__list">
                {content.questions.map((question) => (
                  <li key={question.id} className="journal-overlay__item">
                    <p className="journal-overlay__item-text">{question.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            {content.developmentNote ? (
              <p className="journal-overlay__dev-note">{content.developmentNote}</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
