import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CORRECT_GEAR_ORDER_ID,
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
  const listRef = useRef<HTMLDivElement | null>(null);
  const [canScrollMore, setCanScrollMore] = useState(false);

  const updateScrollHint = useCallback(() => {
    const list = listRef.current;
    if (!list) {
      setCanScrollMore(false);
      return;
    }

    setCanScrollMore(list.scrollHeight - list.scrollTop - list.clientHeight > 6);
  }, []);

  useEffect(() => {
    updateScrollHint();
  }, [updateScrollHint, solved]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(() => {
      updateScrollHint();
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [updateScrollHint]);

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

        {!solved ? (
          <p className="order-archive-overlay__intro">
            Wähle eine Bestellung und zeige sie Papa.
          </p>
        ) : null}

        <div
          className={
            canScrollMore
              ? 'order-archive-overlay__list-shell order-archive-overlay__list-shell--more'
              : 'order-archive-overlay__list-shell'
          }
        >
          <div
            ref={listRef}
            className="order-archive-overlay__list"
            role="listbox"
            aria-label="Zahnrad-Bestellungen"
            onScroll={updateScrollHint}
          >
            <div
              className="order-archive-overlay__row order-archive-overlay__row--head"
              aria-hidden="true"
            >
              <span>Bestellung</span>
              <span>Zähne</span>
              <span>Welle</span>
              <span>Material</span>
            </div>
            {GEAR_ORDERS.map((order) => {
              const selected = selectedOrderId === order.id;
              const confirmed = solved && order.id === CORRECT_GEAR_ORDER_ID;
              const className = [
                'order-archive-overlay__row',
                selected ? 'order-archive-overlay__row--selected' : '',
                confirmed ? 'order-archive-overlay__row--confirmed' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <button
                  key={order.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={className}
                  disabled={solved}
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
          {canScrollMore ? (
            <div
              className="order-archive-overlay__scroll-fade"
              aria-hidden="true"
            />
          ) : null}
        </div>

        {/*
          Duplicate cause: when solved, useGameState also sets `feedback` to the
          same confirmation shown in the solved block (on reopen and on success).
          Show the confirmation only once via the solved presentation.
        */}
        {!solved && feedback ? (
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
