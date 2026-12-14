/**
 * Interactive optical-viewer contact-plate puzzle (C6.2).
 * Nine glass plates; edge matching + two positional clues.
 */

export const CONTACT_PLATE_EDGE = {
  none: 0,
  star: 1,
  crescent: 2,
  diamond: 3,
} as const;

export type ContactPlateEdge =
  (typeof CONTACT_PLATE_EDGE)[keyof typeof CONTACT_PLATE_EDGE];

export const CONTACT_PLATE_TILE_IDS = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
] as const;

export type ContactPlateTileId = (typeof CONTACT_PLATE_TILE_IDS)[number];

export type ContactPlateRotation = 0 | 90 | 180 | 270;

/** Unrotated edges in NORTH, EAST, SOUTH, WEST order. */
export type ContactPlateEdges = readonly [
  ContactPlateEdge,
  ContactPlateEdge,
  ContactPlateEdge,
  ContactPlateEdge,
];

export type ContactPlateTileDefinition = {
  id: ContactPlateTileId;
  /** Internal German illustration label — not shown as ID. */
  illustration: string;
  edges: ContactPlateEdges;
};

export type ContactPlateCell = {
  tileId: ContactPlateTileId;
  rotation: ContactPlateRotation;
};

export type ContactPlateBoard = [
  ContactPlateCell,
  ContactPlateCell,
  ContactPlateCell,
  ContactPlateCell,
  ContactPlateCell,
  ContactPlateCell,
  ContactPlateCell,
  ContactPlateCell,
  ContactPlateCell,
];

export type ContactPlatePuzzleState = {
  board: ContactPlateBoard;
};

export type ContactPlateValidationResult =
  | { ok: true }
  | {
      ok: false;
      reason: 'contacts' | 'positions';
    };

export const CONTACT_PLATE_TILES: Record<
  ContactPlateTileId,
  ContactPlateTileDefinition
> = {
  A: { id: 'A', illustration: 'Fenster', edges: [0, 3, 1, 0] },
  B: { id: 'B', illustration: 'Haus', edges: [0, 1, 2, 3] },
  C: { id: 'C', illustration: 'Tannen', edges: [0, 0, 2, 1] },
  D: { id: 'D', illustration: 'Geschenk', edges: [1, 1, 3, 0] },
  E: { id: 'E', illustration: 'Schneeflocke', edges: [2, 2, 2, 1] },
  F: { id: 'F', illustration: 'Glocke', edges: [2, 0, 3, 2] },
  G: { id: 'G', illustration: 'Tasse', edges: [3, 2, 0, 0] },
  H: { id: 'H', illustration: 'Uhr', edges: [2, 2, 0, 2] },
  I: { id: 'I', illustration: 'Herz', edges: [3, 0, 0, 2] },
};

/** Fixed scramble for every new game (row-major). */
export const CONTACT_PLATE_INITIAL_BOARD: ContactPlateBoard = [
  { tileId: 'E', rotation: 90 },
  { tileId: 'C', rotation: 180 },
  { tileId: 'H', rotation: 270 },
  { tileId: 'I', rotation: 90 },
  { tileId: 'A', rotation: 180 },
  { tileId: 'F', rotation: 270 },
  { tileId: 'B', rotation: 90 },
  { tileId: 'G', rotation: 180 },
  { tileId: 'D', rotation: 270 },
];

/** Development reference only — unique solution with positional clues. */
export const CONTACT_PLATE_SOLUTION_BOARD: ContactPlateBoard = [
  { tileId: 'A', rotation: 0 },
  { tileId: 'B', rotation: 0 },
  { tileId: 'C', rotation: 0 },
  { tileId: 'D', rotation: 0 },
  { tileId: 'E', rotation: 0 },
  { tileId: 'F', rotation: 0 },
  { tileId: 'G', rotation: 0 },
  { tileId: 'H', rotation: 0 },
  { tileId: 'I', rotation: 0 },
];

export const CONTACT_PLATE_INSTRUCTIONS =
  'Ordne die neun Bildplatten so an, dass gleiche Kontaktsymbole aufeinandertreffen. Am äußeren Rand dürfen keine Kontaktsymbole liegen.';

export const CONTACT_PLATE_CLUE_TEXT =
  'Oben links ist schwach ein Fenster zu erkennen. Direkt rechts daneben befindet sich ein Haus.';

export const CONTACT_PLATE_FEEDBACK_CONTACTS =
  'Die Bildplatten bilden noch kein vollständiges Bild.';

export const CONTACT_PLATE_FEEDBACK_POSITIONS =
  'Die Kontakte stimmen, aber die Anordnung passt nicht zu den schwach erkennbaren Bildresten.';

export const CONTACT_PLATE_SUCCESS_FEEDBACK =
  'Die Kontakte verbinden sich und die Bildplatten beginnen zu leuchten. Im Inneren des Bildbetrachters wird eine bisher verborgene Nachricht sichtbar.';

export function createInitialContactPlatePuzzle(): ContactPlatePuzzleState {
  return {
    board: CONTACT_PLATE_INITIAL_BOARD.map((cell) => ({ ...cell })) as ContactPlateBoard,
  };
}

export function isContactPlateTileId(
  value: unknown,
): value is ContactPlateTileId {
  return (
    typeof value === 'string' &&
    (CONTACT_PLATE_TILE_IDS as readonly string[]).includes(value)
  );
}

export function isContactPlateRotation(
  value: unknown,
): value is ContactPlateRotation {
  return value === 0 || value === 90 || value === 180 || value === 270;
}

/**
 * Clockwise 90°: [N, E, S, W] → [W, N, E, S].
 * Counter-clockwise 90°: [N, E, S, W] → [E, S, W, N].
 */
export function rotateEdges(
  edges: ContactPlateEdges,
  rotation: ContactPlateRotation,
): ContactPlateEdges {
  const steps = (rotation / 90) % 4;
  let [n, e, s, w] = edges;
  for (let i = 0; i < steps; i += 1) {
    const next: ContactPlateEdges = [w, n, e, s];
    [n, e, s, w] = next;
  }
  return [n, e, s, w];
}

export function getRotatedEdges(
  tileId: ContactPlateTileId,
  rotation: ContactPlateRotation,
): ContactPlateEdges {
  return rotateEdges(CONTACT_PLATE_TILES[tileId].edges, rotation);
}

export function stepContactPlateRotation(
  rotation: ContactPlateRotation,
  direction: -1 | 1,
): ContactPlateRotation {
  const next = (((rotation / 90 + direction) % 4) + 4) % 4;
  return (next * 90) as ContactPlateRotation;
}

function hasUniqueCompleteTiles(board: ContactPlateBoard): boolean {
  const seen = new Set<ContactPlateTileId>();
  for (const cell of board) {
    if (!isContactPlateTileId(cell.tileId) || !isContactPlateRotation(cell.rotation)) {
      return false;
    }
    if (seen.has(cell.tileId)) {
      return false;
    }
    seen.add(cell.tileId);
  }
  return seen.size === CONTACT_PLATE_TILE_IDS.length;
}

function contactsAndOuterEdgesValid(board: ContactPlateBoard): boolean {
  const edges = board.map((cell) =>
    getRotatedEdges(cell.tileId, cell.rotation),
  );

  // Outer edges must be empty.
  for (let col = 0; col < 3; col += 1) {
    if (edges[col]![0] !== CONTACT_PLATE_EDGE.none) {
      return false;
    }
    if (edges[6 + col]![2] !== CONTACT_PLATE_EDGE.none) {
      return false;
    }
  }
  for (let row = 0; row < 3; row += 1) {
    if (edges[row * 3]![3] !== CONTACT_PLATE_EDGE.none) {
      return false;
    }
    if (edges[row * 3 + 2]![1] !== CONTACT_PLATE_EDGE.none) {
      return false;
    }
  }

  // Horizontal internal matches (non-empty).
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 2; col += 1) {
      const left = edges[row * 3 + col]!;
      const right = edges[row * 3 + col + 1]!;
      if (
        left[1] === CONTACT_PLATE_EDGE.none ||
        right[3] === CONTACT_PLATE_EDGE.none ||
        left[1] !== right[3]
      ) {
        return false;
      }
    }
  }

  // Vertical internal matches (non-empty).
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const top = edges[row * 3 + col]!;
      const bottom = edges[(row + 1) * 3 + col]!;
      if (
        top[2] === CONTACT_PLATE_EDGE.none ||
        bottom[0] === CONTACT_PLATE_EDGE.none ||
        top[2] !== bottom[0]
      ) {
        return false;
      }
    }
  }

  return true;
}

function positionalCluesValid(board: ContactPlateBoard): boolean {
  return board[0]?.tileId === 'A' && board[1]?.tileId === 'B';
}

/**
 * Full solution check: unique tiles, edge constraints, positional clues.
 * Does not validate central illustration orientation separately.
 */
export function validateContactPlateBoard(
  board: ContactPlateBoard,
): ContactPlateValidationResult {
  if (!hasUniqueCompleteTiles(board)) {
    return { ok: false, reason: 'contacts' };
  }

  if (!contactsAndOuterEdgesValid(board)) {
    return { ok: false, reason: 'contacts' };
  }

  if (!positionalCluesValid(board)) {
    return { ok: false, reason: 'positions' };
  }

  return { ok: true };
}

export function isContactPlateBoardSolved(board: ContactPlateBoard): boolean {
  return validateContactPlateBoard(board).ok;
}

/** Development verification of the documented unique solution. */
export function verifyContactPlateReferenceSolution(): boolean {
  return isContactPlateBoardSolved(CONTACT_PLATE_SOLUTION_BOARD);
}

function normalizeCell(value: unknown): ContactPlateCell | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const cell = value as Record<string, unknown>;
  if (!isContactPlateTileId(cell.tileId) || !isContactPlateRotation(cell.rotation)) {
    return null;
  }

  return { tileId: cell.tileId, rotation: cell.rotation };
}

/**
 * Restores board state when nine unique tiles and valid rotations are present.
 * Falls back to the fixed initial scramble otherwise.
 */
export function normalizeContactPlatePuzzle(
  value: unknown,
): ContactPlatePuzzleState {
  if (!value || typeof value !== 'object') {
    return createInitialContactPlatePuzzle();
  }

  const raw = value as Record<string, unknown>;
  if (!Array.isArray(raw.board) || raw.board.length !== 9) {
    return createInitialContactPlatePuzzle();
  }

  const cells: ContactPlateCell[] = [];
  const seen = new Set<ContactPlateTileId>();

  for (const entry of raw.board) {
    const cell = normalizeCell(entry);
    if (!cell || seen.has(cell.tileId)) {
      return createInitialContactPlatePuzzle();
    }
    seen.add(cell.tileId);
    cells.push(cell);
  }

  if (seen.size !== CONTACT_PLATE_TILE_IDS.length) {
    return createInitialContactPlatePuzzle();
  }

  return { board: cells as ContactPlateBoard };
}

export function swapContactPlateCells(
  board: ContactPlateBoard,
  indexA: number,
  indexB: number,
): ContactPlateBoard {
  if (
    indexA === indexB ||
    indexA < 0 ||
    indexB < 0 ||
    indexA >= 9 ||
    indexB >= 9
  ) {
    return board;
  }

  const next = board.map((cell) => ({ ...cell })) as ContactPlateBoard;
  const temp = next[indexA]!;
  next[indexA] = next[indexB]!;
  next[indexB] = temp;
  return next;
}

export function rotateContactPlateCell(
  board: ContactPlateBoard,
  index: number,
  direction: -1 | 1,
): ContactPlateBoard {
  if (index < 0 || index >= 9) {
    return board;
  }

  const next = board.map((cell) => ({ ...cell })) as ContactPlateBoard;
  const cell = next[index]!;
  next[index] = {
    ...cell,
    rotation: stepContactPlateRotation(cell.rotation, direction),
  };
  return next;
}
