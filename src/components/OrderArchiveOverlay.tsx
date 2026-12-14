import { useState } from 'react';
import {
  GEAR_ORDERS,
  type GearOrderId,
} from '../data/gearOrders';

type OrderArchiveOverlayProps = {
  solved: boolean;
  feedback: string | null;
  onClose: () => void;
  onSubmitOrder: (orderId: GearOrderId) => void;
};

export function OrderArchiveOverlay({
  solved,
  feedback,
  onClose,
  onSubmitOrder,
}: OrderArchiveOverlayProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<GearOrderId | null>(
    null,
  );

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Bestellarchiv"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel order-archive-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Bestellarchiv</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <p className="order-archive-overlay__intro">
          Wähle eine Bestellung und zeige sie Papa.
        </p>

        <div
          className="order-archive-overlay__list"
          role="listbox"
          aria-label="Zahnrad-Bestellungen"
        >
          <div className="order-archive-overlay__row order-archive-overlay__row--head" aria-hidden="true">
            <span>Bestellung</span>
            <span>Zähne</span>
            <span>Welle</span>
            <span>Material</span>
          </div>
          {GEAR_ORDERS.map((order) => {
            const selected = selectedOrderId === order.id;
            return (
              <button
                key={order.id}
                type="button"
                role="option"
                aria-selected={selected}
                className={
                  selected
                    ? 'order-archive-overlay__row order-archive-overlay__row--selected'
                    : 'order-archive-overlay__row'
                }
                onClick={() => setSelectedOrderId(order.id)}
              >
                <span>{order.id}</span>
                <span>{order.teeth}</span>
                <span>{order.shaft}</span>
                <span>{order.material}</span>
              </button>
            );
          })}
        </div>

        {feedback ? (
          <p className="order-archive-overlay__feedback" aria-live="polite">
            {feedback}
          </p>
        ) : null}

        {solved ? (
          <p className="order-archive-overlay__solved">
            Papa hat W-17 bestätigt. Das Paket sollte im Postamt liegen.
          </p>
        ) : (
          <button
            type="button"
            className="overlay__primary"
            disabled={!selectedOrderId}
            onClick={() => {
              if (selectedOrderId) {
                onSubmitOrder(selectedOrderId);
              }
            }}
          >
            Bestellung Papa zeigen
          </button>
        )}
      </div>
    </div>
  );
}
