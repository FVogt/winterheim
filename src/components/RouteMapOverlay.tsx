import { useState } from 'react';
import {
  formatRouteText,
  getAppendableNeighbors,
  hasReachedDestination,
  isRouteDestination,
  ROUTE_EDGES,
  ROUTE_NODE_LABEL_LAYOUT,
  ROUTE_NODE_LABELS,
  ROUTE_NODE_POSITIONS,
  ROUTE_START,
  type RouteNodeId,
} from '../data/routeReconstruction';

type RoutePuzzleClue = {
  id: string;
  text: string;
  source: string;
};

type RouteMapOverlayProps = {
  route: RouteNodeId[];
  feedback: string | null;
  clues: RoutePuzzleClue[];
  solved: boolean;
  onClose: () => void;
  onSelectNode: (nodeId: RouteNodeId) => void;
  onUndo: () => void;
  onReset: () => void;
  onSubmit: () => void;
};

function nodeClassName(options: {
  nodeId: RouteNodeId;
  route: RouteNodeId[];
  appendable: Set<RouteNodeId>;
  solved: boolean;
}): string {
  const { nodeId, route, appendable, solved } = options;
  const onRoute = route.includes(nodeId);
  const isEndpoint = route[route.length - 1] === nodeId;
  const isStart = nodeId === ROUTE_START;
  const isDestination = isRouteDestination(nodeId);
  const canAppend = appendable.has(nodeId);

  return [
    'route-map__node',
    isStart ? 'route-map__node--start' : '',
    isDestination ? 'route-map__node--destination' : '',
    onRoute ? 'route-map__node--on-route' : '',
    isEndpoint ? 'route-map__node--endpoint' : '',
    canAppend && !solved ? 'route-map__node--appendable' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

function NodeLabel({
  nodeId,
  x,
  y,
}: {
  nodeId: RouteNodeId;
  x: number;
  y: number;
}) {
  const layout = ROUTE_NODE_LABEL_LAYOUT[nodeId];
  const labelX = x + layout.dx;
  const labelY = y + layout.dy;
  const lineHeight = 3.15;

  return (
    <text
      className="route-map__label"
      x={labelX}
      y={labelY}
      textAnchor={layout.anchor}
      pointerEvents="none"
    >
      {layout.lines.map((line, index) => (
        <tspan
          key={`${nodeId}-${index}`}
          x={labelX}
          dy={index === 0 ? 0 : lineHeight}
        >
          {line}
        </tspan>
      ))}
    </text>
  );
}

export function RouteMapOverlay({
  route,
  feedback,
  clues,
  solved,
  onClose,
  onSelectNode,
  onUndo,
  onReset,
  onSubmit,
}: RouteMapOverlayProps) {
  const [cluesOpen, setCluesOpen] = useState(false);
  const appendable = new Set(getAppendableNeighbors(route));
  const canSubmit = !solved && hasReachedDestination(route);
  const endpoint = route[route.length - 1] ?? ROUTE_START;
  const neighbors = getAppendableNeighbors(route);

  const selectedEdgeKeys = new Set<string>();
  for (let index = 1; index < route.length; index += 1) {
    const a = route[index - 1];
    const b = route[index];
    selectedEdgeKeys.add(a < b ? `${a}|${b}` : `${b}|${a}`);
  }

  const clueSummary =
    clues.length === 0
      ? 'Gesammelte Hinweise'
      : `Gesammelte Hinweise (${clues.length})`;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Spur rekonstruieren"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel route-map-overlay" data-solved={solved}>
        <div className="overlay__header">
          <h2 className="overlay__title">Spur rekonstruieren</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="route-map-overlay__scroll">
          <p className="route-map-overlay__intro">
            Rekonstruiere den Weg des Hundes von der Bank zu einem möglichen
            Versteck. Keine markierte Stelle wird zweimal betreten.
          </p>

          <p className="route-map-overlay__route" aria-live="polite">
            <span className="route-map-overlay__route-label">Route:</span>{' '}
            {formatRouteText(route)}
          </p>

          <div className="route-map" aria-hidden={false}>
            <svg
              className="route-map__svg"
              viewBox="0 0 100 78"
              role="img"
              aria-label="Dorfkarte mit markierten Orten"
            >
              <defs>
                <linearGradient
                  id="routeMapParchment"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#efe0be" />
                  <stop offset="45%" stopColor="#e4d1a6" />
                  <stop offset="100%" stopColor="#d4bc88" />
                </linearGradient>
                <radialGradient id="routeMapGlow" cx="50%" cy="48%" r="55%">
                  <stop offset="0%" stopColor="#fff6d4" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#fff6d4" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect
                width="100"
                height="78"
                rx="3.2"
                fill="url(#routeMapParchment)"
              />
              <rect
                x="1.5"
                y="1.5"
                width="97"
                height="75"
                rx="2.5"
                fill="none"
                stroke="#8b6914"
                strokeWidth="1.05"
              />
              <rect
                x="2.9"
                y="2.9"
                width="94.2"
                height="72.2"
                rx="1.9"
                fill="none"
                stroke="#c9a35a"
                strokeWidth="0.4"
                opacity="0.7"
              />
              <ellipse
                cx="50"
                cy="39"
                rx="40"
                ry="32"
                fill="url(#routeMapGlow)"
              />

              {ROUTE_EDGES.map(([a, b]) => {
                const from = ROUTE_NODE_POSITIONS[a];
                const to = ROUTE_NODE_POSITIONS[b];
                const key = a < b ? `${a}|${b}` : `${b}|${a}`;
                const selected = selectedEdgeKeys.has(key);
                return (
                  <g key={key}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      className="route-map__edge-shadow"
                    />
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      className={
                        selected
                          ? 'route-map__edge route-map__edge--selected'
                          : 'route-map__edge'
                      }
                    />
                  </g>
                );
              })}

              {(Object.keys(ROUTE_NODE_POSITIONS) as RouteNodeId[]).map(
                (nodeId) => {
                  const pos = ROUTE_NODE_POSITIONS[nodeId];
                  const className = nodeClassName({
                    nodeId,
                    route,
                    appendable,
                    solved,
                  });
                  const isDestination = isRouteDestination(nodeId);

                  return (
                    <g key={nodeId} className={className}>
                      <circle
                        className="route-map__hit"
                        cx={pos.x}
                        cy={pos.y}
                        r="5.4"
                        onClick={() => {
                          if (!solved) {
                            onSelectNode(nodeId);
                          }
                        }}
                      />
                      {isDestination ? (
                        <rect
                          className="route-map__destination-mark"
                          x={pos.x - 2.35}
                          y={pos.y - 2.35}
                          width="4.7"
                          height="4.7"
                          rx="0.55"
                          transform={`rotate(45 ${pos.x} ${pos.y})`}
                          pointerEvents="none"
                        />
                      ) : (
                        <circle
                          className="route-map__dot"
                          cx={pos.x}
                          cy={pos.y}
                          r="2.35"
                          pointerEvents="none"
                        />
                      )}
                      <NodeLabel nodeId={nodeId} x={pos.x} y={pos.y} />
                    </g>
                  );
                },
              )}
            </svg>
          </div>

          <ul className="route-map-overlay__legend" aria-label="Kartenlegende">
            <li>
              <span
                className="route-map-overlay__legend-swatch route-map-overlay__legend-swatch--start"
                aria-hidden="true"
              />
              Start
            </li>
            <li>
              <span
                className="route-map-overlay__legend-swatch route-map-overlay__legend-swatch--visited"
                aria-hidden="true"
              />
              Besucht
            </li>
            <li>
              <span
                className="route-map-overlay__legend-swatch route-map-overlay__legend-swatch--current"
                aria-hidden="true"
              />
              Aktuell
            </li>
            <li>
              <span
                className="route-map-overlay__legend-swatch route-map-overlay__legend-swatch--next"
                aria-hidden="true"
              />
              Wählbar
            </li>
            <li>
              <span
                className="route-map-overlay__legend-swatch route-map-overlay__legend-swatch--destination"
                aria-hidden="true"
              />
              Mögl. Ziel
            </li>
            <li>
              <span
                className="route-map-overlay__legend-swatch route-map-overlay__legend-swatch--route"
                aria-hidden="true"
              />
              Route
            </li>
          </ul>

          {!solved && neighbors.length > 0 ? (
            <div
              className="route-map-overlay__neighbors"
              role="group"
              aria-label="Mögliche nächste Orte"
            >
              <p className="route-map-overlay__neighbors-label">
                Weiter von {ROUTE_NODE_LABELS[endpoint]}:
              </p>
              <div className="route-map-overlay__neighbor-list">
                {neighbors.map((nodeId) => (
                  <button
                    key={nodeId}
                    type="button"
                    className="route-map-overlay__neighbor"
                    onClick={() => onSelectNode(nodeId)}
                  >
                    {ROUTE_NODE_LABELS[nodeId]}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <details
            className="route-map-overlay__clues"
            open={cluesOpen}
            onToggle={(event) => {
              setCluesOpen(event.currentTarget.open);
            }}
          >
            <summary>
              <span className="route-map-overlay__clues-title">{clueSummary}</span>
              <span className="route-map-overlay__clues-hint">
                {cluesOpen ? 'einklappen' : 'aufklappen'}
              </span>
            </summary>
            {clues.length === 0 ? (
              <p className="route-map-overlay__clues-empty">
                Du hast noch keine Hinweise zur Route gesammelt.
              </p>
            ) : (
              <ul className="route-map-overlay__clue-list">
                {clues.map((clue) => (
                  <li key={clue.id}>
                    <span className="route-map-overlay__clue-source">
                      {clue.source}
                    </span>
                    {clue.text}
                  </li>
                ))}
              </ul>
            )}
          </details>

        </div>

        <div className="route-map-overlay__actions">
          <div role="status">
            {feedback ? (
              <p className={`route-map-overlay__feedback route-map-overlay__feedback--${solved ? 'success' : 'error'}`}>
                {feedback}
              </p>
            ) : null}
          </div>
          {!solved ? (
            <>
              <div className="route-map-overlay__actions-row">
                <button
                  type="button"
                  className="route-map-overlay__secondary"
                  onClick={onUndo}
                  disabled={route.length <= 1}
                >
                  Schritt zurück
                </button>
                <button
                  type="button"
                  className="route-map-overlay__secondary"
                  onClick={onReset}
                  disabled={route.length <= 1}
                >
                  Route zurücksetzen
                </button>
              </div>
              <button
                type="button"
                className="overlay__primary route-map-overlay__verify"
                onClick={onSubmit}
                disabled={!canSubmit}
              >
                Route überprüfen
              </button>
            </>
          ) : (
            <button type="button" className="overlay__primary" onClick={onClose}>
              Weiter
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
