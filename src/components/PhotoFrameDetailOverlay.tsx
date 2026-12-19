import {
  EXPERIENCE_ENGRAVING_IMAGE_SRC,
  FAMILY_PHOTO_IMAGE_SRC,
  FRIENDSHIP_ENGRAVING_IMAGE_SRC,
} from '../data/items';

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

type MagnifiedEngravingVariant = 'friendship-memory' | 'experience-memory';

const MAGNIFIED_ENGRAVING: Record<
  MagnifiedEngravingVariant,
  { src: string; tone: 'brass' | 'leather' }
> = {
  'friendship-memory': {
    src: FRIENDSHIP_ENGRAVING_IMAGE_SRC,
    tone: 'brass',
  },
  'experience-memory': {
    src: EXPERIENCE_ENGRAVING_IMAGE_SRC,
    tone: 'leather',
  },
};

function isMagnifiedEngravingVariant(
  variant: PhotoFrameDetailOverlayProps['variant'],
): variant is MagnifiedEngravingVariant {
  return variant === 'friendship-memory' || variant === 'experience-memory';
}

function MagnifiedEngravingPlate({
  variant,
  quote,
  designation,
}: {
  variant: MagnifiedEngravingVariant;
  quote: string;
  designation: string;
}) {
  const plate = MAGNIFIED_ENGRAVING[variant];

  return (
    <div
      className={[
        'photo-frame-detail-overlay__engraving-plate',
        `photo-frame-detail-overlay__engraving-plate--${plate.tone}`,
      ].join(' ')}
      aria-live="polite"
    >
      <img
        className="photo-frame-detail-overlay__engraving-plate-art"
        src={plate.src}
        alt=""
        draggable={false}
        aria-hidden="true"
      />
      <div className="photo-frame-detail-overlay__engraving-plate-copy">
        <p className="photo-frame-detail-overlay__engraving-plate-quote">
          {quote}
        </p>
        <p className="photo-frame-detail-overlay__engraving-plate-designation">
          {designation}
        </p>
      </div>
    </div>
  );
}

function EngravingBlock({
  engravingDiscovered,
  note,
  engraving,
  discoveredHint,
  undiscoveredHint,
  elegantReveal,
  magnifiedVariant,
}: {
  engravingDiscovered: boolean;
  note: string;
  engraving: readonly [string, string];
  discoveredHint: string;
  undiscoveredHint: string;
  elegantReveal?: boolean;
  magnifiedVariant?: MagnifiedEngravingVariant;
}) {
  return (
    <div className="photo-frame-detail-overlay__parchment">
      <p className="photo-frame-detail-overlay__note">{note}</p>

      {engravingDiscovered ? (
        magnifiedVariant ? (
          <MagnifiedEngravingPlate
            variant={magnifiedVariant}
            quote={engraving[0]}
            designation={engraving[1]}
          />
        ) : (
          <div
            className={[
              'photo-frame-detail-overlay__engraving',
              elegantReveal
                ? 'photo-frame-detail-overlay__engraving--revealed'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-live="polite"
          >
            <p>{engraving[0]}</p>
            <p>{engraving[1]}</p>
          </div>
        )
      ) : (
        <p className="photo-frame-detail-overlay__illegible">…… · ·······</p>
      )}

      <p className="photo-frame-detail-overlay__hint">
        {engravingDiscovered ? discoveredHint : undiscoveredHint}
      </p>
    </div>
  );
}

export function PhotoFrameDetailOverlay({
  engravingDiscovered,
  onClose,
  variant = 'family-photo',
}: PhotoFrameDetailOverlayProps) {
  const copy = VARIANT_COPY[variant];
  const isFamilyPhoto = variant === 'family-photo';
  const magnifiedVariant = isMagnifiedEngravingVariant(variant)
    ? variant
    : undefined;
  const useScrollBody = isFamilyPhoto || magnifiedVariant != null;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={copy.ariaLabel}
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={[
          'overlay__panel',
          'photo-frame-detail-overlay',
          isFamilyPhoto ? 'photo-frame-detail-overlay--family' : '',
          magnifiedVariant
            ? 'photo-frame-detail-overlay--magnified'
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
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

        {useScrollBody ? (
          <div className="photo-frame-detail-overlay__body">
            {isFamilyPhoto ? (
              <div className="photo-frame-detail-overlay__portrait">
                <div className="photo-frame-detail-overlay__wood-frame">
                  <div className="photo-frame-detail-overlay__wood-inner">
                    <img
                      className="photo-frame-detail-overlay__photo"
                      src={FAMILY_PHOTO_IMAGE_SRC}
                      alt="Familienfoto"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            <EngravingBlock
              engravingDiscovered={engravingDiscovered}
              note={copy.note}
              engraving={copy.engraving}
              discoveredHint={copy.discoveredHint}
              undiscoveredHint={copy.undiscoveredHint}
              elegantReveal={isFamilyPhoto}
              magnifiedVariant={magnifiedVariant}
            />
          </div>
        ) : (
          <EngravingBlock
            engravingDiscovered={engravingDiscovered}
            note={copy.note}
            engraving={copy.engraving}
            discoveredHint={copy.discoveredHint}
            undiscoveredHint={copy.undiscoveredHint}
          />
        )}
      </div>
    </div>
  );
}
