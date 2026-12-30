import type { JournalContent } from '../data/journal';

type JournalOverlayProps = {
  content: JournalContent;
  onClose: () => void;
  onOpenInvestigation?: () => void;
};

export function JournalOverlay({
  content,
  onClose,
  onOpenInvestigation,
}: JournalOverlayProps) {
  const hasCase =
    content.investigationCase !== null && onOpenInvestigation != null;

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

            {content.objective ? (
              <section className="journal-overlay__section journal-overlay__section--objective" aria-label="Ziel">
                <h3 className="journal-overlay__heading">Aktuelles Ziel</h3>
                <p className="journal-overlay__objective">{content.objective}</p>
              </section>
            ) : null}

            {hasCase ? (
              <section
                className="journal-overlay__section"
                aria-label="Fallakte"
              >
                <h3 className="journal-overlay__heading">Ermittlung</h3>
                <div className="journal-overlay__case-card">
                  <p className="journal-overlay__item-title">
                    Der Fall des Lichtblitzes
                  </p>
                  <p className="journal-overlay__item-text">
                    Beweise, Rekonstruktionen und Theorien zur Unfallnacht.
                  </p>
                  <button
                    type="button"
                    className="journal-overlay__read-button"
                    onClick={onOpenInvestigation}
                  >
                    Fallakte öffnen
                  </button>
                </div>
              </section>
            ) : null}

            <section
              className="journal-overlay__section"
              aria-label="Hinweise"
            >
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
                    <p className="journal-overlay__item-text">
                      {question.text}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {content.developmentNote ? (
              <p className="journal-overlay__dev-note">
                {content.developmentNote}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
