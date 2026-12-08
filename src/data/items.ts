import { publicUrl } from '../assets/publicUrl';

export type ItemId = 'brass-key' | 'crank';

export type ItemDefinition = {
  id: ItemId;
  name: string;
  iconSrc: string;
};

export const ITEMS: Record<ItemId, ItemDefinition> = {
  'brass-key': {
    id: 'brass-key',
    name: 'Messingschlüssel',
    iconSrc: publicUrl('items/brass-key.svg'),
  },
  crank: {
    id: 'crank',
    name: 'Metallene Kurbel',
    iconSrc: publicUrl('items/crank.svg'),
  },
};

export function getItemDefinition(itemId: string): ItemDefinition | undefined {
  if (itemId in ITEMS) {
    return ITEMS[itemId as ItemId];
  }

  return undefined;
}
