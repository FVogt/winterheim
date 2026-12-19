import type { ItemId } from './items';
import type { GameProgress } from '../game/types';
import { removeItem } from '../game/inventory';

/** Installable memory sockets I–IV. Socket V never accepts items. */
export type MemorySocketId = 'I' | 'II' | 'III' | 'IV' | 'V';

export type InstallableMemorySocketId = 'I' | 'II' | 'III' | 'IV';

export type MemoryItemId =
  | 'family-photo'
  | 'friendship-memory'
  | 'experience-memory'
  | 'wooden-heart';

/** Persistent occupancy for sockets I–IV. Absent / null = empty. */
export type InstalledMemories = Partial<
  Record<InstallableMemorySocketId, MemoryItemId>
>;

export const MEMORY_SOCKET_ORDER: readonly MemorySocketId[] = [
  'I',
  'II',
  'III',
  'IV',
  'V',
] as const;

export const INSTALLABLE_MEMORY_SOCKETS: readonly InstallableMemorySocketId[] =
  ['I', 'II', 'III', 'IV'] as const;

export const MEMORY_ITEM_IDS: readonly MemoryItemId[] = [
  'family-photo',
  'friendship-memory',
  'experience-memory',
  'wooden-heart',
] as const;

/** Correct item for each installable socket. */
export const MEMORY_SOCKET_ITEM: Record<
  InstallableMemorySocketId,
  MemoryItemId
> = {
  I: 'family-photo',
  II: 'friendship-memory',
  III: 'experience-memory',
  IV: 'wooden-heart',
};

export const MEMORY_SOCKET_LABELS: Record<MemorySocketId, string> = {
  I: 'I · Familie',
  II: 'II · Freundschaft',
  III: 'III · Erlebnisse',
  IV: 'IV · Liebe',
  V: 'V · Unbekannte Fassung',
};

export const MEMORY_SOCKET_SHORT_LABELS: Record<MemorySocketId, string> = {
  I: 'I',
  II: 'II',
  III: 'III',
  IV: 'IV',
  V: 'V',
};

/** Exact engraving texts from recognised memory items. */
export const MEMORY_ENGRAVINGS: Record<
  InstallableMemorySocketId,
  { line: string; caption: string }
> = {
  I: {
    line: 'Nicht alles, was verschwunden ist, ging verloren.',
    caption: 'I · Familie',
  },
  II: {
    line: 'Manche der schönsten Abende beginnen mit nur einem Glas.',
    caption: 'II · Freundschaft',
  },
  III: {
    line: 'Es kommt nicht darauf an, wohin wir gehen. Sondern darauf, dass wir gemeinsam unterwegs sind.',
    caption: 'III · Erlebnisse',
  },
  IV: {
    line: 'Nicht jeder Tag muss vollkommen sein. Solange wir ihn zusammen verbringen.',
    caption: 'IV · Liebe',
  },
};

export const CHRISTMAS_CLOCK_FEEDBACK = {
  wrongMemory: 'Dieses Erinnerungsstück passt nicht in diese Fassung.',
  unrelatedItem: 'Dieser Gegenstand passt hier nicht.',
  alreadyOccupied: 'Diese Fassung enthält bereits ein Erinnerungsstück.',
  socketVBlocked: 'In dieser Fassung lässt sich kein Gegenstand befestigen.',
  emptyI: 'Fassung I · Familie. Hier gehört das Erinnerungsstück der Familie hin.',
  emptyII:
    'Fassung II · Freundschaft. Hier gehört das Erinnerungsstück der Freundschaft hin.',
  emptyIII:
    'Fassung III · Erlebnisse. Hier gehört das Erinnerungsstück der Erlebnisse hin.',
  emptyIV: 'Fassung IV · Liebe. Hier gehört das Erinnerungsstück der Liebe hin.',
  emptyV:
    'Fassung V · Unbekannte Fassung. In dieser Fassung lässt sich kein Gegenstand befestigen.',
  installed: 'Das Erinnerungsstück rastet fest in der Fassung ein.',
  rhythmInspect:
    'Das Taktwerk steuert die Abstände zwischen den Impulsen der vier Erinnerungsstücke.',
} as const;

/** Clockwise layout positions as percentages of the mechanism circle. */
export const MEMORY_SOCKET_LAYOUT: Record<
  MemorySocketId,
  { x: number; y: number }
> = {
  I: { x: 50, y: 14 },
  II: { x: 82, y: 35 },
  III: { x: 82, y: 68 },
  IV: { x: 18, y: 68 },
  V: { x: 18, y: 35 },
};

export function createEmptyInstalledMemories(): InstalledMemories {
  return {};
}

export function isMemoryItemId(value: string): value is MemoryItemId {
  return (MEMORY_ITEM_IDS as readonly string[]).includes(value);
}

export function isInstallableMemorySocketId(
  value: string,
): value is InstallableMemorySocketId {
  return (INSTALLABLE_MEMORY_SOCKETS as readonly string[]).includes(value);
}

export function getInstalledMemoryCount(
  installed: InstalledMemories,
): number {
  return INSTALLABLE_MEMORY_SOCKETS.filter((socketId) =>
    Boolean(installed[socketId]),
  ).length;
}

export function areAllMemoriesInstalled(installed: InstalledMemories): boolean {
  return getInstalledMemoryCount(installed) === 4;
}

/**
 * True when the four-memory completion dialogue should play (once).
 * Uses installedMemories as the authoritative occupancy source.
 */
export function isMemorySocketCompletionPending(
  progress: GameProgress,
): boolean {
  return (
    progress.chapter >= 5 &&
    progress.flags.clockTowerReunionCompleted &&
    areAllMemoriesInstalled(progress.installedMemories) &&
    !progress.flags.memorySocketDialogueCompleted
  );
}

export function getChristmasClockProgressLabel(
  installed: InstalledMemories,
): string {
  return `${getInstalledMemoryCount(installed)} von 4 Erinnerungen eingesetzt`;
}

export function getChristmasClockMechanismInspection(
  installed: InstalledMemories,
): string {
  const count = getInstalledMemoryCount(installed);
  if (count === 0) {
    return 'Fünf runde Fassungen umgeben das Zentrum des gewaltigen Uhrwerks. Alle fünf sind leer.';
  }
  if (count >= 4) {
    return 'Vier Fassungen leuchten golden. Die fünfte Fassung bleibt leer und unerklärt.';
  }
  return `Vier Fassungen warten auf Erinnerungsstücke. ${count} von 4 sind bereits eingesetzt. Die fünfte Fassung bleibt leer.`;
}

export function findSocketForMemoryItem(
  itemId: MemoryItemId,
): InstallableMemorySocketId {
  return INSTALLABLE_MEMORY_SOCKETS.find(
    (socketId) => MEMORY_SOCKET_ITEM[socketId] === itemId,
  )!;
}

export type ChristmasClockTapResult = {
  progress: GameProgress;
  feedback: string;
  /** Cleared when the selected item was consumed by a successful install. */
  clearSelection: boolean;
};

/**
 * Apply inventory selection to a socket, or inspect when nothing is selected.
 * Invalid applications never mutate inventory or installed state.
 */
export function applyChristmasClockSocketTap(
  progress: GameProgress,
  socketId: MemorySocketId,
  selectedItemId: ItemId | null,
): ChristmasClockTapResult {
  const installed = progress.installedMemories;

  if (socketId === 'V') {
    if (selectedItemId) {
      return {
        progress,
        feedback: CHRISTMAS_CLOCK_FEEDBACK.socketVBlocked,
        clearSelection: false,
      };
    }
    return {
      progress,
      feedback: CHRISTMAS_CLOCK_FEEDBACK.emptyV,
      clearSelection: false,
    };
  }

  const occupied = installed[socketId];

  if (!selectedItemId) {
    if (occupied) {
      const engraving = MEMORY_ENGRAVINGS[socketId];
      return {
        progress,
        feedback: `„${engraving.line}“ — ${engraving.caption}`,
        clearSelection: false,
      };
    }

    const emptyKey =
      socketId === 'I'
        ? 'emptyI'
        : socketId === 'II'
          ? 'emptyII'
          : socketId === 'III'
            ? 'emptyIII'
            : 'emptyIV';
    return {
      progress,
      feedback: CHRISTMAS_CLOCK_FEEDBACK[emptyKey],
      clearSelection: false,
    };
  }

  if (occupied) {
    return {
      progress,
      feedback: CHRISTMAS_CLOCK_FEEDBACK.alreadyOccupied,
      clearSelection: false,
    };
  }

  if (!progress.inventory.includes(selectedItemId)) {
    return {
      progress,
      feedback: CHRISTMAS_CLOCK_FEEDBACK.unrelatedItem,
      clearSelection: false,
    };
  }

  if (!isMemoryItemId(selectedItemId)) {
    return {
      progress,
      feedback: CHRISTMAS_CLOCK_FEEDBACK.unrelatedItem,
      clearSelection: false,
    };
  }

  if (MEMORY_SOCKET_ITEM[socketId] !== selectedItemId) {
    return {
      progress,
      feedback: CHRISTMAS_CLOCK_FEEDBACK.wrongMemory,
      clearSelection: false,
    };
  }

  // Already installed in this or another socket — keep inventory authoritative.
  const alreadyInstalledElsewhere = INSTALLABLE_MEMORY_SOCKETS.some(
    (id) => installed[id] === selectedItemId,
  );
  if (alreadyInstalledElsewhere) {
    return {
      progress,
      feedback: CHRISTMAS_CLOCK_FEEDBACK.alreadyOccupied,
      clearSelection: false,
    };
  }

  return {
    progress: {
      ...progress,
      inventory: removeItem(progress.inventory, selectedItemId),
      installedMemories: {
        ...installed,
        [socketId]: selectedItemId,
      },
    },
    feedback: CHRISTMAS_CLOCK_FEEDBACK.installed,
    clearSelection: true,
  };
}

/**
 * Hydrate installed memories and strip any installed items still listed in
 * portable inventory (idempotent, no duplicates).
 */
export function normalizeInstalledMemories(
  value: unknown,
  inventory: ItemId[],
): { installedMemories: InstalledMemories; inventory: ItemId[] } {
  const installed: InstalledMemories = {};

  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    for (const socketId of INSTALLABLE_MEMORY_SOCKETS) {
      const entry = record[socketId];
      if (typeof entry === 'string' && isMemoryItemId(entry)) {
        if (MEMORY_SOCKET_ITEM[socketId] === entry) {
          installed[socketId] = entry;
        }
      }
    }
  }

  const installedIds = new Set(
    INSTALLABLE_MEMORY_SOCKETS.map((id) => installed[id]).filter(
      (id): id is MemoryItemId => Boolean(id),
    ),
  );

  const nextInventory = inventory.filter((itemId) => !installedIds.has(itemId as MemoryItemId));

  return { installedMemories: installed, inventory: nextInventory };
}
