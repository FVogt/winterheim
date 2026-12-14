import {
  STENCIL_OPENING_CELL_FRACTION,
  STENCIL_OPENING_IDS,
  STENCIL_OPENINGS_NORTH,
  STENCIL_ORIENTATION_DEGREES,
  type StencilOrientation,
} from '../data/brassStencil';
import {
  floorPlanPointInPuzzleArea,
  getFloorPlanCellCenter,
  TAVERN_FLOOR_PLAN_DESTINATIONS,
  TAVERN_FLOOR_PLAN_PUZZLE_AREA,
  TAVERN_FLOOR_PLAN_VIEWBOX,
  type TavernFloorPlanDestinationId,
} from '../data/tavernFloorPlan';

type TavernFloorPlanDrawingProps = {
  className?: string;
  /** Accessible label for the drawing. */
  title?: string;
  /** When set, render the brass stencil over the square puzzle area. */
  stencilOrientation?: StencilOrientation | null;
};

const STROKE = '#5a4630';
const FILL_SOFT = 'rgba(90, 70, 40, 0.12)';
const FILL_MED = 'rgba(90, 70, 40, 0.22)';
const INK = '#3b2a18';
const BRASS_FILL = '#b0894a';
const BRASS_EDGE = '#8a6a32';
const BRASS_HIGHLIGHT = '#d4b06a';

/**
 * Shared schematic floor-plan drawing. Destination positions use the stable
 * puzzle-area cell centers so the stencil overlay stays aligned.
 */
export function TavernFloorPlanDrawing({
  className,
  title = 'Bauplan des Gasthauses',
  stencilOrientation = null,
}: TavernFloorPlanDrawingProps) {
  const { x, y, size } = TAVERN_FLOOR_PLAN_PUZZLE_AREA;
  const cell = size / 3;
  const puzzleCenterX = x + size / 2;
  const puzzleCenterY = y + size / 2;
  const rotationDegrees = stencilOrientation
    ? STENCIL_ORIENTATION_DEGREES[stencilOrientation]
    : 0;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${TAVERN_FLOOR_PLAN_VIEWBOX.width} ${TAVERN_FLOOR_PLAN_VIEWBOX.height}`}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>

      <text
        x={TAVERN_FLOOR_PLAN_VIEWBOX.width / 2}
        y={22}
        textAnchor="middle"
        fill={INK}
        fontSize="15"
        fontWeight="700"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        Gasthaus zum letzten Schluck
      </text>
      <text
        x={TAVERN_FLOOR_PLAN_VIEWBOX.width / 2}
        y={42}
        textAnchor="middle"
        fill="#6a4a28"
        fontSize="11"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        Grundriss · Erdgeschoss
      </text>

      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        fill="rgba(255, 248, 230, 0.35)"
        stroke={STROKE}
        strokeWidth="2.2"
        rx="2"
      />

      <rect
        x={x - 4}
        y={y - 4}
        width={size + 8}
        height={size + 8}
        fill="none"
        stroke={STROKE}
        strokeWidth="1"
        opacity="0.35"
        rx="3"
      />
      <path
        d={`M${x + size * 0.72} ${y + size + 0.5} h${size * 0.12}`}
        stroke={STROKE}
        strokeWidth="3.5"
        strokeLinecap="square"
        opacity="0.55"
      />

      {TAVERN_FLOOR_PLAN_DESTINATIONS.map((destination) => {
        const center = getFloorPlanCellCenter(destination.col, destination.row);
        const point = floorPlanPointInPuzzleArea(center.x, center.y);
        return (
          <DestinationGlyph
            key={destination.id}
            id={destination.id}
            label={destination.label}
            cx={point.x}
            cy={point.y}
            cellSize={cell}
          />
        );
      })}

      {stencilOrientation ? (
        <g
          transform={`rotate(${rotationDegrees} ${puzzleCenterX} ${puzzleCenterY})`}
        >
          <BrassStencilPlate
            x={x}
            y={y}
            size={size}
            cell={cell}
            counterRotationDegrees={-rotationDegrees}
          />
        </g>
      ) : null}

      <CompassRose
        cx={TAVERN_FLOOR_PLAN_VIEWBOX.width / 2}
        cy={y + size + 48}
      />
    </svg>
  );
}

type BrassStencilPlateProps = {
  x: number;
  y: number;
  size: number;
  cell: number;
  counterRotationDegrees: number;
};

function BrassStencilPlate({
  x,
  y,
  size,
  cell,
  counterRotationDegrees,
}: BrassStencilPlateProps) {
  const openingSize = cell * STENCIL_OPENING_CELL_FRACTION;
  const halfOpening = openingSize / 2;
  const plateCenterX = x + size / 2;
  const plateCenterY = y + size / 2;

  const holeRects = STENCIL_OPENING_IDS.map((openingId) => {
    const north = STENCIL_OPENINGS_NORTH[openingId];
    const center = getFloorPlanCellCenter(north.col, north.row);
    const point = floorPlanPointInPuzzleArea(center.x, center.y);
    return {
      openingId,
      cx: point.x,
      cy: point.y,
      x: point.x - halfOpening,
      y: point.y - halfOpening,
    };
  });

  const holePath = holeRects
    .map(
      (hole) =>
        `M${hole.x} ${hole.y} h${openingSize} v${openingSize} h${-openingSize} Z`,
    )
    .join(' ');

  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="brass-stencil-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={BRASS_HIGHLIGHT} />
          <stop offset="45%" stopColor={BRASS_FILL} />
          <stop offset="100%" stopColor={BRASS_EDGE} />
        </linearGradient>
      </defs>

      <path
        fill="url(#brass-stencil-fill)"
        fillRule="evenodd"
        d={`M${x} ${y} h${size} v${size} h${-size} Z ${holePath}`}
      />
      <rect
        x={x + 3}
        y={y + 3}
        width={size - 6}
        height={size - 6}
        fill="none"
        stroke={BRASS_HIGHLIGHT}
        strokeWidth="1.4"
        opacity="0.55"
        rx="2"
      />
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        fill="none"
        stroke={BRASS_EDGE}
        strokeWidth="2.4"
        rx="2"
      />

      {/* Orientation marker — points outward from the top edge when north-aligned */}
      <path
        d={`M${plateCenterX} ${y - 10} L${plateCenterX + 11} ${y + 4} L${plateCenterX - 11} ${y + 4} Z`}
        fill={BRASS_HIGHLIGHT}
        stroke={BRASS_EDGE}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {holeRects.map((hole) => {
        const towardCenterX = plateCenterX - hole.cx;
        const towardCenterY = plateCenterY - hole.cy;
        const distance = Math.hypot(towardCenterX, towardCenterY) || 1;
        const labelOffset = halfOpening + 9;
        const labelX = hole.cx + (towardCenterX / distance) * labelOffset;
        const labelY = hole.cy + (towardCenterY / distance) * labelOffset;

        return (
          <g key={hole.openingId}>
            <circle
              cx={labelX}
              cy={labelY}
              r={8.5}
              fill={BRASS_HIGHLIGHT}
              stroke={BRASS_EDGE}
              strokeWidth="1.2"
            />
            <text
              x={labelX}
              y={labelY + 3.5}
              textAnchor="middle"
              fill={INK}
              fontSize="11"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
              transform={`rotate(${counterRotationDegrees} ${labelX} ${labelY})`}
            >
              {hole.openingId}
            </text>
          </g>
        );
      })}
    </g>
  );
}

type DestinationGlyphProps = {
  id: TavernFloorPlanDestinationId;
  label: string;
  cx: number;
  cy: number;
  cellSize: number;
};

function DestinationGlyph({ id, label, cx, cy, cellSize }: DestinationGlyphProps) {
  const iconY = cy - cellSize * 0.12;
  const labelY = cy + cellSize * 0.28;

  return (
    <g>
      <DestinationIcon id={id} cx={cx} cy={iconY} scale={cellSize * 0.22} />
      <DestinationLabel
        label={label}
        x={cx}
        y={labelY}
        maxWidth={cellSize * 0.92}
      />
    </g>
  );
}

function DestinationIcon({
  id,
  cx,
  cy,
  scale,
}: {
  id: TavernFloorPlanDestinationId;
  cx: number;
  cy: number;
  scale: number;
}) {
  const s = scale;
  switch (id) {
    case 'bookshelf':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s * 0.9}
            y={-s * 0.75}
            width={s * 1.8}
            height={s * 1.5}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
          />
          <path
            d={`M${-s * 0.55} ${-s * 0.55} V${s * 0.55} M0 ${-s * 0.55} V${s * 0.55} M${s * 0.55} ${-s * 0.55} V${s * 0.55}`}
            stroke={STROKE}
            strokeWidth="1"
          />
        </g>
      );
    case 'window-sill':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s}
            y={-s * 0.7}
            width={s * 2}
            height={s * 1.2}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.2"
          />
          <path d={`M0 ${-s * 0.7} V${s * 0.5}`} stroke={STROKE} strokeWidth="1" />
          <path d={`M${-s} 0 H${s}`} stroke={STROKE} strokeWidth="1" />
        </g>
      );
    case 'kitchen':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s * 0.85}
            y={-s * 0.55}
            width={s * 1.7}
            height={s * 1.1}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
            rx="1"
          />
          <circle cx={-s * 0.25} cy={0} r={s * 0.22} fill="none" stroke={STROKE} strokeWidth="1" />
          <circle cx={s * 0.35} cy={0} r={s * 0.22} fill="none" stroke={STROKE} strokeWidth="1" />
        </g>
      );
    case 'mantel':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <path
            d={`M${-s} ${s * 0.35} H${s} M${-s * 0.75} ${s * 0.35} V${-s * 0.15} H${s * 0.75} V${s * 0.35}`}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.2"
          />
          <path
            d={`M${-s * 0.35} ${-s * 0.15} Q0 ${-s * 0.7} ${s * 0.35} ${-s * 0.15}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.1"
          />
        </g>
      );
    case 'door-shelf':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s * 0.7}
            y={-s * 0.35}
            width={s * 1.4}
            height={s * 0.85}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
          />
          <path
            d={`M${s * 0.55} ${-s * 0.9} V${s * 0.7} M${s * 0.55} ${-s * 0.9} H${s * 0.95}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.2"
          />
        </g>
      );
    case 'bench':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s}
            y={-s * 0.25}
            width={s * 2}
            height={s * 0.55}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
            rx="1"
          />
          <path
            d={`M${-s * 0.75} ${s * 0.3} V${s * 0.7} M${s * 0.75} ${s * 0.3} V${s * 0.7}`}
            stroke={STROKE}
            strokeWidth="1.2"
          />
        </g>
      );
    case 'barrels':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <ellipse cx={-s * 0.45} cy={0} rx={s * 0.4} ry={s * 0.55} fill={FILL_SOFT} stroke={STROKE} strokeWidth="1.2" />
          <ellipse cx={s * 0.45} cy={0} rx={s * 0.4} ry={s * 0.55} fill={FILL_SOFT} stroke={STROKE} strokeWidth="1.2" />
          <path d={`M${-s * 0.85} 0 H${-s * 0.05} M${s * 0.05} 0 H${s * 0.85}`} stroke={STROKE} strokeWidth="1" />
        </g>
      );
    case 'bar':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s}
            y={-s * 0.35}
            width={s * 2}
            height={s * 0.7}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
            rx="1"
          />
          <circle cx={-s * 0.35} cy={-s * 0.55} r={s * 0.18} fill="none" stroke={STROKE} strokeWidth="1" />
          <circle cx={s * 0.2} cy={-s * 0.55} r={s * 0.18} fill="none" stroke={STROKE} strokeWidth="1" />
        </g>
      );
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

function DestinationLabel({
  label,
  x,
  y,
  maxWidth,
}: {
  label: string;
  x: number;
  y: number;
  maxWidth: number;
}) {
  const lines = wrapLabel(label, maxWidth);
  const lineHeight = 11;

  return (
    <text
      x={x}
      y={y - ((lines.length - 1) * lineHeight) / 2}
      textAnchor="middle"
      fill={INK}
      fontSize="10.5"
      fontWeight="600"
      fontFamily="system-ui, sans-serif"
    >
      {lines.map((line, index) => (
        <tspan key={`${line}-${index}`} x={x} dy={index === 0 ? 0 : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

const EXPLICIT_LABEL_WRAPS: Record<string, readonly [string, string]> = {
  Küchenbereich: ['Küchen-', 'bereich'],
};

function wrapLabel(label: string, maxWidth: number): string[] {
  const explicit = EXPLICIT_LABEL_WRAPS[label];
  if (explicit) {
    const approxCharWidth = 6.1;
    const maxChars = Math.max(6, Math.floor(maxWidth / approxCharWidth));
    if (label.length <= maxChars) {
      return [label];
    }
    return [...explicit];
  }

  const approxCharWidth = 6.1;
  const maxChars = Math.max(6, Math.floor(maxWidth / approxCharWidth));
  if (label.length <= maxChars) {
    return [label];
  }

  const mid = Math.ceil(label.length / 2);
  return [label.slice(0, mid), label.slice(mid)];
}

function CompassRose({ cx, cy }: { cx: number; cy: number }) {
  const r = 22;
  return (
    <g transform={`translate(${cx} ${cy})`} aria-hidden="true">
      <circle cx={0} cy={0} r={r} fill="rgba(255,248,230,0.55)" stroke={STROKE} strokeWidth="1.4" />
      <circle cx={0} cy={0} r={r * 0.55} fill="none" stroke={STROKE} strokeWidth="0.8" opacity="0.55" />
      <path d={`M0 ${-r + 4} L4 2 L0 ${-6} L-4 2 Z`} fill={INK} />
      <path d={`M0 ${r - 4} L3 -1 L0 5 L-3 -1 Z`} fill={FILL_MED} stroke={STROKE} strokeWidth="0.6" />
      <path d={`M${-r + 4} 0 L-2 3 L-6 0 L-2 -3 Z`} fill={FILL_MED} stroke={STROKE} strokeWidth="0.6" />
      <path d={`M${r - 4} 0 L2 3 L6 0 L2 -3 Z`} fill={FILL_MED} stroke={STROKE} strokeWidth="0.6" />
      <text x={0} y={-r - 6} textAnchor="middle" fill={INK} fontSize="11" fontWeight="700">
        N
      </text>
      <text x={0} y={r + 14} textAnchor="middle" fill={INK} fontSize="10" fontWeight="600">
        S
      </text>
      <text x={-r - 9} y={4} textAnchor="middle" fill={INK} fontSize="10" fontWeight="600">
        W
      </text>
      <text x={r + 9} y={4} textAnchor="middle" fill={INK} fontSize="10" fontWeight="600">
        O
      </text>
    </g>
  );
}
