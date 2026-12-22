import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CORRECT_GEAR_ORDER_ID,
  GEAR_ORDERS,
  type GearOrderDraft,
} from '../data/gearOrders';

type OrderArchiveOverlayProps = {
  solved: boolean;
  feedback: string | null;
  draft: GearOrderDraft;
  onDraftChange: (draft: GearOrderDraft) => void;
  onClose: () => void;
  onSubmitOrder: (draft: GearOrderDraft) => void;
};

export function OrderArchiveOverlay({
  solved,
  feedback,
  draft,
  onDraftChange,
  onClose,
  onSubmitOrder,
}: OrderArchiveOverlayProps) {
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
            Wähle eine Bestellung und beantworte beide Fragen.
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
              const selected = !solved && draft.orderId === order.id;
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
                  onClick={() => onDraftChange({ ...draft, orderId: order.id })}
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
          <form
            className="order-archive-overlay__answers"
            onSubmit={(event) => {
              event.preventDefault();
              onSubmitOrder(draft);
            }}
          >
            <label>
              <span>Wie oft dreht sich die Zwischenwelle bei 8 Umdrehungen des Eingangsrads?</span>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]+"
                required
                value={draft.shaftTurns}
                onChange={(event) => onDraftChange({ ...draft, shaftTurns: event.target.value })}
              />
            </label>
            <label>
              <span>An welcher Probe bleibt der Magnet haften?</span>
              <select
                required
                value={draft.sample}
                onChange={(event) => {
                  const sample = event.target.value;
                  if (sample === '' || sample === 'Messing' || sample === 'Stahl') {
                    onDraftChange({ ...draft, sample });
                  }
                }}
              >
                <option value="">Bitte wählen</option>
                <option value="Messing">Messing</option>
                <option value="Stahl">Stahl</option>
              </select>
            </label>
            <button type="submit" className="overlay__primary" disabled={!draft.orderId || !draft.shaftTurns || !draft.sample}>
              Bestellung bestätigen
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
