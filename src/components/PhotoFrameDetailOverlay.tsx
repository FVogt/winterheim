type PhotoFrameDetailOverlayProps = {
  engravingDiscovered: boolean;
  onClose: () => void;
  /** Defaults to the family photograph engraving detail. */
  variant?:
    | 'family-photo'
    | 'friendship-memory'
    | 'experience-memory'
    | 'love-memory';
};

const VARIANT_COPY = {
  'family-photo': {
    ariaLabel: 'Bilderrahmen',
    title: 'Rückseite des Rahmens',
    note: 'Die Rückseite des Rahmens ist abgewetzt. In einer Ecke erkennt man eine winzige Gravur.',
    engraving: [
      'Nicht alles, was verschwunden ist, ging verloren.',
      'I · Familie',
    ] as const,
    discoveredHint:
      'Die Gravur bleibt lesbar, solange du den Rahmen bei dir trägst.',
    undiscoveredHint:
      'Mit bloßem Auge ist die Schrift kaum zu entziffern. Eine Lupe könnte helfen.',
  },
  'friendship-memory': {
    ariaLabel: 'Weizengläser',
    title: 'Gravur am Holzsockel',
    note: 'Am gemeinsamen Holzsockel der beiden kleinen Weizengläser ist eine winzige Metallplatte eingelassen.',
    engraving: [
      'Manche der schönsten Abende beginnen mit nur einem Glas.',
      'II · Freundschaft',
    ] as const,
    discoveredHint:
      'Die Gravur bleibt lesbar, solange du die Gläser bei dir trägst.',
    undiscoveredHint:
      'Mit bloßem Auge ist die Schrift kaum zu entziffern. Eine Lupe könnte helfen.',
  },
  'experience-memory': {
    ariaLabel: 'Abenteuerbuch',
    title: 'Gravur auf dem Einband',
    note: 'Auf dem Ledereinband des kleinen Abenteuerbuchs ist eine winzige Gravur eingelassen.',
    engraving: [
      'Es kommt nicht darauf an, wohin wir gehen. Sondern darauf, dass wir gemeinsam unterwegs sind.',
      'III · Erlebnisse',
    ] as const,
    discoveredHint:
      'Die Gravur bleibt lesbar, solange du das Abenteuerbuch bei dir trägst.',
    undiscoveredHint:
      'Mit bloßem Auge ist die Schrift kaum zu entziffern. Eine Lupe könnte helfen.',
  },
  'love-memory': {
    ariaLabel: 'Holzherz',
    title: 'Gravur auf dem Holzherz',
    note: 'Über beide Holzhälften zieht sich eine winzige Gravur. Vor dem Zusammensetzen war sie nicht vollständig lesbar.',
    engraving: [
      'Nicht jeder Tag muss vollkommen sein. Solange wir ihn zusammen verbringen.',
      'IV · Liebe',
    ] as const,
    discoveredHint:
      'Die Gravur bleibt lesbar, solange du das Holzherz bei dir trägst.',
    undiscoveredHint:
      'Mit bloßem Auge ist die Schrift kaum zu entziffern. Eine Lupe könnte helfen.',
  },
} as const;

export function PhotoFrameDetailOverlay({
  engravingDiscovered,
  onClose,
  variant = 'family-photo',
}: PhotoFrameDetailOverlayProps) {
  const copy = VARIANT_COPY[variant];

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={copy.ariaLabel}
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel photo-frame-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">{copy.title}</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="photo-frame-detail-overlay__parchment">
          <p className="photo-frame-detail-overlay__note">{copy.note}</p>

          {engravingDiscovered ? (
            <div
              className="photo-frame-detail-overlay__engraving"
              aria-live="polite"
            >
              <p>{copy.engraving[0]}</p>
              <p>{copy.engraving[1]}</p>
            </div>
          ) : (
            <p className="photo-frame-detail-overlay__illegible">
              …… · ·······
            </p>
          )}

          <p className="photo-frame-detail-overlay__hint">
            {engravingDiscovered
              ? copy.discoveredHint
              : copy.undiscoveredHint}
          </p>
        </div>
      </div>
    </div>
  );
}
