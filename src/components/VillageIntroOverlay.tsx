import { IntroReadingText } from './IntroReadingText';
import { VillageCinematic } from './VillageCinematic';

const VILLAGE_INTRO_TEXT = `Als du die Tür öffnest, schlägt dir die kalte Winterluft entgegen.

Für einen Moment vergisst du völlig, dass du gerade noch in einer Hütte eingesperrt warst.

Vor dir liegt ein wunderschönes, verschneites Weihnachtsdorf. Überall leuchten warme Lichter und mitten auf dem Dorfplatz steht ein riesiger, festlich geschmückter Weihnachtsbaum.

Es sieht fast aus wie in einem Weihnachtsmärchen.

Doch dann fällt dir die große Uhr am Glockenturm auf.

23:59 Uhr.

Du beobachtest die Uhr eine Weile. Seltsam … die Zeiger bewegen sich überhaupt nicht.`;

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
      <VillageCinematic />
      <div className="overlay__panel village-intro-overlay">
        <h2 className="overlay__title">Dorfplatz</h2>
        <IntroReadingText
          className="village-intro-overlay__text"
          text={VILLAGE_INTRO_TEXT}
        />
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
