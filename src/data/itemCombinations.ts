import type { ItemId } from './items';
import type { ProgressFlags } from '../game/types';

export const INVALID_COMBINATION_TEXT =
  'Diese Gegenstände lassen sich nicht sinnvoll kombinieren.';

export type ItemCombinationRecipe = {
  id: string;
  ingredients: readonly [ItemId, ItemId];
  /** Ingredients removed on success. Must be a subset of ingredients. */
  consume: readonly ItemId[];
  result: ItemId;
  setFlags?: Partial<ProgressFlags>;
  /** Optional success feedback shown in the inventory overlay. */
  successMessage?: string;
};

const PRODUCTION_COMBINATION_RECIPES: readonly ItemCombinationRecipe[] = [
  {
    id: 'magnet-and-string',
    ingredients: ['magnet', 'string'],
    consume: ['magnet', 'string'],
    result: 'magnet-on-string',
  },
  {
    id: 'letter-halves',
    ingredients: ['letter-half', 'second-letter-half'],
    consume: ['letter-half', 'second-letter-half'],
    result: 'assembled-letter',
    setFlags: {
      assembledLetterCreated: true,
    },
    successMessage:
      'Die Risskanten passen perfekt zusammen. Jetzt kannst du die vollständige Nachricht untersuchen.',
  },
  {
    id: 'wooden-heart-halves',
    ingredients: ['wooden-heart-left', 'wooden-heart-right'],
    consume: ['wooden-heart-left', 'wooden-heart-right'],
    result: 'wooden-heart',
    setFlags: {
      woodenHeartAssembled: true,
    },
    successMessage:
      'Die beiden Holzhälften passen perfekt zusammen. Über die Naht zeichnet sich eine winzige Gravur ab.',
  },
];

const DEV_COMBINATION_RECIPES: readonly ItemCombinationRecipe[] = [
  {
    id: 'sample-magnet-and-string',
    ingredients: ['sample-magnet', 'sample-string'],
    consume: ['sample-magnet', 'sample-string'],
    result: 'magnet-on-string',
  },
];

export function getCombinationRecipes(): readonly ItemCombinationRecipe[] {
  if (import.meta.env.DEV) {
    return [...PRODUCTION_COMBINATION_RECIPES, ...DEV_COMBINATION_RECIPES];
  }

  return PRODUCTION_COMBINATION_RECIPES;
}

function recipeMatches(
  recipe: ItemCombinationRecipe,
  firstId: ItemId,
  secondId: ItemId,
): boolean {
  const [a, b] = recipe.ingredients;
  return (
    (firstId === a && secondId === b) || (firstId === b && secondId === a)
  );
}

export function findCombinationRecipe(
  firstId: ItemId,
  secondId: ItemId,
): ItemCombinationRecipe | null {
  if (firstId === secondId) {
    return null;
  }

  return (
    getCombinationRecipes().find((recipe) =>
      recipeMatches(recipe, firstId, secondId),
    ) ?? null
  );
}
