import { useEffect, useRef } from 'react';
import { getItemDefinition, type ItemId } from '../data/items';
import { ItemIcon } from './ItemIcon';

type InventoryBarProps = {
  itemIds: ItemId[];
  selectedItemId: ItemId | null;
  /** Item IDs whose engraving has been discovered — quiet gold outline only. */
  recognizedItemIds?: readonly ItemId[];
  onToggleItem: (itemId: ItemId) => void;
};

export function InventoryBar({
  itemIds,
  selectedItemId,
  recognizedItemIds = [],
  onToggleItem,
}: InventoryBarProps) {
  const itemsRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Partial<Record<ItemId, HTMLButtonElement | null>>>(
    {},
  );
  const recognized = new Set(recognizedItemIds);
  const selectedItem = selectedItemId ? getItemDefinition(selectedItemId) : null;

  useEffect(() => {
    if (!selectedItemId) {
      return;
    }

    const selectedButton = itemRefs.current[selectedItemId];
    const scroller = itemsRef.current;
    if (!selectedButton || !scroller) {
      return;
    }

    selectedButton.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  }, [selectedItemId, itemIds]);

  return (
    <section className="inventory-bar" aria-label="Inventar">
      <p className="inventory-bar__label" aria-live="polite">
        {selectedItem ? (
          <>
            <span className="inventory-bar__selection-label">Ausgewählt</span>
            <span className="inventory-bar__selection-name" title={selectedItem.name}>
              {selectedItem.name}
            </span>
          </>
        ) : 'Inventar'}
      </p>
      <div ref={itemsRef} className="inventory-bar__items">
        {itemIds.length === 0 ? (
          <p className="inventory-bar__empty">Leer</p>
        ) : (
          itemIds.map((itemId) => {
            const item = getItemDefinition(itemId);
            if (!item) {
              return null;
            }

            const isSelected = selectedItemId === itemId;
            const isRecognized = recognized.has(item.id);

            return (
              <button
                key={item.id}
                ref={(element) => {
                  itemRefs.current[item.id] = element;
                }}
                type="button"
                className={
                  isSelected
                    ? 'inventory-bar__item inventory-bar__item--selected'
                    : 'inventory-bar__item'
                }
                aria-label={item.name}
                aria-pressed={isSelected}
                onClick={() => onToggleItem(item.id)}
              >
                {isSelected ? (
                  <span className="inventory-bar__check" aria-hidden="true">✓</span>
                ) : null}
                <span
                  className={[
                    'inventory-bar__thumb',
                    isRecognized ? 'inventory-bar__thumb--recognized' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <ItemIcon
                    itemId={item.id}
                    iconSrc={item.iconSrc}
                    className="inventory-bar__icon"
                  />
                </span>
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}
