import { publicUrl } from '../assets/publicUrl';

export type ChestSymbolId = 'tree' | 'star' | 'bell' | 'candle';

export type ChestSymbolDefinition = {
  id: ChestSymbolId;
  label: string;
  iconSrc: string;
};

export const CHEST_SYMBOLS: Record<ChestSymbolId, ChestSymbolDefinition> = {
  tree: {
    id: 'tree',
    label: 'Tanne',
    iconSrc: publicUrl('symbols/tree.svg'),
  },
  star: {
    id: 'star',
    label: 'Stern',
    iconSrc: publicUrl('symbols/star.svg'),
  },
  bell: {
    id: 'bell',
    label: 'Glocke',
    iconSrc: publicUrl('symbols/bell.svg'),
  },
  candle: {
    id: 'candle',
    label: 'Kerze',
    iconSrc: publicUrl('symbols/candle.svg'),
  },
};

export const CHEST_SYMBOL_ORDER: ChestSymbolId[] = [
  'tree',
  'star',
  'bell',
  'candle',
];

/** Initial wheel arrangement: Star, Bell, Christmas tree, Candle. */
export const INITIAL_CHEST_WHEELS: ChestSymbolId[] = [
  'star',
  'bell',
  'tree',
  'candle',
];

/** Correct arrangement: Christmas tree, Star, Candle, Bell. */
export const CORRECT_CHEST_WHEELS: ChestSymbolId[] = [
  'tree',
  'star',
  'candle',
  'bell',
];

export function areChestWheelsCorrect(wheels: ChestSymbolId[]): boolean {
  if (wheels.length !== CORRECT_CHEST_WHEELS.length) {
    return false;
  }

  return CORRECT_CHEST_WHEELS.every((symbol, index) => wheels[index] === symbol);
}

export function stepChestSymbol(
  current: ChestSymbolId,
  direction: -1 | 1,
): ChestSymbolId {
  const index = CHEST_SYMBOL_ORDER.indexOf(current);
  const nextIndex =
    (index + direction + CHEST_SYMBOL_ORDER.length) % CHEST_SYMBOL_ORDER.length;
  return CHEST_SYMBOL_ORDER[nextIndex] ?? current;
}
