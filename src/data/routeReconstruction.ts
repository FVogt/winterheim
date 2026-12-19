/**
 * Chapter 2 route reconstruction — data-driven undirected graph.
 * Validation is kept separate from presentation.
 */

export type RouteNodeId =
  | 'S'
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'L'
  | 'M'
  | 'N'
  | 'O';

export type RouteEdge = readonly [RouteNodeId, RouteNodeId];

export const ROUTE_START: RouteNodeId = 'S';

export const ROUTE_DESTINATIONS: readonly RouteNodeId[] = [
  'L',
  'M',
  'N',
  'O',
] as const;

/** Undirected edges — exact package graph; do not add/remove. */
export const ROUTE_EDGES: readonly RouteEdge[] = [
  ['S', 'A'],
  ['S', 'B'],
  ['S', 'D'],
  ['A', 'C'],
  ['B', 'E'],
  ['C', 'D'],
  ['D', 'E'],
  ['C', 'F'],
  ['D', 'G'],
  ['E', 'H'],
  ['F', 'G'],
  ['G', 'H'],
  ['F', 'L'],
  ['C', 'M'],
  ['H', 'N'],
  ['E', 'O'],
] as const;

export const CORRECT_ROUTE: readonly RouteNodeId[] = [
  'S',
  'B',
  'E',
  'D',
  'G',
  'F',
  'L',
] as const;

export const ROUTE_NODE_LABELS: Record<RouteNodeId, string> = {
  S: 'Bank',
  A: 'Marktecke',
  B: 'Laternengasse',
  C: 'Bäckerei',
  D: 'Postkreuzung',
  E: 'Fitnessstudio',
  F: 'Holzweg',
  G: 'Brunnen',
  H: 'Turmgasse',
  L: 'Holzlager',
  M: 'Alter Marktstand',
  N: 'Geräteschuppen',
  O: 'Alte Brücke',
};

/**
 * Schematic layout (percent of viewBox for SVG placement).
 * Topology unchanged — compact presentation spacing; labels stay inside the frame.
 *       L                   N
 *       |                   |
 *       F ------- G ------- H
 *       |         |         |
 * M --- C ------- D ------- E --- O
 *       |         |         |
 *       A ------- S ------- B
 */
export const ROUTE_NODE_POSITIONS: Record<
  RouteNodeId,
  { x: number; y: number }
> = {
  L: { x: 24, y: 11 },
  N: { x: 76, y: 11 },
  F: { x: 24, y: 28 },
  G: { x: 50, y: 28 },
  H: { x: 76, y: 28 },
  M: { x: 14, y: 46 },
  C: { x: 32, y: 46 },
  D: { x: 50, y: 46 },
  E: { x: 68, y: 46 },
  O: { x: 86, y: 46 },
  A: { x: 32, y: 64 },
  S: { x: 50, y: 64 },
  B: { x: 68, y: 64 },
};

/** Multi-line label placement relative to each node (presentation only). */
export const ROUTE_NODE_LABEL_LAYOUT: Record<
  RouteNodeId,
  {
    lines: readonly string[];
    dx: number;
    dy: number;
    anchor: 'start' | 'middle' | 'end';
  }
> = {
  /* Top row: keep labels inside the decorative frame (not above the border). */
  L: { lines: ['Holzlager'], dx: 0, dy: 5.35, anchor: 'middle' },
  N: { lines: ['Geräte-', 'schuppen'], dx: 0, dy: 5.1, anchor: 'middle' },
  F: { lines: ['Holzweg'], dx: 4.2, dy: 1.1, anchor: 'start' },
  G: { lines: ['Brunnen'], dx: 0, dy: -5.35, anchor: 'middle' },
  H: { lines: ['Turmgasse'], dx: -4.2, dy: 1.1, anchor: 'end' },
  M: { lines: ['Alter', 'Marktstand'], dx: 0.4, dy: -7.5, anchor: 'middle' },
  C: { lines: ['Bäckerei'], dx: 0, dy: 5.7, anchor: 'middle' },
  D: { lines: ['Post-', 'kreuzung'], dx: 0, dy: 5.7, anchor: 'middle' },
  E: { lines: ['Fitness-', 'studio'], dx: 0, dy: 5.7, anchor: 'middle' },
  O: { lines: ['Alte', 'Brücke'], dx: -0.4, dy: -7.5, anchor: 'middle' },
  A: { lines: ['Marktecke'], dx: 0, dy: 5.7, anchor: 'middle' },
  S: { lines: ['Bank'], dx: 0, dy: 5.7, anchor: 'middle' },
  B: { lines: ['Laternen-', 'gasse'], dx: 0, dy: 5.7, anchor: 'middle' },
};

const ALL_ROUTE_NODE_IDS: readonly RouteNodeId[] = [
  'S',
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'L',
  'M',
  'N',
  'O',
];

export function isRouteNodeId(value: unknown): value is RouteNodeId {
  return (
    typeof value === 'string' &&
    (ALL_ROUTE_NODE_IDS as readonly string[]).includes(value)
  );
}

export function isRouteDestination(nodeId: RouteNodeId): boolean {
  return (ROUTE_DESTINATIONS as readonly string[]).includes(nodeId);
}

function edgeKey(a: RouteNodeId, b: RouteNodeId): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

const ADJACENCY: Record<RouteNodeId, RouteNodeId[]> = (() => {
  const map = Object.fromEntries(
    ALL_ROUTE_NODE_IDS.map((id) => [id, [] as RouteNodeId[]]),
  ) as Record<RouteNodeId, RouteNodeId[]>;

  for (const [a, b] of ROUTE_EDGES) {
    map[a].push(b);
    map[b].push(a);
  }

  for (const id of ALL_ROUTE_NODE_IDS) {
    map[id].sort();
  }

  return map;
})();

const EDGE_SET = new Set(ROUTE_EDGES.map(([a, b]) => edgeKey(a, b)));

export function areNodesConnected(a: RouteNodeId, b: RouteNodeId): boolean {
  return EDGE_SET.has(edgeKey(a, b));
}

export function getNeighbors(nodeId: RouteNodeId): RouteNodeId[] {
  return [...ADJACENCY[nodeId]];
}

export function createInitialRouteDraft(): RouteNodeId[] {
  return [ROUTE_START];
}

export function getAppendableNeighbors(
  route: readonly RouteNodeId[],
): RouteNodeId[] {
  if (route.length === 0) {
    return [ROUTE_START];
  }

  const current = route[route.length - 1];
  if (isRouteDestination(current)) {
    return [];
  }

  const visited = new Set(route);
  return getNeighbors(current).filter((neighbor) => !visited.has(neighbor));
}

export function canAppendNode(
  route: readonly RouteNodeId[],
  next: RouteNodeId,
): boolean {
  return getAppendableNeighbors(route).includes(next);
}

export function appendRouteNode(
  route: readonly RouteNodeId[],
  next: RouteNodeId,
): RouteNodeId[] {
  if (!canAppendNode(route, next)) {
    return [...route];
  }

  return [...route, next];
}

export function undoRouteStep(route: readonly RouteNodeId[]): RouteNodeId[] {
  if (route.length <= 1) {
    return [ROUTE_START];
  }

  return route.slice(0, -1);
}

export function formatRouteText(route: readonly RouteNodeId[]): string {
  if (route.length === 0) {
    return ROUTE_NODE_LABELS[ROUTE_START];
  }

  return route.map((id) => ROUTE_NODE_LABELS[id]).join(' → ');
}

export function routesEqual(
  a: readonly RouteNodeId[],
  b: readonly RouteNodeId[],
): boolean {
  if (a.length !== b.length) {
    return false;
  }

  return a.every((node, index) => node === b[index]);
}

/**
 * Hidden solution check — only used on explicit submit.
 * Does not validate intermediate steps against the solution.
 */
export function isCorrectRoute(route: readonly RouteNodeId[]): boolean {
  return routesEqual(route, CORRECT_ROUTE);
}

export function hasReachedDestination(route: readonly RouteNodeId[]): boolean {
  if (route.length === 0) {
    return false;
  }

  return isRouteDestination(route[route.length - 1]);
}

export const INCORRECT_ROUTE_FEEDBACK =
  'Hm … deine Route passt noch nicht zu allen gesicherten Spuren. Schau dir deine Unterlagen noch einmal genauer an.';

export const CORRECT_ROUTE_FEEDBACK =
  'Holzlager. Natürlich. Die Spuren führen genau dorthin – und ich wusste es natürlich schon fast.';

export function normalizeRouteDraft(value: unknown): RouteNodeId[] {
  if (!Array.isArray(value) || value.length === 0) {
    return createInitialRouteDraft();
  }

  const nodes = value.filter(isRouteNodeId);
  if (nodes.length === 0 || nodes[0] !== ROUTE_START) {
    return createInitialRouteDraft();
  }

  const normalized: RouteNodeId[] = [ROUTE_START];
  for (let index = 1; index < nodes.length; index += 1) {
    const next = nodes[index];
    if (!canAppendNode(normalized, next)) {
      break;
    }
    normalized.push(next);
    if (isRouteDestination(next)) {
      break;
    }
  }

  return normalized;
}
