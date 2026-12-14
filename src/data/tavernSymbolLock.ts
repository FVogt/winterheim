import {
  TAVERN_DELIVERY_SYMBOL_IDS,
  type TavernDeliverySymbolId,
} from './tavernDeliverySymbols';

/**
 * Interactive tavern bookshelf symbol lock (C5.2).
 * Correct sequence (D–B–E–A–C via stencil): club, diamond, crescent, star, sun.
 */

export const TAVERN_SYMBOL_LOCK_WHEEL_COUNT = 5;

/** Cyclic order shared by every wheel (package C5.2). */
export const TAVERN_SYMBOL_LOCK_CYCLE: readonly TavernDeliverySymbolId[] = [
  'star',
  'crescent',
  'sun',
  'diamond',
  'heart',
  'spade',
  'club',
  'flower',
] as const;

export type TavernSymbolLockWheels = [
  TavernDeliverySymbolId,
  TavernDeliverySymbolId,
  TavernDeliverySymbolId,
  TavernDeliverySymbolId,
  TavernDeliverySymbolId,
];

/** Initial configuration — deliberately not the correct combination. */
export const TAVERN_SYMBOL_LOCK_PREVIEW_SYMBOLS: TavernSymbolLockWheels = [
  'heart',
  'flower',
  'spade',
  'sun',
  'diamond',
];

/** Club – Diamond – Crescent – Star – Sun (D–B–E–A–C). */
export const TAVERN_SYMBOL_LOCK_SOLUTION: TavernSymbolLockWheels = [
  'club',
  'diamond',
  'crescent',
  'star',
  'sun',
];

export const TAVERN_SYMBOL_LABELS: Record<TavernDeliverySymbolId, string> = {
  star: 'Stern',
  crescent: 'Mondsichel',
  sun: 'Sonne',
  diamond: 'Raute',
  heart: 'Herz',
  spade: 'Pik',
  club: 'Kreuz',
  flower: 'Blume',
};

export function createInitialTavernSymbolLockWheels(): TavernSymbolLockWheels {
  return [...TAVERN_SYMBOL_LOCK_PREVIEW_SYMBOLS];
}

export function isTavernDeliverySymbolId(
  value: unknown,
): value is TavernDeliverySymbolId {
  return (
    typeof value === 'string' &&
    (TAVERN_DELIVERY_SYMBOL_IDS as readonly string[]).includes(value)
  );
}

export function normalizeTavernSymbolLockWheels(
  value: unknown,
): TavernSymbolLockWheels {
  if (!Array.isArray(value) || value.length !== TAVERN_SYMBOL_LOCK_WHEEL_COUNT) {
    return createInitialTavernSymbolLockWheels();
  }

  const next: TavernDeliverySymbolId[] = [];
  for (const entry of value) {
    if (!isTavernDeliverySymbolId(entry)) {
      return createInitialTavernSymbolLockWheels();
    }
    next.push(entry);
  }

  return next as TavernSymbolLockWheels;
}

export function stepTavernSymbolLockWheel(
  wheels: TavernSymbolLockWheels,
  index: number,
  direction: -1 | 1,
): TavernSymbolLockWheels {
  if (index < 0 || index >= TAVERN_SYMBOL_LOCK_WHEEL_COUNT) {
    return wheels;
  }

  const current = wheels[index]!;
  const cycleIndex = TAVERN_SYMBOL_LOCK_CYCLE.indexOf(current);
  const safeIndex = cycleIndex >= 0 ? cycleIndex : 0;
  const nextIndex =
    (safeIndex + direction + TAVERN_SYMBOL_LOCK_CYCLE.length) %
    TAVERN_SYMBOL_LOCK_CYCLE.length;
  const nextSymbol = TAVERN_SYMBOL_LOCK_CYCLE[nextIndex]!;
  const next = [...wheels] as TavernSymbolLockWheels;
  next[index] = nextSymbol;
  return next;
}

export function isTavernSymbolLockSolved(
  wheels: TavernSymbolLockWheels,
): boolean {
  return TAVERN_SYMBOL_LOCK_SOLUTION.every(
    (symbolId, index) => wheels[index] === symbolId,
  );
}

export const TAVERN_SYMBOL_LOCK_INCORRECT_FEEDBACK =
  'Das Schloss bewegt sich nicht. Die Kombination scheint falsch zu sein.';

export const TAVERN_SYMBOL_LOCK_SUCCESS_FEEDBACK =
  'Ein leises Klicken ertönt. Tief im Inneren des Regals setzt sich ein Mechanismus in Bewegung. Das schwere Bücherregal löst sich ein Stück von der Wand. Dahinter befindet sich ein geheimer Durchgang.';
