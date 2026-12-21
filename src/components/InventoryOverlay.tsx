import { useEffect, useState } from 'react';
import { getItemDefinition, type ItemId } from '../data/items';
import { ItemIcon } from './ItemIcon';

type InventoryOverlayProps = {
  itemIds: ItemId[];
  selectedItemId: ItemId | null;
  combinationFeedback: string | null;
  /** Item IDs whose engraving has been discovered — quiet gold outline only. */
  recognizedItemIds?: readonly ItemId[];
  onClose: () => void;
  onUseItem: (itemId: ItemId) => void;
  onCombineItems: (firstId: ItemId, secondId: ItemId) => ItemId | null;
  onClearCombinationFeedback: () => void;
};

function isMemoryDetailIcon(itemId: ItemId): boolean {
  return (
    itemId === 'friendship-memory' ||
    itemId === 'experience-memory' ||
    itemId === 'wooden-heart' ||
    itemId === 'wooden-heart-left' ||
    itemId === 'wooden-heart-right'
  );
}

export function InventoryOverlay({
  itemIds,
  selectedItemId,
  combinationFeedback,
  recognizedItemIds = [],
  onClose,
  onUseItem,
  onCombineItems,
  onClearCombinationFeedback,
}: InventoryOverlayProps) {
  const [focusedItemId, setFocusedItemId] = useState<ItemId | null>(
    selectedItemId && itemIds.includes(selectedItemId) ? selectedItemId : null,
  );
  const [combineFirstId, setCombineFirstId] = useState<ItemId | null>(null);
  const recognized = new Set(recognizedItemIds);

  useEffect(() => {
    if (focusedItemId && !itemIds.includes(focusedItemId)) {
      setFocusedItemId(itemIds[0] ?? null);
    }

    if (combineFirstId && !itemIds.includes(combineFirstId)) {
      setCombineFirstId(null);
    }
  }, [itemIds, focusedItemId, combineFirstId]);

  const focusedItem = focusedItemId
    ? getItemDefinition(focusedItemId)
    : undefined;
  const isCombining = combineFirstId !== null;
  const combineFirstItem = combineFirstId
    ? getItemDefinition(combineFirstId)
    : undefined;

  const handleSelectItem = (itemId: ItemId) => {
    onClearCombinationFeedback();

    if (isCombining && combineFirstId) {
      if (itemId === combineFirstId) {
        setFocusedItemId(itemId);
        return;
      }

      const resultId = onCombineItems(combineFirstId, itemId);
      setCombineFirstId(null);
      setFocusedItemId(resultId ?? itemId);
      return;
    }

    setFocusedItemId(itemId);
  };

  const handleStartCombine = () => {
    if (!focusedItemId) {
      return;
    }

    onClearCombinationFeedback();
    setCombineFirstId(focusedItemId);
  };

  const handleCancelCombine = () => {
    onClearCombinationFeedback();
    setCombineFirstId(null);
  };

  const handleUse = () => {
    if (!focusedItemId || isCombining) {
      return;
    }

    onUseItem(focusedItemId);
  };

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Inventar"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel inventory-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Inventar</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        {itemIds.length === 0 ? (
          <p className="inventory-overlay__empty">
            Dein Inventar ist noch leer.
          </p>
        ) : (
          <>
            <div
              className="inventory-overlay__grid"
              role="list"
              aria-label="Gegenstände"
            >
              {itemIds.map((itemId) => {
                const item = getItemDefinition(itemId);
                if (!item) {
                  return null;
                }

                const isFocused = focusedItemId === itemId;
                const isCombineSource = combineFirstId === itemId;
                const isRecognized = recognized.has(item.id);

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="listitem"
                    className={[
                      'inventory-overlay__cell',
                      isFocused ? 'inventory-overlay__cell--focused' : '',
                      isCombineSource
                        ? 'inventory-overlay__cell--combine-source'
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-pressed={isFocused}
                    onClick={() => handleSelectItem(item.id)}
                  >
                    <span
                      className={[
                        'inventory-overlay__thumb',
                        isRecognized
                          ? 'inventory-overlay__thumb--recognized'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <ItemIcon
                        itemId={item.id}
                        iconSrc={item.iconSrc}
                        className="inventory-overlay__cell-icon"
                      />
                    </span>
                    <span className="inventory-overlay__cell-name">
                      {item.name}
                    </span>
                    {isCombineSource ? (
                      <span className="inventory-overlay__item-state">Kombination</span>
                    ) : selectedItemId === item.id ? (
                      <span className="inventory-overlay__item-state">Ausgewählt</span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="inventory-overlay__details">
              {focusedItem ? (
                <>
                  <div className="inventory-overlay__details-header">
                    <span
                      className={[
                        'inventory-overlay__details-thumb',
                        isMemoryDetailIcon(focusedItem.id)
                          ? 'inventory-overlay__details-thumb--memory'
                          : '',
                        recognized.has(focusedItem.id)
                          ? 'inventory-overlay__details-thumb--recognized'
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <ItemIcon
                        itemId={focusedItem.id}
                        iconSrc={focusedItem.iconSrc}
                        className="inventory-overlay__details-icon"
                      />
                    </span>
                    <h3 className="inventory-overlay__details-name">
                      {focusedItem.name}
                    </h3>
                  </div>
                  <p className="inventory-overlay__details-text">
                    {focusedItem.description}
                  </p>
                </>
              ) : (
                <p className="inventory-overlay__details-text inventory-overlay__details-text--muted">
                  Tippe auf einen Gegenstand, um ihn genauer anzusehen.
                </p>
              )}
            </div>

            {isCombining ? (
              <p className="inventory-overlay__combine-hint" aria-live="polite">
                {combineFirstItem
                  ? `Kombinieren: tippe auf einen zweiten Gegenstand für „${combineFirstItem.name}“.`
                  : 'Tippe auf einen zweiten Gegenstand.'}
              </p>
            ) : null}

            {combinationFeedback ? (
              <p
                className="inventory-overlay__feedback"
                aria-live="polite"
              >
                {combinationFeedback}
              </p>
            ) : null}

            <div
              className={
                isCombining
                  ? 'inventory-overlay__actions inventory-overlay__actions--single'
                  : 'inventory-overlay__actions'
              }
            >
              {isCombining ? (
                <button
                  type="button"
                  className="overlay__primary inventory-overlay__action"
                  onClick={handleCancelCombine}
                >
                  Abbrechen
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="overlay__primary inventory-overlay__action"
                    disabled={!focusedItemId}
                    onClick={handleUse}
                  >
                    Verwenden
                  </button>
                  <button
                    type="button"
                    className="overlay__primary inventory-overlay__action"
                    disabled={!focusedItemId || itemIds.length < 2}
                    onClick={handleStartCombine}
                  >
                    Kombinieren
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
