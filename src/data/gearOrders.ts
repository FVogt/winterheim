export type GearShaftType = 'Rund' | 'Quadratisch' | 'Sechseckig';
export type GearMaterial = 'Messing' | 'Stahl';

export type GearOrderId =
  | 'W-08'
  | 'W-12'
  | 'W-17'
  | 'W-23'
  | 'W-31'
  | 'W-36'
  | 'W-42'
  | 'W-49'
  | 'W-53'
  | 'W-61';

export type GearOrder = {
  id: GearOrderId;
  teeth: number;
  shaft: GearShaftType;
  material: GearMaterial;
};

export const CORRECT_GEAR_ORDER_ID: GearOrderId = 'W-17';
export type GearOrderDraft = {
  orderId: GearOrderId | null;
  shaftTurns: string;
  sample: GearMaterial | '';
};

export function isCorrectGearOrder(draft: GearOrderDraft): boolean {
  return draft.orderId === CORRECT_GEAR_ORDER_ID &&
    draft.shaftTurns.trim() === '4' &&
    draft.sample === 'Stahl';
}

export const GEAR_ORDERS: readonly GearOrder[] = [
  { id: 'W-08', teeth: 24, shaft: 'Rund', material: 'Messing' },
  { id: 'W-12', teeth: 18, shaft: 'Quadratisch', material: 'Messing' },
  { id: 'W-17', teeth: 24, shaft: 'Quadratisch', material: 'Messing' },
  { id: 'W-23', teeth: 24, shaft: 'Quadratisch', material: 'Stahl' },
  { id: 'W-31', teeth: 24, shaft: 'Quadratisch', material: 'Messing' },
  { id: 'W-36', teeth: 36, shaft: 'Quadratisch', material: 'Messing' },
  { id: 'W-42', teeth: 24, shaft: 'Sechseckig', material: 'Messing' },
  { id: 'W-49', teeth: 12, shaft: 'Quadratisch', material: 'Messing' },
  { id: 'W-53', teeth: 32, shaft: 'Quadratisch', material: 'Messing' },
  { id: 'W-61', teeth: 48, shaft: 'Quadratisch', material: 'Messing' },
];
