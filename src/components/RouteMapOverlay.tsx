import {
  formatRouteText,
  getAppendableNeighbors,
  hasReachedDestination,
  isRouteDestination,
  ROUTE_EDGES,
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

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Spur rekonstruieren"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel route-map-overlay">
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
              viewBox="0 0 100 92"
              role="img"
              aria-label="Dorfkarte mit markierten Orten"
            >
              <rect
                x="1"
                y="1"
                width="98"
                height="90"
                rx="4"
                fill="#1a2f35"
                stroke="#3d5a63"
              />

              {ROUTE_EDGES.map(([a, b]) => {
                const from = ROUTE_NODE_POSITIONS[a];
                const to = ROUTE_NODE_POSITIONS[b];
                const key = a < b ? `${a}|${b}` : `${b}|${a}`;
                const selected = selectedEdgeKeys.has(key);
                return (
                  <line
                    key={key}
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
                );
              })}

              {(Object.keys(ROUTE_NODE_POSITIONS) as RouteNodeId[]).map(
                (nodeId) => {
                  const pos = ROUTE_NODE_POSITIONS[nodeId];
                  const label = ROUTE_NODE_LABELS[nodeId];
                  const className = nodeClassName({
                    nodeId,
                    route,
                    appendable,
                    solved,
                  });
                  const labelOffsetY =
                    pos.y < 20 ? 7.5 : pos.y > 70 ? -5.5 : 7.2;
                  const textAnchor =
                    pos.x <= 10 ? 'start' : pos.x >= 90 ? 'end' : 'middle';
                  const labelX =
                    pos.x <= 10 ? pos.x - 1.5 : pos.x >= 90 ? pos.x + 1.5 : pos.x;

                  return (
                    <g key={nodeId} className={className}>
                      <circle
                        className="route-map__hit"
                        cx={pos.x}
                        cy={pos.y}
                        r="5.2"
                        onClick={() => {
                          if (!solved) {
                            onSelectNode(nodeId);
                          }
                        }}
                      />
                      <circle
                        className="route-map__dot"
                        cx={pos.x}
                        cy={pos.y}
                        r="2.4"
                        pointerEvents="none"
                      />
                      <text
                        className="route-map__label"
                        x={labelX}
                        y={pos.y + labelOffsetY}
                        textAnchor={textAnchor}
                        pointerEvents="none"
                      >
                        {label}
                      </text>
                    </g>
                  );
                },
              )}
            </svg>
          </div>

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
            open={clues.length > 0}
          >
            <summary>Gesammelte Hinweise</summary>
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

          {feedback ? (
            <p className="route-map-overlay__feedback" aria-live="polite">
              {feedback}
            </p>
          ) : null}
        </div>

        <div className="route-map-overlay__actions">
          {!solved ? (
            <>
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
              <button
                type="button"
                className="overlay__primary"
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
