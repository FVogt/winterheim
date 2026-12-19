import { getCharacterPlacementById } from '../data/characterPlacements';
import { isItemId, isUsableMagnetItem, type ItemId } from '../data/items';
import type { StorySequenceId } from '../data/storySequences';
import type { Scene } from '../data/types';
import { applyItemUse, withUniqueItem } from './inventory';
import { applyDiplomaInscriptionDiscovery } from './investigationDiscovery';
import { mergeInvestigationEvidence } from '../data/investigationEvidence';
import {
  SPANNER_INSPECTION_TEXT,
  W03_INSPECTION_TEXT,
} from '../data/fractureGeometry';
import { getChristmasClockMechanismInspection } from '../data/christmasClock';
import {
  canLeaveWinterheim,
  SNOW_GLOBE_INSPECTION,
} from '../data/departure';
import {
  CLOCK_TOWER_AFTER_MIDNIGHT,
  isPostMidnightTravelLocked,
} from '../data/midnight';
import type { GameProgress } from './types';
import type { SceneId } from '../data/scenes';

export const DEFAULT_INSPECTION_TEXT =
  'Tippe auf etwas in der Szene, um genauer hinzusehen.';

export const INCORRECT_ITEM_TEXT = 'Das scheint hier nicht zu funktionieren.';

export const DOOR_CODE = '472';

export const BELL_TAP_MESSAGES = [
  'Ding. Die Klingel klingt klar und freundlich.',
  'Ding-ding. Schwester wirft dir einen Blick zu – noch höflich.',
  'Diiing. „Wir haben dich gehört. Mehrfach.“',
  'DIING. Die Klingel klingt inzwischen eher nach Protest.',
  '…Die Klingel bleibt stumm. Irgendwer hat sie aus Mitleid abgeschaltet. Mentales Mitleid.',
] as const;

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
  | 'talk-to-mama'
  | 'talk-to-papa'
  | 'talk-to-schwester'
  | 'view-blueprint'
  | 'read-notebook'
  | 'take-screwdriver'
  | 'take-workshop-magnet'
  | 'view-order-archive'
  | 'read-cancellation'
  | 'view-pickup-ledger'
  | 'view-letter-tray'
  | 'read-leftover-note'
  | 'read-shipping-record'
  | 'take-package-string'
  | 'take-letter-half'
  | 'talk-to-detective'
  | 'talk-to-bruder'
  | 'talk-to-wirt'
  | 'talk-to-koechin'
  | 'talk-to-beste-freundin'
  | 'talk-to-freund'
  | 'take-magnifying-glass'
  | 'take-pocket-mirror'
  | 'take-dog-leash'
  | 'read-detective-notebook'
  | 'read-detective-village-map'
  | 'view-footprint-detail'
  | 'view-shoe-sole-detail'
  | 'view-paw-trail-detail'
  | 'view-paw-reference-detail'
  | 'open-route-reconstruction'
  | 'read-delivery-blockage'
  | 'read-fountain-ribbon-note'
  | 'read-holzweg-fragment'
  | 'view-direction-clue'
  | 'take-dog-toy'
  | 'take-gear-w17'
  | 'take-family-photo'
  | 'take-hideout-key'
  | 'open-filing-cabinet'
  | 'take-second-letter-half'
  | 'take-brass-stencil'
  | 'examine-bookshelf-side'
  | 'examine-tavern-symbol-lock'
  | 'enter-preparation-room'
  | 'return-to-tavern'
  | 'examine-contact-plates'
  | 'read-winterheim-message'
  | 'open-preparation-drawer'
  | 'view-workshop-records'
  | 'view-post-records'
  | 'view-cafe-records'
  | 'view-gym-records'
  | 'examine-diploma-inscription'
  | 'take-maintenance-key-w03'
  | 'take-wooden-heart-right'
  | 'enter-clock-tower'
  | 'examine-maintenance-box'
  | 'examine-christmas-clock'
  | 'view-clock-tower-notes'
  | 'leave-winterheim'
  | 'return-to-village-square';

export type InspectionAction = {
  id: InspectionActionId;
  label: string;
};

export type HotspotOverlayId =
  | 'village-detail'
  | 'blueprint'
  | 'order-archive'
  | 'pickup-ledger'
  | 'letter-tray'
  | 'footprint-detail'
  | 'shoe-sole-detail'
  | 'paw-trail-detail'
  | 'paw-reference-detail'
  | 'route-reconstruction'
  | 'photo-frame-detail'
  | 'filing-cabinet-detail'
  | 'bookshelf-side-detail'
  | 'maintenance-box'
  | 'christmas-clock'
  | 'investigation-folder-workshop'
  | 'investigation-folder-post'
  | 'investigation-folder-cafe'
  | 'investigation-folder-gym'
  | null;

export type HotspotResult = {
  message: string;
  action: InspectionAction | null;
  /** Optional second contextual action (e.g. enter passage + examine lock). */
  secondaryAction?: InspectionAction | null;
  progress: GameProgress;
  selectedItemId: string | null;
  openOverlay?: HotspotOverlayId;
  /** Starts a scripted multi-line conversation after the hotspot resolves. */
  openStorySequence?: StorySequenceId;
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

function resolveWorkshopHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  const selectedMagnetId: ItemId | null =
    selectedItemId &&
    isUsableMagnetItem(selectedItemId) &&
    isItemId(selectedItemId) &&
    progress.inventory.includes(selectedItemId)
      ? selectedItemId
      : null;

  if (selectedMagnetId) {
    if (hotspotId === 'brass-sample') {
      return {
        message: 'Der Magnet zeigt keine Reaktion.',
        action: null,
        selectedItemId: selectedMagnetId,
        progress: progress.flags.observedBrassNotMagnetic
          ? progress
          : applyItemUse(progress, selectedMagnetId, {
              consume: false,
              flags: { observedBrassNotMagnetic: true },
            }),
      };
    }

    if (hotspotId === 'steel-sample') {
      return {
        message: 'Der Magnet haftet sofort an der Probe.',
        action: null,
        selectedItemId: selectedMagnetId,
        progress: progress.flags.observedSteelMagnetic
          ? progress
          : applyItemUse(progress, selectedMagnetId, {
              consume: false,
              flags: { observedSteelMagnetic: true },
            }),
      };
    }
  }

  if (selectedItemId === 'screwdriver' && hotspotId === 'diagnostic-mechanism') {
    return {
      message: progress.flags.gearHandedToPapa
        ? 'Papa hat das Zahnrad bereits geprüft. Am Turm selbst ändert das noch nichts.'
        : 'Noch nicht. Zuerst brauchen wir das passende Zahnrad – sonst verschiebe ich nur das Problem.',
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (
    selectedItemId === 'gear-w17' &&
    hotspotId === 'papa' &&
    progress.inventory.includes('gear-w17')
  ) {
    if (progress.flags.gearHandedToPapa) {
      return {
        message:
          'Das Zahnrad hast du Papa bereits gegeben. Es steckt in seinem Prüfmechanismus.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Du reichst Papa das Zahnrad W-17.',
      action: null,
      selectedItemId: null,
      openStorySequence: 'gear-handover',
      progress: applyItemUse(progress, 'gear-w17', {
        consume: true,
        flags: {
          gearHandedToPapa: true,
        },
      }),
    };
  }

  if (
    selectedItemId === 'family-photo' &&
    hotspotId === 'papa' &&
    progress.inventory.includes('family-photo')
  ) {
    if (progress.flags.photoShownToPapa) {
      return {
        message:
          'Papa hat das Foto bereits gesehen. „Heb es gut auf“, hatte er gesagt.',
        action: null,
        selectedItemId: 'family-photo',
        progress,
      };
    }

    if (!progress.flags.gearHandedToPapa) {
      return {
        message:
          'Papa mustert den Rahmen nur kurz. „Später. Zuerst das Zahnrad – Ordnung vor Geheimnissen.“',
        action: null,
        selectedItemId: 'family-photo',
        progress,
      };
    }

    if (!progress.flags.discoveredPhotoEngraving) {
      return {
        message:
          'Papa wirft einen Blick darauf. „Sieht aus wie ein ganz normales Bild. Oder? Schau es dir noch einmal genauer an.“',
        action: null,
        selectedItemId: 'family-photo',
        progress,
      };
    }

    return {
      message: 'Du zeigst Papa das Familienfoto.',
      action: null,
      selectedItemId: 'family-photo',
      openStorySequence: 'photo-to-papa',
      progress,
    };
  }

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'papa') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-papa',
        label: 'Mit Papa sprechen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'diagnostic-mechanism') {
    return {
      message: progress.flags.gearHandedToPapa
        ? 'Im Prüfmechanismus sitzt jetzt Zahnrad W-17. Papa hat bestätigt: Es passt – und erklärt trotzdem nicht alles.'
        : progress.flags.gearOrderSolved
          ? 'Der Diagnosemechanismus wartet auf das bestellte Zahnrad aus dem Postamt.'
          : getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'technical-blueprint') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'view-blueprint',
        label: 'Bauplan ansehen',
      },
      selectedItemId: null,
      progress: {
        ...progress,
        flags: {
          ...progress.flags,
          readBlueprint: true,
        },
      },
    };
  }

  if (hotspotId === 'clockmaker-notebook') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'read-notebook',
        label: 'Notizbuch lesen',
      },
      selectedItemId: null,
      progress: {
        ...progress,
        flags: {
          ...progress.flags,
          readNotebook: true,
        },
      },
    };
  }

  if (hotspotId === 'workshop-screwdriver') {
    if (!progress.flags.screwdriverTaken) {
      return {
        message: 'Ein stabiler Schraubenzieher mit einem Holzgriff.',
        action: {
          id: 'take-screwdriver',
          label: 'Schraubenzieher nehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Hier lag der Schraubenzieher. Du hast ihn bereits aufgenommen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'workshop-damaged-spanner') {
    const nextEvidence = mergeInvestigationEvidence(
      progress.investigationEvidence,
      [{ id: 'v4', source: 'Werkzeuginspektion' }],
    );

    return {
      message: SPANNER_INSPECTION_TEXT,
      action: null,
      selectedItemId: null,
      progress:
        nextEvidence === progress.investigationEvidence
          ? progress
          : { ...progress, investigationEvidence: nextEvidence },
    };
  }

  if (hotspotId === 'workshop-magnet') {
    if (!progress.flags.workshopMagnetTaken) {
      return {
        message: 'Ein kleiner, aber überraschend kräftiger Magnet.',
        action: {
          id: 'take-workshop-magnet',
          label: 'Magnet nehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Hier lag der Magnet. Du hast ihn bereits aufgenommen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'brass-sample' || hotspotId === 'steel-sample') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'order-archive') {
    return {
      message: progress.flags.investigationStarted
        ? 'Ein Ordner mit Bestellungen – und darunter zusätzliche Unterlagen zur Weihnachtsuhr.'
        : getFallbackText(scene, hotspotId),
      action: {
        id: 'view-order-archive',
        label: 'Bestellungen ansehen',
      },
      secondaryAction: progress.flags.investigationStarted
        ? {
            id: 'view-workshop-records',
            label: 'Uhrunterlagen lesen',
          }
        : null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'cancellation-document') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'read-cancellation',
        label: 'Storno lesen',
      },
      selectedItemId: null,
      progress: {
        ...progress,
        flags: {
          ...progress.flags,
          readCancellation: true,
        },
      },
    };
  }

  if (hotspotId === 'drink' || hotspotId === 'old-clocks') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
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

function resolvePostOfficeHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
  bellTapCount: number;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId, bellTapCount } = options;

  if (
    selectedItemId === 'family-photo' &&
    hotspotId === 'schwester' &&
    progress.inventory.includes('family-photo')
  ) {
    if (progress.flags.photoShownToSchwester) {
      return {
        message:
          'Deine Schwester hat das Foto schon gesehen. Die Spur führt weiter zur zerrissenen Nachricht.',
        action: null,
        selectedItemId: 'family-photo',
        progress,
      };
    }

    if (!progress.flags.chapter2TransitionSeen) {
      return {
        message:
          'Deine Schwester wirft nur einen kurzen Blick darauf. „Später. Gerade stapeln sich die Pakete.“',
        action: null,
        selectedItemId: 'family-photo',
        progress,
      };
    }

    // Narrator handoff plays once inside photo-to-schwester; avoid duplicating it here.
    return {
      message: '',
      action: null,
      selectedItemId: 'family-photo',
      openStorySequence: 'photo-to-schwester',
      progress,
    };
  }

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'schwester') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-schwester',
        label: 'Mit Schwester sprechen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'pickup-ledger') {
    return {
      message: progress.flags.pickupListSolved
        ? 'Die Abholliste ist geklärt. W-17 holte der Meisterdetektiv ab.'
        : getFallbackText(scene, hotspotId),
      action: {
        id: 'view-pickup-ledger',
        label: progress.flags.pickupListSolved
          ? 'Liste erneut ansehen'
          : 'Abholliste öffnen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'letter-tray') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'view-letter-tray',
        label: 'Ablage durchsehen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'notice-board') {
    if (progress.flags.packageDeductionSolved) {
      return {
        message:
          'Am Brett hängt ein Lieferhinweis der Post. Der Ton klingt nach Schneechaos.',
        action: {
          id: 'read-delivery-blockage',
          label: 'Lieferhinweis lesen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'read-leftover-note',
        label: 'Zettel lesen',
      },
      selectedItemId: null,
      progress: {
        ...progress,
        flags: {
          ...progress.flags,
          readLeftoverNote: true,
        },
      },
    };
  }

  if (hotspotId === 'mail-sorting') {
    return {
      message: progress.flags.investigationStarted
        ? 'In den Sortierfächern steckt auch ein Ablageordner mit Aufzeichnungen vom Abend des Lichtblitzes.'
        : getFallbackText(scene, hotspotId),
      action: {
        id: 'read-shipping-record',
        label: 'Versandvermerk lesen',
      },
      secondaryAction: progress.flags.investigationStarted
        ? {
            id: 'view-post-records',
            label: 'Ablageordner öffnen',
          }
        : null,
      selectedItemId: null,
      progress: {
        ...progress,
        flags: {
          ...progress.flags,
          readShippingRecord: true,
        },
      },
    };
  }

  if (hotspotId === 'string-spool') {
    if (!progress.flags.packageStringTaken) {
      return {
        message: 'Ein Stück robuste Paketschnur. Könnte sich noch als nützlich erweisen.',
        action: {
          id: 'take-package-string',
          label: 'Schnur nehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Die Rolle ist noch da, aber du hast bereits ein Stück Schnur genommen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'torn-letter') {
    if (!progress.flags.letterHalfTaken) {
      return {
        message:
          'Ein zerrissenes Stück eines Briefes. Der Rest der Nachricht fehlt.',
        action: {
          id: 'take-letter-half',
          label: 'Briefhälfte nehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Hier lag die Briefhälfte. Du hast sie bereits aufgenommen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'service-bell') {
    const index = Math.min(bellTapCount, BELL_TAP_MESSAGES.length - 1);
    return {
      message: BELL_TAP_MESSAGES[index],
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'postal-trunk') {
    if (!progress.flags.investigationStarted) {
      return {
        message:
          'Eine offene Fundkiste neben dem Tresen. Darin liegen ein paar vergessene Kleinteile.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    if (progress.flags.rightHeartHalfTaken) {
      return {
        message:
          'In der Fundkiste liegen nur noch belanglose Kleinteile. Das Holzstück hast du bereits mitgenommen.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message:
        'In der Fundkiste liegt ein kleines Holzstück. Die Form erinnert an eine Hälfte eines Herzens. Deine Schwester hat es nach dem Lichtblitz hier abgelegt.',
      action: {
        id: 'take-wooden-heart-right',
        label: 'Holzstück nehmen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'postal-scale' || hotspotId === 'wall-map') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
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

export function resolveHotspotActivation(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
  bellTapCount?: number;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (scene.id === 'clockmaker-workshop') {
    return resolveWorkshopHotspot(options);
  }

  if (scene.id === 'post-office') {
    return resolvePostOfficeHotspot({
      ...options,
      bellTapCount: options.bellTapCount ?? 0,
    });
  }

  if (scene.id === 'detective-office') {
    return resolveDetectiveOfficeHotspot(options);
  }

  if (scene.id === 'gym') {
    return resolveGymHotspot(options);
  }

  if (scene.id === 'wood-storage') {
    return resolveWoodStorageHotspot(options);
  }

  if (scene.id === 'tavern') {
    return resolveTavernHotspot(options);
  }

  if (scene.id === 'preparation-room') {
    return resolvePreparationRoomHotspot(options);
  }

  if (scene.id === 'clock-tower') {
    return resolveClockTowerHotspot(options);
  }

  if (scene.id === 'cafe') {
    return resolveCafeHotspot(options);
  }

  if (scene.id === 'village-square') {
    if (hotspotId === 'notice-board') {
      const hideoutKnown =
        progress.flags.routeReconstructionSolved ||
        progress.flags.discoveredHolzlagerDestination;

      if (hideoutKnown && !progress.flags.dogToyTaken) {
        return {
          message:
            'Das ist doch Sammys Lieblingsspielzeug! Komisch, dass er das freiwillig irgendwo liegen lässt.',
          action: {
            id: 'take-dog-toy',
            label: 'Spielzeug nehmen',
          },
          selectedItemId: null,
          progress,
        };
      }

      if (hideoutKnown && progress.flags.dogToyTaken) {
        return {
          message:
            'Unter der Bank ist nur noch eine Mulde im Schnee. Das Spielzeug hast du bereits mitgenommen.',
          action: null,
          selectedItemId: null,
          progress,
        };
      }
    }

    if (hotspotId === 'clock-tower') {
      const chapter5Active =
        progress.chapter >= 5 && progress.flags.chapter4TransitionSeen;

      if (
        selectedItemId === 'screwdriver' &&
        progress.inventory.includes('screwdriver') &&
        progress.flags.investigationStarted &&
        !progress.flags.maintenanceBoxOpened
      ) {
        return {
          message:
            'Die Schrauben geben nach. Die Abdeckung lässt sich öffnen und gibt den Blick auf den Mechanismus frei.',
          action: null,
          selectedItemId: null,
          openOverlay: 'maintenance-box',
          progress: applyItemUse(progress, 'screwdriver', {
            consume: false,
            flags: { maintenanceBoxOpened: true },
          }),
        };
      }

      // Preserve emergency-release crank selection so the player can apply it
      // to the Notentriegelung target inside the already-open maintenance box.
      if (
        selectedItemId === 'emergency-release-crank' &&
        progress.inventory.includes('emergency-release-crank') &&
        progress.flags.maintenanceBoxOpened
      ) {
        return {
          message: progress.flags.emergencyReleaseActivated
            ? 'Der äußere Wartungskasten am Glockenturm steht offen.'
            : 'Der äußere Wartungskasten steht offen. Die Entriegelungskurbel passt an den Notmechanismus.',
          action: null,
          selectedItemId: 'emergency-release-crank',
          openOverlay: 'maintenance-box',
          progress,
        };
      }

      if (selectedItemId) {
        return {
          message: INCORRECT_ITEM_TEXT,
          action: null,
          selectedItemId,
          progress,
        };
      }

      // Chapter 5: enter interior; keep exterior maintenance box via secondary action.
      if (chapter5Active) {
        return {
          message: progress.flags.clockTowerEntered
            ? 'Die Turmtür steht offen. Du kannst den Glockenturm betreten.'
            : 'Die Verriegelung der schweren Holztür hat sich gelöst. Du kannst den Glockenturm betreten.',
          action: {
            id: 'enter-clock-tower',
            label: 'Glockenturm betreten',
          },
          secondaryAction: progress.flags.investigationStarted
            ? {
                id: 'examine-maintenance-box',
                label: 'Wartungskasten untersuchen',
              }
            : null,
          selectedItemId: null,
          progress,
        };
      }

      if (progress.flags.investigationStarted) {
        return {
          message: progress.flags.maintenanceBoxOpened
            ? 'Der äußere Wartungskasten am Glockenturm steht offen.'
            : 'Am Fuß des Glockenturms sitzt ein äußerer Wartungskasten. Die Metallabdeckung ist fest verschraubt.',
          action: null,
          selectedItemId: null,
          openOverlay: 'maintenance-box',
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

    if (hotspotId === 'theft-snow-tracks') {
      // Defense in depth: hotspot is also gated via isVisible (Ch1 hidden).
      if (!progress.flags.chapter1TransitionSeen) {
        return {
          message: DEFAULT_INSPECTION_TEXT,
          action: null,
          selectedItemId: null,
          progress,
        };
      }

      const packageKnown = progress.flags.learnedMissingPackageStory;
      const message = packageKnown
        ? 'Im Schnee vor dem Zaun erkennst du eine Spur. Kleine Pfotenabdrücke führen von der Stelle weg, an der das Paket gelegen haben soll.'
        : getFallbackText(scene, hotspotId);

      return {
        message,
        action: {
          id: 'view-paw-trail-detail',
          label: 'Spuren genauer ansehen',
        },
        selectedItemId: null,
        progress: progress.flags.discoveredTrailPawPrints
          ? progress
          : {
              ...progress,
              flags: {
                ...progress.flags,
                discoveredTrailPawPrints: true,
              },
            },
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

    if (hotspotId === 'bakery-paw-prints') {
      // Defense in depth: hotspot is also gated via isVisible (Ch1 hidden).
      if (!progress.flags.chapter1TransitionSeen) {
        return {
          message: DEFAULT_INSPECTION_TEXT,
          action: null,
          selectedItemId: null,
          progress,
        };
      }

      return {
        message: getFallbackText(scene, hotspotId),
        action: {
          id: 'view-paw-reference-detail',
          label: 'Abdrücke genauer ansehen',
        },
        selectedItemId: null,
        progress: progress.flags.observedBakeryPawPrints
          ? progress
          : {
              ...progress,
              flags: {
                ...progress.flags,
                observedBakeryPawPrints: true,
              },
            },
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
        progress: applyItemUse(progress, 'brass-key', {
          consume: true,
          flags: { deskUnlocked: true },
        }),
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
        progress: applyItemUse(progress, 'crank', {
          consume: true,
          flags: { villageActivated: true },
        }),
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
          'In der Truhe liegt eine kleine Metallkurbel mit einem Holzgriff. Ob die wohl irgendwo hineinpasst?',
        action: {
          id: 'take-crank',
          label: 'Kurbel nehmen',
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

export function takeScrewdriver(progress: GameProgress): GameProgress {
  if (progress.flags.screwdriverTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'screwdriver'),
    flags: {
      ...progress.flags,
      screwdriverTaken: true,
    },
  };
}

export function takeWorkshopMagnet(progress: GameProgress): GameProgress {
  if (progress.flags.workshopMagnetTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'magnet'),
    flags: {
      ...progress.flags,
      workshopMagnetTaken: true,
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
  sceneId: SceneId,
): GameProgress {
  if (sceneId === 'wood-storage' && !progress.flags.enteredWoodStorage) {
    return {
      ...progress,
      sceneId,
      flags: {
        ...progress.flags,
        enteredWoodStorage: true,
      },
    };
  }

  if (sceneId === 'preparation-room' && !progress.flags.preparationRoomEntered) {
    return {
      ...progress,
      sceneId,
      flags: {
        ...progress.flags,
        preparationRoomEntered: true,
      },
    };
  }

  if (sceneId === 'clock-tower' && !progress.flags.clockTowerEntered) {
    return {
      ...progress,
      sceneId,
      flags: {
        ...progress.flags,
        clockTowerEntered: true,
      },
    };
  }

  return {
    ...progress,
    sceneId,
  };
}

export function markGearOrderSolved(progress: GameProgress): GameProgress {
  if (progress.flags.gearOrderSolved) {
    return progress;
  }

  return {
    ...progress,
    flags: {
      ...progress.flags,
      gearOrderSolved: true,
      learnedPackageAtPostOffice: true,
    },
  };
}

export function takePackageString(progress: GameProgress): GameProgress {
  if (progress.flags.packageStringTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'string'),
    flags: {
      ...progress.flags,
      packageStringTaken: true,
    },
  };
}

export function takeLetterHalf(progress: GameProgress): GameProgress {
  if (progress.flags.letterHalfTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'letter-half'),
    flags: {
      ...progress.flags,
      letterHalfTaken: true,
    },
  };
}

export function markPickupListSolved(progress: GameProgress): GameProgress {
  if (progress.flags.pickupListSolved) {
    return progress;
  }

  return {
    ...progress,
    flags: {
      ...progress.flags,
      pickupListSolved: true,
      learnedW17CollectedByDetective: true,
    },
  };
}

export function takeMagnifyingGlass(progress: GameProgress): GameProgress {
  if (progress.flags.magnifyingGlassTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'magnifying-glass'),
    flags: {
      ...progress.flags,
      magnifyingGlassTaken: true,
    },
  };
}

export function takePocketMirror(progress: GameProgress): GameProgress {
  if (progress.flags.pocketMirrorTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'pocket-mirror'),
    flags: {
      ...progress.flags,
      pocketMirrorTaken: true,
    },
  };
}

export function takeDogLeash(progress: GameProgress): GameProgress {
  if (progress.flags.dogLeashTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'dog-leash'),
    flags: {
      ...progress.flags,
      dogLeashTaken: true,
    },
  };
}

export function takeDogToy(progress: GameProgress): GameProgress {
  if (progress.flags.dogToyTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'dog-toy'),
    flags: {
      ...progress.flags,
      dogToyTaken: true,
    },
  };
}

export function takeGearW17(progress: GameProgress): GameProgress {
  if (progress.flags.gearW17Taken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'gear-w17'),
    flags: {
      ...progress.flags,
      gearW17Taken: true,
      recoveredMissingPackage: true,
    },
  };
}

export function takeFamilyPhoto(progress: GameProgress): GameProgress {
  if (progress.flags.familyPhotoTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'family-photo'),
    flags: {
      ...progress.flags,
      familyPhotoTaken: true,
    },
  };
}

export function takeHideoutKey(progress: GameProgress): GameProgress {
  if (progress.flags.hideoutKeyTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'old-key'),
    flags: {
      ...progress.flags,
      hideoutKeyTaken: true,
    },
  };
}

export function takeSecondLetterHalf(progress: GameProgress): GameProgress {
  if (progress.flags.secondLetterHalfTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'second-letter-half'),
    flags: {
      ...progress.flags,
      secondLetterHalfTaken: true,
    },
  };
}

export function takeBrassStencil(progress: GameProgress): GameProgress {
  if (progress.flags.brassStencilTaken) {
    return progress;
  }

  return {
    ...progress,
    inventory: withUniqueItem(progress.inventory, 'brass-stencil'),
    flags: {
      ...progress.flags,
      brassStencilTaken: true,
    },
  };
}

const DOG_DISTRACTION_MESSAGES = {
  'dog-treat':
    'Sobald Sammy das Leckerli entdeckt, existiert für ihn nichts anderes mehr auf dieser Welt.\n\nWar ja klar. Für Essen würde dieser Hund wahrscheinlich seine eigene Familie verkaufen.',
  'dog-toy':
    'Sammy sieht sein Lieblingsspielzeug und rastet komplett aus. Er hüpft aufgeregt herum und vergisst dabei seine gesamte Beute.',
  'dog-leash':
    'Gassi?!\n\nSammy springt begeistert auf und kann sich vor lauter Aufregung kaum noch einkriegen. Seine gesammelten Schätze sind ihm plötzlich völlig egal.',
} as const;

type DogDistractionItemId = keyof typeof DOG_DISTRACTION_MESSAGES;

function distractHideoutDog(
  progress: GameProgress,
  itemId: DogDistractionItemId,
): GameProgress {
  if (progress.flags.dogDistracted) {
    return progress;
  }

  const consume = itemId === 'dog-treat' || itemId === 'dog-toy';

  return applyItemUse(progress, itemId, {
    consume,
    flags: {
      dogDistracted: true,
      dogDistractedWithTreat: itemId === 'dog-treat',
      dogDistractedWithToy: itemId === 'dog-toy',
      dogDistractedWithLeash: itemId === 'dog-leash',
    },
  });
}

function resolveDetectiveOfficeHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (
    selectedItemId === 'old-key' &&
    hotspotId === 'filing-cabinet' &&
    progress.inventory.includes('old-key') &&
    progress.flags.chapter2TransitionSeen
  ) {
    if (progress.flags.filingCabinetUnlocked) {
      return {
        message:
          'Der Aktenschrank ist bereits offen. Der alte Schlüssel bleibt bei dir.',
        action: {
          id: 'open-filing-cabinet',
          label: 'Aktenschrank durchsuchen',
        },
        selectedItemId: 'old-key',
        openOverlay: 'filing-cabinet-detail',
        progress,
      };
    }

    return {
      message:
        'Der alte Schlüssel passt. Mit einem leisen Klicken öffnet sich der Aktenschrank.',
      action: {
        id: 'open-filing-cabinet',
        label: 'Aktenschrank durchsuchen',
      },
      selectedItemId: 'old-key',
      openOverlay: 'filing-cabinet-detail',
      progress: applyItemUse(progress, 'old-key', {
        consume: false,
        flags: {
          filingCabinetUnlocked: true,
        },
      }),
    };
  }

  if (
    selectedItemId === 'magnifying-glass' &&
    hotspotId === 'evidence-board' &&
    progress.flags.packageDeductionSolved &&
    progress.inventory.includes('magnifying-glass')
  ) {
    return {
      message: progress.flags.confirmedHolzwegFragment
        ? 'Unter der Lupe bestätigt sich erneut: Das Fragment vom Holzweg gehört zu W-17. Die Pfoten passen zur Bank.'
        : 'Unter der Lupe erkennst du dieselben Etikettenreste wie auf W-17. Das Fragment stammt vom Holzweg – und die Pfoten gleichen denen an der Bank.',
      action: null,
      selectedItemId: 'magnifying-glass',
      progress: applyItemUse(progress, 'magnifying-glass', {
        consume: false,
        flags: {
          discoveredHolzwegFragment: true,
          confirmedHolzwegFragment: true,
        },
      }),
    };
  }

  if (
    selectedItemId === 'magnifying-glass' &&
    hotspotId === 'package-wrapping' &&
    progress.inventory.includes('magnifying-glass')
  ) {
    return {
      message:
        'Bei genauerer Betrachtung erkennst du mehrere kleine, paarweise angeordnete Einstiche. Sie sehen aus wie Bissspuren.',
      action: null,
      selectedItemId: 'magnifying-glass',
      progress: progress.flags.discoveredBiteMarks
        ? progress
        : applyItemUse(progress, 'magnifying-glass', {
            consume: false,
            flags: {
              discoveredPackageWrapping: true,
              discoveredBiteMarks: true,
            },
          }),
    };
  }

  if (
    selectedItemId === 'magnifying-glass' &&
    hotspotId === 'detective-diploma' &&
    progress.flags.investigationStarted &&
    progress.inventory.includes('magnifying-glass')
  ) {
    return {
      message:
        'Unter der Lupe wird die Inschrift lesbar: „Anlässlich der feierlichen Eröffnung der Meisterdetektei Winterheim.“',
      action: null,
      selectedItemId: 'magnifying-glass',
      progress: applyDiplomaInscriptionDiscovery(progress),
    };
  }

  // Investigation records must remain readable even with an item selected
  // (e.g. magnifying glass still selected after confirming R4).
  if (hotspotId === 'detective-notebook') {
    if (progress.flags.packageDeductionSolved) {
      return {
        message:
          'Zwischen den Theorien liegt eine Spurennotiz zum Brunnen – und der Hinweis, dass keine markierte Stelle zweimal passiert wurde.',
        action: {
          id: 'read-fountain-ribbon-note',
          label: 'Spurennotiz lesen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'read-detective-notebook',
        label: 'Notizbuch lesen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'detective') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-detective',
        label: 'Mit dem Meisterdetektiv sprechen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'package-wrapping') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress: progress.flags.discoveredPackageWrapping
        ? progress
        : {
            ...progress,
            flags: {
              ...progress.flags,
              discoveredPackageWrapping: true,
            },
          },
    };
  }

  if (hotspotId === 'magnifying-glass') {
    if (!progress.flags.magnifyingGlassTaken) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: {
          id: 'take-magnifying-glass',
          label: 'Lupe nehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Hier lag die Lupe. Du hast sie bereits aufgenommen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'black-feather') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress: progress.flags.discoveredBlackFeather
        ? progress
        : {
            ...progress,
            flags: {
              ...progress.flags,
              discoveredBlackFeather: true,
            },
          },
    };
  }

  if (hotspotId === 'evidence-board') {
    if (progress.flags.packageDeductionSolved) {
      return {
        message: progress.flags.learnedPostToFountainDirection
          ? 'Am Brett: Richtungshinweis Postkreuzung → Brunnen, Spurenskizzen und ein Verpackungsfragment vom Holzweg.'
          : 'Am Brett fällt eine Spurenskizze auf: An der Postkreuzung ist die Laufrichtung eindeutig – direkt zum Brunnen.',
        action: progress.flags.discoveredHolzwegFragment
          ? {
              id: 'view-footprint-detail',
              label: 'Schuhabdruck ansehen',
            }
          : {
              id: 'read-holzweg-fragment',
              label: 'Fundstück vom Holzweg',
            },
        selectedItemId: null,
        progress: progress.flags.learnedPostToFountainDirection
          ? progress
          : {
              ...progress,
              flags: {
                ...progress.flags,
                learnedPostToFountainDirection: true,
              },
            },
      };
    }

    return {
      message:
        'Am Brett hängen Fotos von Schuhabdrücken, Pfoten und Kratzern. Nichts davon ist abschließend beschriftet.',
      action: {
        id: 'view-footprint-detail',
        label: 'Schuhabdruck ansehen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'desk-village-map') {
    if (progress.flags.packageDeductionSolved) {
      return {
        message: progress.flags.routeReconstructionSolved
          ? 'Die Arbeitskarte zeigt die rekonstruierte Spur zum Holzlager.'
          : 'Die Dorfkarte ist bereit für die Spurrekonstruktion. Der Detektiv kennt das Versteck nicht – die Spuren schon.',
        action: {
          id: 'open-route-reconstruction',
          label: progress.flags.routeReconstructionSolved
            ? 'Route erneut ansehen'
            : 'Spur rekonstruieren',
        },
        selectedItemId: null,
        openOverlay: 'route-reconstruction',
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'read-detective-village-map',
        label: 'Karte ansehen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'filing-cabinet') {
    if (!progress.flags.chapter2TransitionSeen) {
      return {
        message: 'Verschlossen. Ohne Schlüssel bleibt der Schrank vorerst zu.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    if (progress.flags.filingCabinetUnlocked) {
      return {
        message: 'Der Aktenschrank ist offen. Du kannst ihn erneut durchsuchen.',
        action: {
          id: 'open-filing-cabinet',
          label: 'Aktenschrank durchsuchen',
        },
        selectedItemId: null,
        openOverlay: 'filing-cabinet-detail',
        progress,
      };
    }

    return {
      message:
        'Ein alter Aktenschrank. Das Schloss sieht nicht besonders kompliziert aus, aber ohne passenden Schlüssel lässt er sich nicht öffnen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'detective-diploma') {
    return {
      message: progress.flags.investigationStarted
        ? '„Diplom Meisterdetektiv“ – ausgestellt von… ihm selbst. Mit Kronensymbol und Siegel. Mit der Lupe könntest du die Inschrift genauer lesen.'
        : getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'coffee-mug') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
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

function resolveGymHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'bruder') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-bruder',
        label: 'Mit Bruder sprechen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'dirty-shoe') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'view-shoe-sole-detail',
        label: 'Sohle genauer ansehen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'pocket-mirror') {
    if (!progress.flags.pocketMirrorTaken) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: {
          id: 'take-pocket-mirror',
          label: 'Taschenspiegel nehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Hier lag der Taschenspiegel. Du hast ihn bereits aufgenommen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'dog-leash') {
    if (!progress.flags.dogLeashTaken) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: {
          id: 'take-dog-leash',
          label: 'Hundeleine nehmen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: 'Hier lag die Hundeleine. Du hast sie bereits aufgenommen.',
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'training-plan') {
    return {
      message: progress.flags.investigationStarted
        ? 'Am Trainingsplan hängen Notizen und Ausleihvermerke. Darunter fällt der Eintrag zu W-03 auf.'
        : getFallbackText(scene, hotspotId),
      action: progress.flags.investigationStarted
        ? {
            id: 'view-gym-records',
            label: 'Notizen & Ausleihen lesen',
          }
        : null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'locker') {
    if (
      progress.flags.investigationStarted &&
      !progress.flags.maintenanceKeyW03Taken
    ) {
      const nextEvidence = mergeInvestigationEvidence(
        progress.investigationEvidence,
        [
          { id: 'z2', source: 'Schlüsselinspektion' },
          { id: 'v6', source: 'Schlüsselinspektion' },
        ],
      );

      return {
        message: W03_INSPECTION_TEXT,
        action: {
          id: 'take-maintenance-key-w03',
          label: 'Wartungsschlüssel W-03 nehmen',
        },
        selectedItemId: null,
        progress:
          nextEvidence === progress.investigationEvidence
            ? progress
            : { ...progress, investigationEvidence: nextEvidence },
      };
    }

    return {
      message: progress.flags.maintenanceKeyW03Taken
        ? 'Im Spind liegt zwischen Handtüchern nichts Weiteres. Den Wartungsschlüssel W-03 hast du bereits mitgenommen.'
        : getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (
    hotspotId === 'dumbbells' ||
    hotspotId === 'training-bench' ||
    hotspotId === 'water-bottle' ||
    hotspotId === 'trophy'
  ) {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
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

function resolveWoodStorageHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;
  const dogHotspot =
    hotspotId === 'hideout-dog-guarding' ||
    hotspotId === 'hideout-dog-distracted';

  if (
    selectedItemId &&
    dogHotspot &&
    (selectedItemId === 'dog-treat' ||
      selectedItemId === 'dog-toy' ||
      selectedItemId === 'dog-leash') &&
    progress.inventory.includes(selectedItemId)
  ) {
    if (progress.flags.dogDistracted) {
      return {
        message:
          'Lieber schnell die Sachen einsammeln, solange Sammy noch beschäftigt ist.',
        action: null,
        selectedItemId,
        progress,
      };
    }

    const message =
      DOG_DISTRACTION_MESSAGES[selectedItemId as DogDistractionItemId];

    return {
      message,
      action: null,
      selectedItemId: null,
      progress: distractHideoutDog(
        progress,
        selectedItemId as DogDistractionItemId,
      ),
    };
  }

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (dogHotspot) {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'package-w17') {
    if (!progress.flags.dogDistracted) {
      return {
        message:
          'Das Paket liegt direkt hinter dem Hund. Solange er Wache hält, kommst du nicht an seine gesammelte Beute heran.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    if (progress.flags.gearW17Taken) {
      return {
        message:
          'Die zerrissene Verpackung von W-17 liegt noch da. Das Zahnrad hast du bereits mitgenommen.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message:
        'In dem aufgerissenen Paket liegt das Zahnrad W-17 – unbeschädigt und endlich gefunden.',
      action: {
        id: 'take-gear-w17',
        label: 'Zahnrad nehmen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'picture-frame') {
    if (!progress.flags.dogDistracted) {
      return {
        message:
          'Ein Bilderrahmen steckt in der Sammlung. Der Hund lässt dich nicht nah genug heran.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    if (progress.flags.familyPhotoTaken) {
      return {
        message:
          'Hier lag der Rahmen. Das Bild hast du bereits mitgenommen. Im Hintergrund bleibt die winterliche Landschaft sichtbar.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message:
        'Ein gerahmtes Bild. Vorerst zeigt es nur eine winterliche Landschaft – mehr verrät es noch nicht.',
      action: {
        id: 'take-family-photo',
        label: 'Bild mitnehmen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'hideout-key') {
    if (!progress.flags.dogDistracted) {
      return {
        message:
          'Ein alter Schlüssel blitzt zwischen den Schätzen hervor. Der Hund blockiert den Zugriff.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    if (progress.flags.hideoutKeyTaken) {
      return {
        message:
          'Die Stelle auf der Decke ist leer. Den alten Schlüssel hast du bereits eingesteckt.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message:
        'Ein schwerer, verzierter Schlüssel. Wozu er gehört, bleibt vorerst ein Geheimnis.',
      action: {
        id: 'take-hideout-key',
        label: 'Schlüssel nehmen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (
    hotspotId === 'socks' ||
    hotspotId === 'slippers' ||
    hotspotId === 'firewood' ||
    hotspotId === 'shelf' ||
    hotspotId === 'hideout-paw-prints'
  ) {
    return {
      message: getFallbackText(scene, hotspotId),
      action: null,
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

function resolveTavernHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (hotspotId === 'floor-gap') {
    const emptyGapText =
      'Eine leere Spalte zwischen den Holzdielen. Hier gibt es nichts mehr zu holen.';

    if (selectedItemId) {
      if (
        !isItemId(selectedItemId) ||
        !progress.inventory.includes(selectedItemId)
      ) {
        return {
          message: INCORRECT_ITEM_TEXT,
          action: null,
          selectedItemId,
          progress,
        };
      }

      if (progress.flags.glassSlideTaken) {
        return {
          message: emptyGapText,
          action: null,
          selectedItemId,
          progress,
        };
      }

      if (selectedItemId === 'magnet') {
        return {
          message:
            'Der Magnet zieht den Metallrahmen an, aber du kommst damit nicht tief genug in die Spalte.',
          action: null,
          selectedItemId,
          progress,
        };
      }

      if (selectedItemId === 'string') {
        return {
          message:
            'Mit der Schnur würdest du tief genug kommen, aber wie sollst du damit die Glasplatte greifen?',
          action: null,
          selectedItemId,
          progress,
        };
      }

      if (selectedItemId === 'screwdriver') {
        return {
          message:
            'Damit könntest du versuchen, die Platte herauszuhebeln. Allerdings würde das Glas dabei wahrscheinlich zerbrechen.',
          action: null,
          selectedItemId,
          progress,
        };
      }

      if (selectedItemId === 'magnet-on-string') {
        const nextProgress = applyItemUse(progress, 'magnet-on-string', {
          consume: false,
          flags: { glassSlideTaken: true },
        });

        return {
          message:
            'Vorsichtig lässt du den Magneten in die Spalte hinab. Er haftet am Metallrahmen. Langsam ziehst du die Glasplatte nach oben.',
          action: null,
          selectedItemId: null,
          progress: {
            ...nextProgress,
            inventory: withUniqueItem(nextProgress.inventory, 'glass-slide'),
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

    return {
      message: progress.flags.glassSlideTaken
        ? emptyGapText
        : getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'bookshelf') {
    if (progress.flags.tavernSymbolLockSolved) {
      return {
        message:
          'Das Bücherregal wurde entriegelt. Dahinter befindet sich ein geheimer Durchgang.',
        action: {
          id: 'enter-preparation-room',
          label: 'Geheimen Durchgang betreten',
        },
        secondaryAction: {
          id: 'examine-tavern-symbol-lock',
          label: 'Symbolschloss untersuchen',
        },
        selectedItemId: null,
        progress,
      };
    }

    if (progress.flags.tavernSymbolLockDiscovered) {
      return {
        message:
          'Hinter einer Holzabdeckung an der Seitenwand des Bücherregals verbirgt sich ein Schloss mit fünf Symbolrädern.',
        action: {
          id: 'examine-tavern-symbol-lock',
          label: 'Symbolschloss untersuchen',
        },
        selectedItemId: null,
        progress,
      };
    }

    const baseMessage = getFallbackText(scene, hotspotId);
    const message = progress.flags.learnedTavernBookshelfMechanism
      ? `${baseMessage} Die Beschreibung deiner besten Freundin passt zu dieser Seitenwand.`
      : baseMessage;

    return {
      message,
      action: {
        id: 'examine-bookshelf-side',
        label: 'Seitenwand genauer untersuchen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'wirt') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-wirt',
        label: 'Mit dem Wirt sprechen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'koechin') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-koechin',
        label: 'Mit der Köchin sprechen',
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

function resolveCafeHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'beste-freundin') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-beste-freundin',
        label: 'Mit der besten Freundin sprechen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (
    hotspotId === 'cafe-cake-counter' &&
    progress.flags.investigationStarted
  ) {
    return {
      message:
        'Unter der Theke liegt das Abendbuch. Darin stehen die letzten Einträge vor dem Lichtblitz.',
      action: {
        id: 'view-cafe-records',
        label: 'Aufzeichnungen lesen',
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

const OPTICAL_VIEWER_EMPTY_TEXT =
  'Ein antikes optisches Gerät aus Holz und Messing. An seiner Seite befindet sich ein schmaler Einschub für eine Glasplatte.';

const OPTICAL_VIEWER_INSERTED_TEXT =
  'Die Glasbildplatte befindet sich im Bildbetrachter. Das Gerät leuchtet und zeigt neun einzelne Bildfelder, die offenbar noch nicht richtig angeordnet sind.';

const OPTICAL_VIEWER_INSERT_SUCCESS =
  'Die Glasbildplatte passt genau in den schmalen Einschub. Im Inneren des Geräts beginnt ein warmes Licht zu leuchten. Doch anstelle eines vollständigen Bildes erscheinen neun einzelne Bildfelder. Irgendetwas stimmt mit ihrer Anordnung nicht.';

function resolvePreparationRoomHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (hotspotId === 'preparation-room-viewer') {
    if (selectedItemId) {
      if (
        !isItemId(selectedItemId) ||
        !progress.inventory.includes(selectedItemId)
      ) {
        return {
          message: INCORRECT_ITEM_TEXT,
          action: null,
          selectedItemId,
          progress,
        };
      }

      if (progress.flags.opticalViewerSlideInserted) {
        if (progress.flags.contactPlatePuzzleSolved) {
          return {
            message: OPTICAL_VIEWER_INSERTED_TEXT,
            action: {
              id: 'read-winterheim-message',
              label: 'Nachricht lesen',
            },
            secondaryAction: {
              id: 'examine-contact-plates',
              label: 'Bildfelder untersuchen',
            },
            selectedItemId,
            progress,
          };
        }

        return {
          message: OPTICAL_VIEWER_INSERTED_TEXT,
          action: {
            id: 'examine-contact-plates',
            label: 'Bildfelder untersuchen',
          },
          selectedItemId,
          progress,
        };
      }

      if (selectedItemId === 'glass-slide') {
        return {
          message: OPTICAL_VIEWER_INSERT_SUCCESS,
          action: {
            id: 'examine-contact-plates',
            label: 'Bildfelder untersuchen',
          },
          selectedItemId: null,
          progress: applyItemUse(progress, 'glass-slide', {
            consume: true,
            flags: { opticalViewerSlideInserted: true },
          }),
        };
      }

      return {
        message: INCORRECT_ITEM_TEXT,
        action: null,
        selectedItemId,
        progress,
      };
    }

    if (progress.flags.opticalViewerSlideInserted) {
      if (progress.flags.contactPlatePuzzleSolved) {
        return {
          message: OPTICAL_VIEWER_INSERTED_TEXT,
          action: {
            id: 'read-winterheim-message',
            label: 'Nachricht lesen',
          },
          secondaryAction: {
            id: 'examine-contact-plates',
            label: 'Bildfelder untersuchen',
          },
          selectedItemId: null,
          progress,
        };
      }

      return {
        message: OPTICAL_VIEWER_INSERTED_TEXT,
        action: {
          id: 'examine-contact-plates',
          label: 'Bildfelder untersuchen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: OPTICAL_VIEWER_EMPTY_TEXT,
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'preparation-room-drawers') {
    if (progress.flags.experienceMemoryTaken) {
      return {
        message:
          'Zwischen alten Notizen und anderen Materialien hast du ein kleines Abenteuerbuch gefunden.',
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message:
        'Ein alter Schrank mit vielen kleinen, beschrifteten Schubladen. Eine der Schubladen scheint nicht ganz richtig zu schließen.',
      action: {
        id: 'open-preparation-drawer',
        label: 'Schublade öffnen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'preparation-room-exit') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'return-to-tavern',
        label: 'Zurück ins Gasthaus',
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

function resolveClockTowerHotspot(options: {
  hotspotId: string;
  scene: Scene;
  progress: GameProgress;
  selectedItemId: string | null;
}): HotspotResult {
  const { hotspotId, scene, progress, selectedItemId } = options;

  if (selectedItemId) {
    return {
      message: INCORRECT_ITEM_TEXT,
      action: null,
      selectedItemId,
      progress,
    };
  }

  if (hotspotId === 'freund') {
    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'talk-to-freund',
        label: 'Mit Freund sprechen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'clock-tower-window') {
    return {
      message: progress.flags.midnightReached
        ? CLOCK_TOWER_AFTER_MIDNIGHT.window
        : getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'clock-tower-bell') {
    return {
      message: progress.flags.midnightReached
        ? CLOCK_TOWER_AFTER_MIDNIGHT.bell
        : getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'clock-tower-pendulum') {
    return {
      message: progress.flags.midnightReached
        ? CLOCK_TOWER_AFTER_MIDNIGHT.pendulum
        : getFallbackText(scene, hotspotId),
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'clock-tower-mechanism') {
    if (!progress.flags.clockTowerReunionCompleted) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getChristmasClockMechanismInspection(
        progress.installedMemories,
      ),
      action: null,
      selectedItemId: null,
      openOverlay: 'christmas-clock',
      progress,
    };
  }

  if (hotspotId === 'clock-tower-desk') {
    if (!progress.flags.clockTowerReunionCompleted) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'view-clock-tower-notes',
        label: 'Aufzeichnungen ansehen',
      },
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'clock-tower-snow-globe') {
    if (!progress.flags.clockTowerReunionCompleted) {
      return {
        message: getFallbackText(scene, hotspotId),
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    if (canLeaveWinterheim(progress.chapter, progress.flags)) {
      return {
        message: SNOW_GLOBE_INSPECTION,
        action: {
          id: 'leave-winterheim',
          label: 'Winterheim verlassen',
        },
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: SNOW_GLOBE_INSPECTION,
      action: null,
      selectedItemId: null,
      progress,
    };
  }

  if (hotspotId === 'clock-tower-exit') {
    if (isPostMidnightTravelLocked(progress.flags)) {
      return {
        message: CLOCK_TOWER_AFTER_MIDNIGHT.exitBlocked,
        action: null,
        selectedItemId: null,
        progress,
      };
    }

    return {
      message: getFallbackText(scene, hotspotId),
      action: {
        id: 'return-to-village-square',
        label: 'Zurück zum Dorfplatz',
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
