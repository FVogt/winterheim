const VILLAGE_INTRO_TEXT = `Die kalte Winterluft schlägt dir entgegen.

Vor dir liegt ein kleines Dorf, dessen Häuser von unzähligen Weihnachtslichtern geschmückt sind. In der Mitte steht ein riesiger Weihnachtsbaum.

Alles wirkt friedlich.

Doch irgendetwas stimmt nicht.

Die große Uhr am Glockenturm zeigt 23:59 Uhr. Ihre Zeiger bewegen sich nicht.`;

type VillageIntroOverlayProps = {
  onLookAround: () => void;
};

export function VillageIntroOverlay({ onLookAround }: VillageIntroOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Ankunft auf dem Dorfplatz"
    >
      <div className="overlay__backdrop" aria-hidden="true" />
      <div className="overlay__panel village-intro-overlay">
        <h2 className="overlay__title">Dorfplatz</h2>
        <pre className="village-intro-overlay__text">{VILLAGE_INTRO_TEXT}</pre>
        <button
          type="button"
          className="overlay__primary"
          onClick={onLookAround}
        >
          Umsehen
        </button>
      </div>
    </div>
  );
}
