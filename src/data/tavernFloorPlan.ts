/**
 * Stable tavern floor-plan layout for C4.2 and the future stencil overlay.
 * Cell centers are fractions of the square puzzle area (not the full document).
 */

export type TavernFloorPlanDestinationId =
  | 'bookshelf'
  | 'window-sill'
  | 'kitchen'
  | 'mantel'
  | 'door-shelf'
  | 'bench'
  | 'barrels'
  | 'bar';

/** Column: 0 left, 1 center, 2 right. Row: 0 top, 1 middle, 2 bottom. */
export type FloorPlanGridIndex = 0 | 1 | 2;

export type TavernFloorPlanDestination = {
  id: TavernFloorPlanDestinationId;
  /** Exact player-facing label (matches delivery list / tavern hotspots). */
  label: string;
  col: FloorPlanGridIndex;
  row: FloorPlanGridIndex;
};

/** Evenly spaced cell-center fractions within the square puzzle area. */
export const FLOOR_PLAN_CELL_CENTER_X = [1 / 6, 1 / 2, 5 / 6] as const;
export const FLOOR_PLAN_CELL_CENTER_Y = [1 / 6, 1 / 2, 5 / 6] as const;

/**
 * Exact 3×3 destination layout (center cell intentionally empty).
 *
 * Top:    Bücherregal | Fensterbank | Küchenbereich
 * Middle: Kaminablage | (empty)     | Türablage
 * Bottom: Sitzbank    | Fässer      | Tresen
 */
export const TAVERN_FLOOR_PLAN_DESTINATIONS: readonly TavernFloorPlanDestination[] =
  [
    { id: 'bookshelf', label: 'Bücherregal', col: 0, row: 0 },
    { id: 'window-sill', label: 'Fensterbank', col: 1, row: 0 },
    { id: 'kitchen', label: 'Küchenbereich', col: 2, row: 0 },
    { id: 'mantel', label: 'Kaminablage', col: 0, row: 1 },
    { id: 'door-shelf', label: 'Türablage', col: 2, row: 1 },
    { id: 'bench', label: 'Sitzbank', col: 0, row: 2 },
    { id: 'barrels', label: 'Fässer', col: 1, row: 2 },
    { id: 'bar', label: 'Tresen', col: 2, row: 2 },
  ];

export function getFloorPlanCellCenter(
  col: FloorPlanGridIndex,
  row: FloorPlanGridIndex,
): { x: number; y: number } {
  return {
    x: FLOOR_PLAN_CELL_CENTER_X[col],
    y: FLOOR_PLAN_CELL_CENTER_Y[row],
  };
}

/**
 * Document SVG geometry. The puzzle square is the sole spatial contract for
 * destination placement and future stencil alignment.
 */
export const TAVERN_FLOOR_PLAN_VIEWBOX = {
  width: 320,
  height: 430,
} as const;

export const TAVERN_FLOOR_PLAN_PUZZLE_AREA = {
  x: 28,
  y: 58,
  size: 264,
} as const;

export function floorPlanPointInPuzzleArea(
  relativeX: number,
  relativeY: number,
): { x: number; y: number } {
  return {
    x: TAVERN_FLOOR_PLAN_PUZZLE_AREA.x + relativeX * TAVERN_FLOOR_PLAN_PUZZLE_AREA.size,
    y: TAVERN_FLOOR_PLAN_PUZZLE_AREA.y + relativeY * TAVERN_FLOOR_PLAN_PUZZLE_AREA.size,
  };
}
