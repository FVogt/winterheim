import {
  TAVERN_FLOOR_PLAN_DESTINATIONS,
  type FloorPlanGridIndex,
  type TavernFloorPlanDestinationId,
} from './tavernFloorPlan';

export type StencilOpeningId = 'A' | 'B' | 'C' | 'D' | 'E';

export type StencilOrientation = 'north' | 'east' | 'south' | 'west';

export const STENCIL_OPENING_IDS = ['A', 'B', 'C', 'D', 'E'] as const;

export const STENCIL_ORIENTATIONS = [
  'north',
  'east',
  'south',
  'west',
] as const;

/** Degrees clockwise from north-facing tip. */
export const STENCIL_ORIENTATION_DEGREES: Record<StencilOrientation, number> = {
  north: 0,
  east: 90,
  south: 180,
  west: 270,
};

/**
 * Opening cells when the tip points north.
 * Rows/columns are 0-indexed (package table uses 1-indexed).
 * A top-center, B bottom-right, C bottom-left, D middle-right, E middle-left.
 */
export const STENCIL_OPENINGS_NORTH: Record<
  StencilOpeningId,
  { col: FloorPlanGridIndex; row: FloorPlanGridIndex }
> = {
  A: { col: 1, row: 0 },
  B: { col: 2, row: 2 },
  C: { col: 0, row: 2 },
  D: { col: 2, row: 1 },
  E: { col: 0, row: 1 },
};

/** Opening size as a fraction of one grid cell (must fit glyph + full label). */
export const STENCIL_OPENING_CELL_FRACTION = 0.9;

export function isStencilOrientation(
  value: unknown,
): value is StencilOrientation {
  return (
    typeof value === 'string' &&
    (STENCIL_ORIENTATIONS as readonly string[]).includes(value)
  );
}

export function rotateGridCellClockwise(
  col: FloorPlanGridIndex,
  row: FloorPlanGridIndex,
  steps: number,
): { col: FloorPlanGridIndex; row: FloorPlanGridIndex } {
  let nextCol = col;
  let nextRow = row;
  const normalized = ((steps % 4) + 4) % 4;

  for (let i = 0; i < normalized; i += 1) {
    const rotatedCol = (2 - nextRow) as FloorPlanGridIndex;
    const rotatedRow = nextCol;
    nextCol = rotatedCol;
    nextRow = rotatedRow;
  }

  return { col: nextCol, row: nextRow };
}

export function getOrientationClockwiseSteps(
  orientation: StencilOrientation,
): number {
  return STENCIL_ORIENTATION_DEGREES[orientation] / 90;
}

export function rotateStencilOrientation(
  orientation: StencilOrientation,
  direction: -1 | 1,
): StencilOrientation {
  const index = STENCIL_ORIENTATIONS.indexOf(orientation);
  const next = (index + direction + STENCIL_ORIENTATIONS.length) %
    STENCIL_ORIENTATIONS.length;
  return STENCIL_ORIENTATIONS[next]!;
}

export function getOpeningCellForOrientation(
  openingId: StencilOpeningId,
  orientation: StencilOrientation,
): { col: FloorPlanGridIndex; row: FloorPlanGridIndex } {
  const north = STENCIL_OPENINGS_NORTH[openingId];
  return rotateGridCellClockwise(
    north.col,
    north.row,
    getOrientationClockwiseSteps(orientation),
  );
}

export function getDestinationAtCell(
  col: FloorPlanGridIndex,
  row: FloorPlanGridIndex,
): TavernFloorPlanDestinationId | null {
  const match = TAVERN_FLOOR_PLAN_DESTINATIONS.find(
    (destination) => destination.col === col && destination.row === row,
  );
  return match?.id ?? null;
}

export function getExposedDestinationId(
  openingId: StencilOpeningId,
  orientation: StencilOrientation,
): TavernFloorPlanDestinationId | null {
  const cell = getOpeningCellForOrientation(openingId, orientation);
  return getDestinationAtCell(cell.col, cell.row);
}

/**
 * Implementation verification for the known north-facing solution mapping.
 * Not player-facing and not an automated test suite entry.
 */
export function verifyNorthFacingStencilMapping(): boolean {
  const expected: Record<StencilOpeningId, TavernFloorPlanDestinationId> = {
    A: 'window-sill',
    B: 'bar',
    C: 'bench',
    D: 'door-shelf',
    E: 'mantel',
  };

  return STENCIL_OPENING_IDS.every(
    (openingId) => getExposedDestinationId(openingId, 'north') === expected[openingId],
  );
}

/** Reading order D–B–E–A–C when tip points north. */
export function verifyDecodedReadingDestinations(): boolean {
  const order: StencilOpeningId[] = ['D', 'B', 'E', 'A', 'C'];
  const expected: TavernFloorPlanDestinationId[] = [
    'door-shelf',
    'bar',
    'mantel',
    'window-sill',
    'bench',
  ];

  return order.every(
    (openingId, index) =>
      getExposedDestinationId(openingId, 'north') === expected[index],
  );
}
