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
          <p className="delivery-list-detail-overlay__bakery">
            WEIHNACHTSBÄCKEREI WINTERHEIM
          </p>
          <p className="delivery-list-detail-overlay__title">Lieferkennzeichen</p>
          <p className="delivery-list-detail-overlay__subtitle">
            Gasthaus zum letzten Schluck
          </p>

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
