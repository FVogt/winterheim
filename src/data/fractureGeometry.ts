/**
 * Shared geometric definitions for W-03 tip / metal-fragment matching edges.
 * Both objects derive their break contour and engraving from these points so a
 * joined comparison aligns by translation only (no scale/rotate/deform).
 * Papa's spanner uses a different contour.
 */

export type Point = readonly [number, number];

/**
 * Irregular fracture polyline in tip-local space.
 * x ≈ 0 is the break plane; y runs across the shaft height (0 → SHAFT_HEIGHT).
 * Positive x points toward the missing tip / fragment.
 */
export const SHAFT_HEIGHT = 16;

export const MATCHING_FRACTURE_POINTS: readonly Point[] = [
  [0, 0],
  [2.2, 2.2],
  [-1.6, 4.4],
  [2.4, 6.6],
  [-1.8, 8.8],
  [2.0, 11.0],
  [-1.4, 13.2],
  [0.4, SHAFT_HEIGHT],
];

/** Horizontal engraved groove through shaft midline; continues across the break. */
export const MATCHING_ENGRAVING_Y = 8;

/** Tip extent of the fragment beyond the fracture (local +x). */
export const FRAGMENT_TIP_LENGTH = 11;

/** Intentionally different fracture for Papa's damaged spanner jaw. */
export const SPANNER_FRACTURE_POINTS: readonly Point[] = [
  [0, 0],
  [-2.5, 2.5],
  [3, 5],
  [-2, 7.5],
  [2.5, 10],
  [-3, 12.5],
  [0.5, SHAFT_HEIGHT],
];

export function pointsToPath(points: readonly Point[]): string {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point[0]},${point[1]}`)
    .join(' ');
}

export function reversePoints(points: readonly Point[]): Point[] {
  return [...points].reverse();
}

export const MATCHING_FRACTURE_PATH = pointsToPath(MATCHING_FRACTURE_POINTS);
export const MATCHING_FRACTURE_PATH_REVERSED = pointsToPath(
  reversePoints(MATCHING_FRACTURE_POINTS),
);
export const SPANNER_FRACTURE_PATH = pointsToPath(SPANNER_FRACTURE_POINTS);

/**
 * Closed fragment silhouette: shared fracture as the attachment edge,
 * then a small tip body to the +x side.
 */
export function buildFragmentBodyPath(
  fracture: readonly Point[] = MATCHING_FRACTURE_POINTS,
  tipLength: number = FRAGMENT_TIP_LENGTH,
): string {
  const tipX = tipLength;
  const midY = SHAFT_HEIGHT / 2;
  return [
    pointsToPath(fracture),
    `L${tipX},${midY + 3.5}`,
    `L${tipX + 2},${midY}`,
    `L${tipX},${midY - 3.5}`,
    'Z',
  ].join(' ');
}

export const FRAGMENT_BODY_PATH = buildFragmentBodyPath();

export const FRAGMENT_DISCOVER_TEXT =
  'In der Aufnahme steckt ein kleines Metallstück. Es scheint von einem größeren Gegenstand abgebrochen zu sein.';

export const FRAGMENT_TAKEN_SOCKET_TEXT =
  'Die Schlüsselaufnahme ist leer. Die ausgelöste Sperrklinke blockiert den Mechanismus; eine normale Betätigung ist derzeit nicht möglich.';

export const FRAGMENT_MAGNIFY_TEXT =
  'Unter der Lupe wird die unregelmäßige Bruchkante deutlich. Eine kleine eingefräste Linie setzt sich über die Kante fort.';

export const FRAGMENT_MAGNIFY_REPEAT_TEXT =
  'Die unregelmäßige Bruchkante und die eingefräste Linie bleiben unter der Lupe klar erkennbar.';

export const W03_INSPECTION_TEXT =
  'Ein Wartungsschlüssel mit der Kennzeichnung W-03. Die Spitze ist abgebrochen. Bruder besitzt diesen Schlüssel; er half damals beim Aufbau des Glockenturms und bekam ihn von Papa.';

export const SPANNER_INSPECTION_TEXT =
  'Ein beschädigter Schraubenschlüssel auf der Werkbank. An einer Backe fehlt ein kleines Metallstück. Das ist nicht der Schraubenzieher.';

export const POSITIVE_COMPARISON_TEXT =
  'Die Bruchkanten passen exakt zusammen. Die eingefräste Linie setzt sich über beide Teile fort. Das Metallfragment stammt von Wartungsschlüssel W-03.';

export const NEGATIVE_COMPARISON_TEXT =
  'Die Bruchkante und die Materialstruktur stimmen nicht überein. Das Fragment passt nicht zu Papas beschädigtem Schraubenschlüssel.';
