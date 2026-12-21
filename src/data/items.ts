import { publicUrl } from '../assets/publicUrl';

export const PRODUCTION_ITEM_IDS = [
  'brass-key',
  'crank',
  'screwdriver',
  'magnet',
  'string',
  'magnet-on-string',
  'letter-half',
  'magnifying-glass',
  'pocket-mirror',
  'dog-leash',
  'dog-treat',
  'dog-toy',
  'gear-w17',
  'family-photo',
  'old-key',
  'second-letter-half',
  'brass-stencil',
  'assembled-letter',
  'glass-slide',
  'friendship-memory',
  'experience-memory',
  'tavern-delivery-list',
  'tavern-floor-plan',
  'metal-fragment',
  'maintenance-key-w03',
  'wooden-heart-left',
  'wooden-heart-right',
  'wooden-heart',
  'emergency-release-crank',
] as const;
export type ProductionItemId = (typeof PRODUCTION_ITEM_IDS)[number];

export const DEV_ITEM_IDS = [
  'sample-magnet',
  'sample-string',
  'wooden-button',
  'cloth-scrap',
  'small-bell',
  'candle-stub',
] as const;
export type DevItemId = (typeof DEV_ITEM_IDS)[number];

export type ItemId = ProductionItemId | DevItemId;

export type ItemDefinition = {
  id: ItemId;
  name: string;
  description: string;
  iconSrc: string;
};

/** Approved personalized family illustration (4:3). Shared by detail, inventory, scene. */
export const FAMILY_PHOTO_IMAGE_SRC = publicUrl('scenes/family-photo.png');
export const SNOW_GLOBE_IMAGE_SRC = publicUrl('items/snow-globe-winterheim.webp');

/** Transparent 512×512 memory sprites — inventory, quick slots, Chapter 5 sockets. */
export const FRIENDSHIP_MEMORY_IMAGE_SRC = publicUrl(
  'items/friendship-memory.png',
);
export const EXPERIENCE_MEMORY_IMAGE_SRC = publicUrl(
  'items/experience-memory.png',
);

/** Magnified engraving plates (1080×720). Presentation only after discovery. */
export const FRIENDSHIP_ENGRAVING_IMAGE_SRC = publicUrl(
  'items/friendship-engraving.webp',
);
export const EXPERIENCE_ENGRAVING_IMAGE_SRC = publicUrl(
  'items/experience-engraving.webp',
);

const PRODUCTION_ITEMS: Record<ProductionItemId, ItemDefinition> = {
  'brass-key': {
    id: 'brass-key',
    name: 'Messingschlüssel',
    description:
      'Ein kleiner, warmer Messingschlüssel. Er wirkt, als gehöre er zu einer Schublade.',
    iconSrc: publicUrl('items/brass-key.svg'),
  },
  crank: {
    id: 'crank',
    name: 'Metallene Kurbel',
    description:
      'Eine schlichte Metallkurbel. An einer kleinen Mechanik könnte sie gut passen.',
    iconSrc: publicUrl('items/crank.svg'),
  },
  screwdriver: {
    id: 'screwdriver',
    name: 'Schraubenzieher',
    description: 'Ein stabiler Schraubenzieher mit einem Holzgriff.',
    iconSrc: publicUrl('items/screwdriver.svg'),
  },
  magnet: {
    id: 'magnet',
    name: 'Magnet',
    description: 'Ein kleiner, aber überraschend kräftiger Magnet.',
    iconSrc: publicUrl('items/magnet.svg'),
  },
  string: {
    id: 'string',
    name: 'Schnur',
    description: 'Ein Stück robuste Paketschnur.',
    iconSrc: publicUrl('items/string.svg'),
  },
  'magnet-on-string': {
    id: 'magnet-on-string',
    name: 'Magnet an Schnur',
    description: 'Der Magnet hängt an einer Schnur und lässt sich hinablassen.',
    iconSrc: publicUrl('items/magnet-on-string.svg'),
  },
  'letter-half': {
    id: 'letter-half',
    name: 'Briefhälfte',
    description:
      'Ein zerrissenes Stück eines Briefes. Der Rest der Nachricht fehlt.',
    iconSrc: publicUrl('items/letter-half.svg'),
  },
  'magnifying-glass': {
    id: 'magnifying-glass',
    name: 'Lupe',
    description:
      'Eine Lupe mit einem Messingrahmen. Damit lassen sich selbst kleinste Details erkennen.',
    iconSrc: publicUrl('items/magnifying-glass.svg'),
  },
  'pocket-mirror': {
    id: 'pocket-mirror',
    name: 'Taschenspiegel',
    description:
      'Ein kleiner aufklappbarer Spiegel mit einem Messingrahmen.',
    iconSrc: publicUrl('items/pocket-mirror.svg'),
  },
  'dog-leash': {
    id: 'dog-leash',
    name: 'Hundeleine',
    description:
      'Eine rote Hundeleine mit einem stabilen Metallverschluss.',
    iconSrc: publicUrl('items/dog-leash.svg'),
  },
  'dog-treat': {
    id: 'dog-treat',
    name: 'Hundeleckerli',
    description:
      'Damit lässt sich Sammy zu so ziemlich allem überreden.',
    iconSrc: publicUrl('items/dog-treat.svg'),
  },
  'dog-toy': {
    id: 'dog-toy',
    name: 'Lieblingsspielzeug',
    description:
      'Ein abgenutztes Hundespielzeug. Es quietscht verdächtig stolz.',
    iconSrc: publicUrl('items/dog-toy.svg'),
  },
  'gear-w17': {
    id: 'gear-w17',
    name: 'Zahnrad W-17',
    description:
      'Das fehlende Zahnrad aus Paket W-17. Unbeschädigt – und endlich gefunden.',
    iconSrc: publicUrl('items/gear-w17.svg'),
  },
  'family-photo': {
    id: 'family-photo',
    name: 'Familienfoto',
    description:
      'Ein wunderschönes Foto deiner Familie. Aber wie ist das denn bitte hier gelandet? Auf der Rückseite des Rahmens entdeckst du eine winzige Gravur.',
    iconSrc: FAMILY_PHOTO_IMAGE_SRC,
  },
  'old-key': {
    id: 'old-key',
    name: 'Alter Schlüssel',
    description:
      'Ein schwerer, verzierter Schlüssel. Wozu er gehört, ist noch unklar.',
    iconSrc: publicUrl('items/old-key.svg'),
  },
  'second-letter-half': {
    id: 'second-letter-half',
    name: 'Zweite Briefhälfte',
    description:
      'Ein Stück eines zerrissenen Briefes. Die ausgefranste Kante könnte zu einem anderen Briefstück passen.',
    iconSrc: publicUrl('items/second-letter-half.svg'),
  },
  'brass-stencil': {
    id: 'brass-stencil',
    name: 'Messingschablone',
    description:
      'Eine quadratische Messingplatte mit fünf Aussparungen. Neben den Öffnungen sind die Buchstaben A bis E eingraviert. An einer Seite befindet sich eine kleine markierte Spitze.',
    iconSrc: publicUrl('items/brass-stencil.svg'),
  },
  'assembled-letter': {
    id: 'assembled-letter',
    name: 'Zusammengesetzter Brief',
    description:
      'Die beiden Briefhälften passen genau zusammen. Ein Teil der Nachricht ist lesbar, der andere wurde offenbar spiegelverkehrt geschrieben.',
    iconSrc: publicUrl('items/assembled-letter.svg'),
  },
  'glass-slide': {
    id: 'glass-slide',
    name: 'Glasbildplatte',
    description:
      'Eine leicht getrübte Glasplatte in einem schmalen Stahlrahmen. Auf dem Glas sind schwach die Umrisse einiger Gebäude zu erkennen. Vielleicht gehört sie zu einem optischen Gerät.',
    iconSrc: publicUrl('items/glass-slide.png'),
  },
  'friendship-memory': {
    id: 'friendship-memory',
    name: 'Zwei kleine Weizengläser',
    description:
      'Zwei kleine Weizengläser auf einem gemeinsamen Holzsockel. Am Sockel befindet sich eine winzige Gravur, die mit bloßem Auge kaum zu erkennen ist.',
    iconSrc: FRIENDSHIP_MEMORY_IMAGE_SRC,
  },
  'experience-memory': {
    id: 'experience-memory',
    name: 'Kleines Abenteuerbuch',
    description:
      'Ein kleines ledergebundenes Buch mit Illustrationen verschiedener gemeinsamer Erlebnisse. Auf dem Einband befindet sich eine winzige Gravur.',
    iconSrc: EXPERIENCE_MEMORY_IMAGE_SRC,
  },
  'tavern-delivery-list': {
    id: 'tavern-delivery-list',
    name: 'Lieferzettel',
    description:
      'Ein alter Lieferzettel aus der Weihnachtsbäckerei. Darauf sind die verschiedenen Ablageorte im Gasthaus und ihre jeweiligen Lieferkennzeichen vermerkt.',
    iconSrc: publicUrl('items/tavern-delivery-list.svg'),
  },
  'tavern-floor-plan': {
    id: 'tavern-floor-plan',
    name: 'Bauplan des Gasthauses',
    description:
      'Ein alter Grundriss des Gasthauses zum letzten Schluck. Die verschiedenen Ablageorte sind sorgfältig eingezeichnet. In einer Ecke befindet sich ein kleiner Kompass.',
    iconSrc: publicUrl('items/tavern-floor-plan.svg'),
  },
  'metal-fragment': {
    id: 'metal-fragment',
    name: 'Metallfragment',
    description:
      'Ein kleines Metallstück aus der Schlüsselaufnahme am äußeren Wartungskasten. Es scheint von einem größeren Gegenstand abgebrochen zu sein.',
    iconSrc: publicUrl('items/metal-fragment.svg'),
  },
  'maintenance-key-w03': {
    id: 'maintenance-key-w03',
    name: 'Wartungsschlüssel W-03',
    description:
      'Ein Wartungsschlüssel mit der Kennzeichnung W-03. Die Spitze ist abgebrochen. Bruder besitzt diesen Schlüssel; er half damals beim Aufbau des Glockenturms.',
    iconSrc: publicUrl('items/maintenance-key-w03.svg'),
  },
  'wooden-heart-left': {
    id: 'wooden-heart-left',
    name: 'Linke Herzhälfte',
    description:
      'Ein kleines Holzstück. Die Form erinnert an eine Hälfte eines Herzens.',
    iconSrc: publicUrl('items/wooden-heart-left.svg'),
  },
  'wooden-heart-right': {
    id: 'wooden-heart-right',
    name: 'Rechte Herzhälfte',
    description:
      'Ein kleines Holzstück. Die Form erinnert an eine Hälfte eines Herzens.',
    iconSrc: publicUrl('items/wooden-heart-right.svg'),
  },
  'wooden-heart': {
    id: 'wooden-heart',
    name: 'Zusammengesetztes Holzherz',
    description:
      'Beide Holzhälften passen genau zusammen. Über die Naht zieht sich eine winzige Gravur, die mit bloßem Auge kaum zu lesen ist.',
    iconSrc: publicUrl('items/wooden-heart.svg'),
  },
  'emergency-release-crank': {
    id: 'emergency-release-crank',
    name: 'Entriegelungskurbel',
    description:
      'Eine spezielle Kurbel für die mechanische Notentriegelung am äußeren Wartungskasten. Sie ist weder die Hüttenkurbel noch der Wartungsschlüssel W-03.',
    iconSrc: publicUrl('items/emergency-release-crank.svg'),
  },
};

/** Development-only sample items for inventory and combination checks. */
const DEV_ITEMS: Record<DevItemId, ItemDefinition> = {
  'sample-magnet': {
    id: 'sample-magnet',
    name: 'Test-Magnet',
    description: 'Ein kleiner Hufeisenmagnet. Nur für Entwicklungstests.',
    iconSrc: publicUrl('items/sample-magnet.svg'),
  },
  'sample-string': {
    id: 'sample-string',
    name: 'Test-Schnur',
    description: 'Eine kurze Test-Schnur. Nur für Entwicklungstests.',
    iconSrc: publicUrl('items/string.svg'),
  },
  'wooden-button': {
    id: 'wooden-button',
    name: 'Holzknopf',
    description: 'Ein abgerundeter Holzknopf mit zwei Löchern.',
    iconSrc: publicUrl('items/wooden-button.svg'),
  },
  'cloth-scrap': {
    id: 'cloth-scrap',
    name: 'Stoffrest',
    description: 'Ein weiches Stück Stoff, etwas ausgefranst an den Rändern.',
    iconSrc: publicUrl('items/cloth-scrap.svg'),
  },
  'small-bell': {
    id: 'small-bell',
    name: 'Glöckchen',
    description: 'Ein winziges Metallglöckchen. Es klingt hell und klar.',
    iconSrc: publicUrl('items/small-bell.svg'),
  },
  'candle-stub': {
    id: 'candle-stub',
    name: 'Kerzenstummel',
    description: 'Ein kurzer Kerzenstummel mit rußiger Dochtspitze.',
    iconSrc: publicUrl('items/candle-stub.svg'),
  },
};

export const ITEMS: Record<ProductionItemId, ItemDefinition> = PRODUCTION_ITEMS;

/** Magnets usable for workshop material tests. */
export function isUsableMagnetItem(itemId: string | null | undefined): boolean {
  return itemId === 'magnet' || itemId === 'magnet-on-string';
}

export function isProductionItemId(value: unknown): value is ProductionItemId {
  return (
    typeof value === 'string' &&
    (PRODUCTION_ITEM_IDS as readonly string[]).includes(value)
  );
}

export function isDevItemId(value: unknown): value is DevItemId {
  return (
    typeof value === 'string' &&
    (DEV_ITEM_IDS as readonly string[]).includes(value)
  );
}

/** True for item IDs that are valid in the current build. */
export function isItemId(value: unknown): value is ItemId {
  if (isProductionItemId(value)) {
    return true;
  }

  return import.meta.env.DEV && isDevItemId(value);
}

/** Item IDs allowed to remain in persisted saves outside development. */
export function isPersistedItemId(value: unknown): value is ProductionItemId {
  return isProductionItemId(value);
}

export function getItemDefinition(itemId: string): ItemDefinition | undefined {
  if (isProductionItemId(itemId)) {
    return PRODUCTION_ITEMS[itemId];
  }

  if (import.meta.env.DEV && isDevItemId(itemId)) {
    return DEV_ITEMS[itemId];
  }

  return undefined;
}

export function getDevSampleItemIds(): DevItemId[] {
  if (!import.meta.env.DEV) {
    return [];
  }

  return [...DEV_ITEM_IDS];
}
