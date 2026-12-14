import { useEffect, useRef } from 'react';
import { getItemDefinition, type ItemId } from '../data/items';

type InventoryBarProps = {
  itemIds: ItemId[];
  selectedItemId: ItemId | null;
  onToggleItem: (itemId: ItemId) => void;
};

export function InventoryBar({
  itemIds,
  selectedItemId,
  onToggleItem,
}: InventoryBarProps) {
  const itemsRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Partial<Record<ItemId, HTMLButtonElement | null>>>(
    {},
  );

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
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  }, [selectedItemId, itemIds]);

  return (
    <section className="inventory-bar" aria-label="Inventar">
      <p className="inventory-bar__label">Inventar</p>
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
                <img
                  className="inventory-bar__icon"
                  src={item.iconSrc}
                  alt=""
                  draggable={false}
                />
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}
