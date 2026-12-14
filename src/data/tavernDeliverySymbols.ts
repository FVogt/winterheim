/**
 * Stable delivery-symbol catalog for Mama's Lieferzettel (C4.1).
 * Identifiers are intended for reuse by the later symbol lock.
 */
export const TAVERN_DELIVERY_SYMBOL_IDS = [
  'crescent',
  'heart',
  'star',
  'spade',
  'club',
  'sun',
  'flower',
  'diamond',
] as const;

export type TavernDeliverySymbolId =
  (typeof TAVERN_DELIVERY_SYMBOL_IDS)[number];

export type TavernDeliveryMapping = {
  id: TavernDeliverySymbolId;
  /** Player-facing tavern destination label. */
  destination: string;
  /** Bakery goods delivered to that spot. */
  delivery: string;
};

/** Display order is intentional and unrelated to any future lock solution. */
export const TAVERN_DELIVERY_MAPPINGS: readonly TavernDeliveryMapping[] = [
  { id: 'crescent', destination: 'Kaminablage', delivery: 'Zimtgebäck' },
  { id: 'heart', destination: 'Küchenbereich', delivery: 'Brot' },
  { id: 'star', destination: 'Fensterbank', delivery: 'Vanillekipferl' },
  { id: 'spade', destination: 'Bücherregal', delivery: 'Lebkuchen' },
  { id: 'club', destination: 'Türablage', delivery: 'Butterplätzchen' },
  { id: 'sun', destination: 'Sitzbank', delivery: 'Apfelkuchen' },
  { id: 'flower', destination: 'Fässer', delivery: 'Nussecken' },
  { id: 'diamond', destination: 'Tresen', delivery: 'Christstollen' },
];
