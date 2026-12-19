import { TAVERN_DELIVERY_MAPPINGS } from '../data/tavernDeliverySymbols';
import { DeliverySymbolIcon } from './DeliverySymbolIcon';

type TavernDeliveryListDetailOverlayProps = {
  onClose: () => void;
};

export function TavernDeliveryListDetailOverlay({
  onClose,
}: TavernDeliveryListDetailOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Lieferzettel"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel delivery-list-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Lieferzettel</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="delivery-list-detail-overlay__parchment">
          <CornerOrnament className="delivery-list-detail-overlay__corner delivery-list-detail-overlay__corner--tl" />
          <CornerOrnament className="delivery-list-detail-overlay__corner delivery-list-detail-overlay__corner--tr" />
          <CornerOrnament className="delivery-list-detail-overlay__corner delivery-list-detail-overlay__corner--bl" />
          <CornerOrnament className="delivery-list-detail-overlay__corner delivery-list-detail-overlay__corner--br" />

          <BakeryStamp />

          <p className="delivery-list-detail-overlay__bakery">
            WEIHNACHTSBÄCKEREI WINTERHEIM
          </p>
          <p className="delivery-list-detail-overlay__title">Lieferkennzeichen</p>
          <p className="delivery-list-detail-overlay__subtitle">
            Gasthaus zum letzten Schluck
          </p>

          <div
            className="delivery-list-detail-overlay__divider"
            aria-hidden="true"
          />

          <ul className="delivery-list-detail-overlay__rows">
            {TAVERN_DELIVERY_MAPPINGS.map((entry) => (
              <li key={entry.id} className="delivery-list-detail-overlay__row">
                <span className="delivery-list-detail-overlay__symbol">
                  <DeliverySymbolIcon
                    symbolId={entry.id}
                    title={entry.destination}
                  />
                </span>
                <span className="delivery-list-detail-overlay__destination">
                  {entry.destination}
                </span>
                <span className="delivery-list-detail-overlay__delivery">
                  {entry.delivery}
                </span>
              </li>
            ))}
          </ul>

          <p className="delivery-list-detail-overlay__footer">
            Bitte alle Päckchen an den gekennzeichneten Ablageorten abstellen!
          </p>
        </div>
      </div>
    </div>
  );
}

/** Restrained holly sprig — decorative only, not a puzzle symbol. */
function CornerOrnament({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="#5a4028"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      >
        <path d="M8 40 C14 28 18 18 28 10" />
        <path d="M28 10 C24 16 22 22 24 28" />
        <path d="M18 22 C12 20 10 16 12 12" />
        <path d="M22 16 C28 14 34 16 36 20" />
        <path d="M14 30 C10 34 8 36 10 40" />
      </g>
      <circle cx="16" cy="14" r="2.2" fill="#7a3030" opacity="0.4" />
      <circle cx="22" cy="11" r="1.8" fill="#7a3030" opacity="0.35" />
      <circle cx="12" cy="20" r="1.6" fill="#7a3030" opacity="0.32" />
    </svg>
  );
}

/** Faded bakery ink stamp (pretzel) — away from table content. */
function BakeryStamp() {
  return (
    <svg
      className="delivery-list-detail-overlay__stamp"
      viewBox="0 0 72 72"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="36"
        cy="36"
        r="30"
        fill="none"
        stroke="#6e2a2a"
        strokeWidth="1.6"
        strokeDasharray="2.2 2.4"
        opacity="0.55"
      />
      <circle
        cx="36"
        cy="36"
        r="24.5"
        fill="none"
        stroke="#6e2a2a"
        strokeWidth="1.1"
        opacity="0.4"
      />
      {/* Simple pretzel loops */}
      <path
        d="M22 40 C18 28 26 18 36 18 C46 18 54 28 50 40 C48 46 42 50 36 50 C30 50 24 46 22 40 Z"
        fill="none"
        stroke="#6e2a2a"
        strokeWidth="2.2"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <path
        d="M28 38 C30 30 34 26 36 26 C38 26 42 30 44 38"
        fill="none"
        stroke="#6e2a2a"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="30" cy="34" r="1.3" fill="#6e2a2a" opacity="0.45" />
      <circle cx="36" cy="30" r="1.3" fill="#6e2a2a" opacity="0.45" />
      <circle cx="42" cy="34" r="1.3" fill="#6e2a2a" opacity="0.45" />
      <text
        x="36"
        y="62"
        textAnchor="middle"
        fill="#6e2a2a"
        fontSize="6.5"
        fontFamily="Georgia, 'Times New Roman', serif"
        letterSpacing="0.08em"
        opacity="0.5"
      >
        BÄCKEREI
      </text>
    </svg>
  );
}
