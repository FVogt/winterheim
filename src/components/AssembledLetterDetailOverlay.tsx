type AssembledLetterDetailOverlayProps = {
  decoded: boolean;
  onClose: () => void;
};

const MIRRORED_LINES = [
  'Die Spitze weist dorthin, wo der Kompass nach Norden zeigt.',
  'Lest die Öffnungen in dieser Reihenfolge:',
  'D – B – E – A – C',
] as const;

export function AssembledLetterDetailOverlay({
  decoded,
  onClose,
}: AssembledLetterDetailOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Zusammengesetzter Brief"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel assembled-letter-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Zusammengesetzter Brief</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="assembled-letter-detail-overlay__parchment">
          <p className="assembled-letter-detail-overlay__heading">
            An alle Beteiligten
          </p>

          <p className="assembled-letter-detail-overlay__paragraph">
            Unser nächstes Treffen findet wie gewohnt im Gasthaus statt.
          </p>

          <p className="assembled-letter-detail-overlay__paragraph">
            Bitte achtet darauf, dass niemand den Zugang zu unserem
            Besprechungsraum entdeckt.
          </p>

          <p className="assembled-letter-detail-overlay__paragraph">
            Falls jemand die Reihenfolge vergessen hat: Der Bauplan, die
            Schablone und die Lieferkennzeichen sind alles, was ihr braucht.
          </p>

          <div
            className={
              decoded
                ? 'assembled-letter-detail-overlay__mirrored assembled-letter-detail-overlay__mirrored--decoded'
                : 'assembled-letter-detail-overlay__mirrored'
            }
            aria-label={
              decoded
                ? 'Entschlüsselte Nachricht'
                : 'Spiegelverkehrter Abschnitt'
            }
          >
            {MIRRORED_LINES.map((line) => (
              <p
                key={line}
                className="assembled-letter-detail-overlay__mirrored-line"
              >
                {line}
              </p>
            ))}
          </div>

          <p className="assembled-letter-detail-overlay__closing">
            Und bitte lasst diesmal nichts herumliegen!
          </p>

          <p className="assembled-letter-detail-overlay__hint">
            {decoded
              ? 'Die verborgene Nachricht bleibt lesbar, solange du den Brief bei dir trägst.'
              : 'Ein Teil der Schrift wirkt spiegelverkehrt. Ein Spiegel könnte helfen.'}
          </p>
        </div>
      </div>
    </div>
  );
}
