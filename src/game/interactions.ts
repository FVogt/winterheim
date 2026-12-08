import { getCharacterPlacementById } from '../data/characterPlacements';
import type { Scene } from '../data/types';
import type { GameProgress } from './types';

export const DEFAULT_INSPECTION_TEXT =
  'Tippe auf etwas in der Szene, um genauer hinzusehen.';

export const INCORRECT_ITEM_TEXT = 'Das scheint hier nicht zu funktionieren.';

export const DOOR_CODE = '472';

export type InspectionActionId =
  | 'take-brass-key'
  | 'read-letter'
  | 'read-puzzle-note'
  | 'read-route-note'
  | 'examine-chest-lock'
  | 'view-open-chest'
  | 'take-crank'
  | 'view-village'
  | 'examine-door-lock'
  | 'leave-cabin'
  | 'enter-bakery'
  | 'talk-to-mama';

export type InspectionAction = {
  id: InspectionActionId;
  label: string;
};

export type HotspotResult = {
  message: string;
  action: InspectionAction | null;
  progress: GameProgress;
  selectedItemId: string | null;
  openOverlay?: 'village-detail' | null;
};

function getFallbackText(scene: Scene, hotspotId: string): string {
  const hotspotText = scene.hotspots.find(
    (hotspot) => hotspot.id === hotspotId,
  )?.inspectionText;

  if (hotspotText) {
    return hotspotText;
  }

  const placementText = getCharacterPlacementById(
    scene.id,
    hotspotId,
  )?.inspectionText;

  return placementText ?? DEFAULT_INSPECTION_TEXT;
}

function withUniqueItem(
  inventory: GameProgress['inventory'],
  itemId: GameProgress['inventory'][number],
): GameProgress['inventory'] {
  if (inventory.includes(itemId)) {
    return inventory;
  }

  return [...inventory, itemId];
}

export function resolveHotspotActivation(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (scene.id === 'village-square') {
    if (selectedItemId) {
      return {
        message: INCORRECT_ITEM_TEXT,
        action: null,
        selectedItemId,
        progress,
      };
    }

    if (hotspotId === 'bakery' && progress.flags.bakeryUnlocked) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: {
          id: 'enter-bakery',
          label: 'Bäckerei betreten',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (scene.id === 'bakery') {
    if (selectedItemId) {
      return {
        message: INCORRECT_ITEM_TEXT,
        action: null,
        selectedItemId,
        progress,
      };
    }

    if (hotspotId === 'mama') {
      return {
        message: getFallbackText(scene, hotspotId),
        action: {
          id: 'talk-to-mama',
          label: 'Mit Mama sprechen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (scene.id !== 'start-cabin') {
    if (selectedItemId) {
      return {
        message: INCORRECT_ITEM_TEXT,
        action: null,
        selectedItemId,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (selectedItemId) {
    if (
      selectedItemId === 'brass-key' &&
      hotspotId === 'desk' &&
      !progress.flags.deskUnlocked &&
      progress.inventory.includes('brass-key')
    ) {
      return {
        message:
          'Der Schlüssel passt! In der Schublade liegt ein handgeschriebener Rätselzettel.',
        action: {
          id: 'read-puzzle-note',
          label: 'Rätselzettel lesen',
        },
        selectedItemId: null,
        progress: {
          ...progress,
          inventory: progress.inventory.filter((itemId) => itemId !== 'brass-key'),
          flags: {
            ...progress.flags,
            deskUnlocked: true,
          },
        },
      };
    }

    if (
      selectedItemId === 'crank' &&
      hotspotId === 'miniature-village' &&
      !progress.flags.villageActivated &&
      progress.inventory.includes('crank')
    ) {
      return {
        message:
          'Ein leises Surren ertönt. Die kleinen Häuser leuchten auf und Zahlen werden sichtbar.',
        action: {
          id: 'view-village',
          label: 'Modell ansehen',
        },
        selectedItemId: null,
        openOverlay: 'village-detail',
        progress: {
          ...progress,
          inventory: progress.inventory.filter((itemId) => itemId !== 'crank'),
          flags: {
            ...progress.flags,
            villageActivated: true,
          },
        },
      };
    }

    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'letter') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'read-letter',
        label: 'Brief lesen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'winter-coat') {
    if (!progress.flags.brassKeyTaken) {
      return {
        message:
          'In einer Jackentasche findest du einen kleinen Messingschlüssel.',
        action: {
          id: 'take-brass-key',
          label: 'Schlüssel aufnehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'In den Taschen befindet sich nichts mehr.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'desk') {
    if (progress.flags.deskUnlocked) {
      return {
        message: 'In der geöffneten Schublade liegt ein Rätselzettel.',
        action: {
          id: 'read-puzzle-note',
          label: 'Rätselzettel lesen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Die Schublade ist verschlossen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'wooden-chest') {
    if (!progress.flags.chestSolved) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: {
          id: 'examine-chest-lock',
          label: 'Schloss untersuchen',
        },
        selectedItemId: null,
        progress,
      };
    }

    if (!progress.flags.crankTaken) {
      return {
        message:
          'Die Truhe steht offen. Darin liegen eine metallene Kurbel und ein Zettel.',
        action: {
          id: 'view-open-chest',
          label: 'Truhe ansehen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'In der offenen Truhe liegt ein Zettel: „Der Weg nach draußen“.',
      action: {
        id: 'view-open-chest',
        label: 'Truhe ansehen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'miniature-village') {
    if (progress.flags.villageActivated) {
      return {
        message:
          'Das Modell glüht sanft. An den Häusern sind Zahlen zu erkennen.',
        action: {
          id: 'view-village',
          label: 'Modell ansehen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'door') {
    if (progress.flags.doorUnlocked) {
      return {
        message: 'Die Tür ist geöffnet.',
        action: {
          id: 'leave-cabin',
          label: 'Hütte verlassen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'examine-door-lock',
        label: 'Zahlenschloss untersuchen',
      },
      selectedItemId: null,
      progress,
    };
  }

  return {
    message: getFallbackText(scene, hotspotId),
    action: null,
    selectedItemId: null,
    progress,
  };
}

export function takeBrassKey(progress: GameProgress): GameProgress {
  if (progress.flags.brassKeyTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'brass-key'),
    flags: {
      ...progress.flags,
      brassKeyTaken: true,
    },
  };
}

export function takeCrank(progress: GameProgress): GameProgress {
  if (progress.flags.crankTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'crank'),
    flags: {
      ...progress.flags,
      crankTaken: true,
    },
  };
}

export function markChestSolved(progress: GameProgress): GameProgress {
  if (progress.flags.chestSolved) {
    return progress;
  }

  return {
    ...progress,
    flags: {
      ...progress.flags,
      chestSolved: true,
    },
  };
}

export function markDoorUnlocked(progress: GameProgress): GameProgress {
  if (progress.flags.doorUnlocked) {
    return progress;
  }

  return {
    ...progress,
    flags: {
      ...progress.flags,
      doorUnlocked: true,
    },
  };
}

export function leaveCabinToVillage(progress: GameProgress): GameProgress {
  return {
    ...progress,
    sceneId: 'village-square',
    chapter: 1,
    flags: {
      ...progress.flags,
      cabinCompleted: true,
      bakeryUnlocked: true,
    },
  };
}

export function goToScene(
  progress: GameProgress,
  sceneId: 'start-cabin' | 'village-square' | 'bakery',
): GameProgress {
  return {
    ...progress,
    sceneId,
  };
}
