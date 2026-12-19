export type ChapterTransitionContent = {
  completedLabel: string;
  completedTitle: string;
  memoryLabel?: string;
  memoryName?: string;
  /** Optional summary line above memory names (Chapter 3). */
  memorySummary?: string;
  /** Multiple recognized memories (Chapter 3). */
  memoryNames?: readonly string[];
  nextLabel: string;
  nextTitle: string;
  nextPrompt: string;
};

/** Chapter 1 → 2 transition content. */
export const CHAPTER_1_TO_2_CONTENT: ChapterTransitionContent = {
  completedLabel: 'Kapitel II',
  completedTitle: 'Der Fall der verschwundenen Teile',
  nextLabel: '',
  nextTitle:
    'Eigentlich sollte das hier doch nur eine Weihnachtsüberraschung von Flo sein. Aber eine stehen gebliebene Uhr, ein mysteriöser Lichtblitz und ein verschwundener Flo?',
  nextPrompt:
    'Irgendetwas ist hier gewaltig schiefgelaufen. Vielleicht kann dir Papa weiterhelfen.',
};

/** Chapter 2 → 3 transition content. */
export const CHAPTER_2_TO_3_CONTENT: ChapterTransitionContent = {
  completedLabel: 'KAPITEL II ABGESCHLOSSEN',
  completedTitle: 'Der Fall der verschwundenen Teile',
  memoryLabel: 'Erinnerungsstück gefunden',
  memoryName: 'I · Familie',
  nextLabel: 'KAPITEL III',
  nextTitle: 'Jeder hat ein Geheimnis',
  nextPrompt:
    'Das Zahnrad ist gefunden, doch die Uhr steht weiterhin still. Und dann ist da noch dieses merkwürdige Familienfoto.\n\nWas haben Flo und deine Familie hier eigentlich vorbereitet? Und warum will dir niemand die ganze Wahrheit erzählen?',
};

/** Chapter 3 → 4 transition content. */
export const CHAPTER_3_TO_4_CONTENT: ChapterTransitionContent = {
  completedLabel: 'KAPITEL III ABGESCHLOSSEN',
  completedTitle: 'Jeder hat ein Geheimnis',
  memorySummary: 'Drei von vier Erinnerungsstücken gefunden.',
  memoryNames: ['Familie', 'Freundschaft', 'Erlebnisse'],
  nextLabel: 'KAPITEL IV',
  nextTitle: 'Die Wahrheit hinter der letzten Minute',
  nextPrompt:
    'Winterheim sollte eine Überraschung sein. Doch irgendetwas hat den Plan durchkreuzt.',
};

/** Chapter 4 → 5 transition content. */
export const CHAPTER_4_TO_5_CONTENT: ChapterTransitionContent = {
  completedLabel: 'KAPITEL IV ABGESCHLOSSEN',
  completedTitle: 'Die Wahrheit hinter der letzten Minute',
  memorySummary: 'Alle vier Erinnerungsstücke gefunden.',
  memoryNames: ['Familie', 'Freundschaft', 'Erlebnisse', 'Liebe'],
  nextLabel: 'KAPITEL V',
  nextTitle: 'Was noch vor uns liegt',
  nextPrompt:
    'Du hast die Vergangenheit zusammengesetzt. Doch etwas fehlt noch, damit die Zeit weiterlaufen kann.',
};

type ChapterTransitionOverlayProps = {
  content?: ChapterTransitionContent;
  onContinue: () => void;
};

export function ChapterTransitionOverlay({
  content = CHAPTER_1_TO_2_CONTENT,
  onContinue,
}: ChapterTransitionOverlayProps) {
  const hasMemoryList =
    Boolean(content.memoryNames && content.memoryNames.length > 0);
  const isStructuredComplete =
    Boolean(content.memoryName) || hasMemoryList || Boolean(content.memorySummary);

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

        {isStructuredComplete ? (
          <>
            <p className="chapter-transition-overlay__eyebrow">
              {content.completedLabel}
            </p>
            <h2 className="chapter-transition-overlay__title">
              {content.completedTitle}
            </h2>
            {content.memorySummary ? (
              <p className="chapter-transition-overlay__memory-label">
                {content.memorySummary}
              </p>
            ) : null}
            {content.memoryLabel ? (
              <p className="chapter-transition-overlay__memory-label">
                {content.memoryLabel}
              </p>
            ) : null}
            {content.memoryName ? (
              <p className="chapter-transition-overlay__memory-name">
                {content.memoryName}
              </p>
            ) : null}
            {hasMemoryList ? (
              <ul className="chapter-transition-overlay__memory-list">
                {content.memoryNames!.map((name) => (
                  <li key={name} className="chapter-transition-overlay__memory-name">
                    {name}
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="chapter-transition-overlay__eyebrow chapter-transition-overlay__eyebrow--next">
              {content.nextLabel}
            </p>
            <h3 className="chapter-transition-overlay__next-title">
              {content.nextTitle}
            </h3>
            <p className="chapter-transition-overlay__text">
              {content.nextPrompt}
            </p>
          </>
        ) : (
          <>
            <p className="chapter-transition-overlay__eyebrow">
              {content.completedLabel}
            </p>
            <h2 className="chapter-transition-overlay__title">
              {content.completedTitle}
            </h2>
            <p className="chapter-transition-overlay__text">
              {content.nextTitle}
            </p>
            <p className="chapter-transition-overlay__text">
              {content.nextPrompt}
            </p>
          </>
        )}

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
