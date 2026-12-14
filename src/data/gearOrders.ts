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
export const CANCELLED_GEAR_ORDER_ID: GearOrderId = 'W-31';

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

export function getGearOrder(orderId: string): GearOrder | undefined {
  return GEAR_ORDERS.find((order) => order.id === orderId);
}

export function getGearOrderFeedback(orderId: GearOrderId): string {
  if (orderId === CORRECT_GEAR_ORDER_ID) {
    return 'Genau das! W-17 muss es sein. Das Paket sollte längst im Postamt angekommen sein.';
  }

  if (orderId === CANCELLED_GEAR_ORDER_ID) {
    return 'W-31? Schau noch einmal in die Storno-Unterlagen. Die Auslieferung fällt aus.';
  }

  const order = getGearOrder(orderId);
  if (!order) {
    return 'Das scheint nicht die passende Bestellung zu sein.';
  }

  if (order.material === 'Stahl') {
    return 'Stahl in der Nähe von Magneten? Da knirscht bei mir schon der Ordnungssinn.';
  }

  if (order.shaft !== 'Quadratisch') {
    return 'Die Wellenform passt nicht zur quadratischen Aufnahme.';
  }

  if (order.teeth !== 24) {
    return 'Die Zähnezahl stimmt nicht zum gewünschten Übersetzungsverhältnis.';
  }

  return 'Nah dran, aber noch nicht die richtige Bestellung.';
}
