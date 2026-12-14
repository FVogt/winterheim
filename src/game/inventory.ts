import { findCombinationRecipe, INVALID_COMBINATION_TEXT } from '../data/itemCombinations';
import type { ItemId } from '../data/items';
import type { GameProgress, ProgressFlags } from './types';

export function withUniqueItem(
  inventory: GameProgress['inventory'],
  itemId: ItemId,
): GameProgress['inventory'] {
  if (inventory.includes(itemId)) {
    return inventory;
  }

  return [...inventory, itemId];
}

export function removeItem(
  inventory: GameProgress['inventory'],
  itemId: ItemId,
): GameProgress['inventory'] {
  return inventory.filter((entry) => entry !== itemId);
}

/**
 * Apply a successful item-on-hotspot use.
 * Consumption is explicit per interaction — never implied globally.
 */
export function applyItemUse(
  progress: GameProgress,
  itemId: ItemId,
  options: {
    consume: boolean;
    flags?: Partial<ProgressFlags>;
  },
): GameProgress {
  const inventory = options.consume
    ? removeItem(progress.inventory, itemId)
    : progress.inventory;

  return {
    ...progress,
    inventory,
    flags: options.flags
      ? {
          ...progress.flags,
          ...options.flags,
        }
      : progress.flags,
  };
}

export type CombinationAttemptResult =
  | {
      ok: true;
      progress: GameProgress;
      message: string;
    }
  | {
      ok: false;
      progress: GameProgress;
      message: string;
    };

/**
 * Validate and apply a two-item combination atomically.
 * Invalid attempts leave inventory and flags unchanged.
 */
export function tryCombineItems(
  progress: GameProgress,
  firstId: ItemId,
  secondId: ItemId,
): CombinationAttemptResult {
  if (firstId === secondId) {
    return {
      ok: false,
      progress,
      message: INVALID_COMBINATION_TEXT,
    };
  }

  const recipe = findCombinationRecipe(firstId, secondId);
  if (!recipe) {
    return {
      ok: false,
      progress,
      message: INVALID_COMBINATION_TEXT,
    };
  }

  const required = new Set<ItemId>(recipe.ingredients);
  for (const itemId of required) {
    if (!progress.inventory.includes(itemId)) {
      return {
        ok: false,
        progress,
        message: INVALID_COMBINATION_TEXT,
      };
    }
  }

  if (progress.inventory.includes(recipe.result)) {
    return {
      ok: false,
      progress,
      message: INVALID_COMBINATION_TEXT,
    };
  }

  const consumeSet = new Set<ItemId>(recipe.consume);
  for (const itemId of consumeSet) {
    if (!required.has(itemId)) {
      return {
        ok: false,
        progress,
        message: INVALID_COMBINATION_TEXT,
      };
    }
  }

  let nextInventory = progress.inventory.filter(
    (itemId) => !consumeSet.has(itemId),
  );
  nextInventory = withUniqueItem(nextInventory, recipe.result);

  const nextFlags = recipe.setFlags
    ? {
        ...progress.flags,
        ...recipe.setFlags,
      }
    : progress.flags;

  return {
    ok: true,
    progress: {
      ...progress,
      inventory: nextInventory,
      flags: nextFlags,
    },
    message:
      recipe.successMessage ?? 'Die Gegenstände lassen sich verbinden.',
  };
}

export function grantUniqueItems(
  progress: GameProgress,
  itemIds: readonly ItemId[],
): GameProgress {
  let inventory = progress.inventory;
  for (const itemId of itemIds) {
    inventory = withUniqueItem(inventory, itemId);
  }

  return {
    ...progress,
    inventory,
  };
}
