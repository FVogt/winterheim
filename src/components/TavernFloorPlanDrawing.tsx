import { useId } from 'react';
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

const STROKE = '#4a3620';
const FILL_SOFT = 'rgba(74, 54, 32, 0.1)';
const FILL_MED = 'rgba(74, 54, 32, 0.2)';
const INK = '#2e1f12';
const INK_MUTED = '#5c4328';

/**
 * Shared schematic floor-plan drawing. Destination positions use the stable
 * puzzle-area cell centers so the stencil overlay stays aligned.
 */
export function TavernFloorPlanDrawing({
  className,
  title = 'Bauplan des Gasthauses',
  stencilOrientation = null,
}: TavernFloorPlanDrawingProps) {
  const uid = useId().replace(/:/g, '');
  const { x, y, size } = TAVERN_FLOOR_PLAN_PUZZLE_AREA;
  const cell = size / 3;
  const puzzleCenterX = x + size / 2;
  const puzzleCenterY = y + size / 2;
  const rotationDegrees = stencilOrientation
    ? STENCIL_ORIENTATION_DEGREES[stencilOrientation]
    : 0;

  const paperGradId = `${uid}-paper`;
  const paperGrainId = `${uid}-grain`;
  const edgeShadeId = `${uid}-edge`;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${TAVERN_FLOOR_PLAN_VIEWBOX.width} ${TAVERN_FLOOR_PLAN_VIEWBOX.height}`}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>

      <defs>
        <linearGradient id={paperGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7ecd4" />
          <stop offset="38%" stopColor="#f0e0c0" />
          <stop offset="72%" stopColor="#e8d4ae" />
          <stop offset="100%" stopColor="#ddc497" />
        </linearGradient>
        <pattern
          id={paperGrainId}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.2" cy="1.5" r="0.45" fill="#8a6a3a" opacity="0.07" />
          <circle cx="4.4" cy="3.8" r="0.35" fill="#5a4020" opacity="0.05" />
          <circle cx="2.8" cy="5.2" r="0.3" fill="#a08050" opacity="0.06" />
        </pattern>
        <radialGradient id={edgeShadeId} cx="50%" cy="45%" r="68%">
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#5a4020" stopOpacity="0.16" />
        </radialGradient>
      </defs>

      {/* Document parchment face (within SVG; CSS panel adds outer mat). */}
      <rect
        x="4"
        y="4"
        width={TAVERN_FLOOR_PLAN_VIEWBOX.width - 8}
        height={TAVERN_FLOOR_PLAN_VIEWBOX.height - 8}
        rx="3"
        fill={`url(#${paperGradId})`}
      />
      <rect
        x="4"
        y="4"
        width={TAVERN_FLOOR_PLAN_VIEWBOX.width - 8}
        height={TAVERN_FLOOR_PLAN_VIEWBOX.height - 8}
        rx="3"
        fill={`url(#${paperGrainId})`}
      />
      <rect
        x="4"
        y="4"
        width={TAVERN_FLOOR_PLAN_VIEWBOX.width - 8}
        height={TAVERN_FLOOR_PLAN_VIEWBOX.height - 8}
        rx="3"
        fill={`url(#${edgeShadeId})`}
      />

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
        fill={INK_MUTED}
        fontSize="11"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        Grundriss · Erdgeschoss
      </text>

      {/* Decorative double border around the puzzle square */}
      <rect
        x={x - 5}
        y={y - 5}
        width={size + 10}
        height={size + 10}
        fill="none"
        stroke={STROKE}
        strokeWidth="1.1"
        opacity="0.4"
        rx="3"
      />
      <rect
        x={x - 2}
        y={y - 2}
        width={size + 4}
        height={size + 4}
        fill="none"
        stroke={STROKE}
        strokeWidth="0.7"
        opacity="0.28"
        rx="2"
      />
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        fill="rgba(255, 248, 230, 0.28)"
        stroke={STROKE}
        strokeWidth="2.2"
        rx="2"
      />
      {/* Corner ticks */}
      <path
        d={`M${x + 8} ${y} v6 M${x} ${y + 8} h6 M${x + size - 8} ${y} v6 M${x + size} ${y + 8} h-6 M${x + 8} ${y + size} v-6 M${x} ${y + size - 8} h6 M${x + size - 8} ${y + size} v-6 M${x + size} ${y + size - 8} h-6`}
        stroke={STROKE}
        strokeWidth="1.1"
        opacity="0.45"
        fill="none"
      />
      {/* Door threshold mark on south edge (unchanged meaning) */}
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
            uid={uid}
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
  uid: string;
  x: number;
  y: number;
  size: number;
  cell: number;
  counterRotationDegrees: number;
};

/**
 * Opaque brass plate with five openings. Opening positions/size come from
 * STENCIL_OPENINGS_NORTH + STENCIL_OPENING_CELL_FRACTION — do not change.
 */
function BrassStencilPlate({
  uid,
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

  const brassFillId = `${uid}-brass-fill`;
  const brassBrushId = `${uid}-brass-brush`;
  const brassPatinaId = `${uid}-brass-patina`;
  const brassBevelId = `${uid}-brass-bevel`;
  const labelDiscId = `${uid}-label-disc`;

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

  const platePath = `M${x} ${y} h${size} v${size} h${-size} Z ${holePath}`;

  // Soft contact shadow under the plate (static path — no animated filter).
  const shadowPad = 3.5;

  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id={brassFillId} x1="0.12" y1="0.08" x2="0.9" y2="0.95">
          <stop offset="0%" stopColor="#d7b874" />
          <stop offset="28%" stopColor="#c49a4e" />
          <stop offset="58%" stopColor="#a87838" />
          <stop offset="82%" stopColor="#8d642c" />
          <stop offset="100%" stopColor="#6f4e22" />
        </linearGradient>
        <pattern
          id={brassBrushId}
          width="3"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-28)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="5"
            stroke="#5a3e18"
            strokeWidth="0.55"
            opacity="0.14"
          />
          <line
            x1="1.5"
            y1="0"
            x2="1.5"
            y2="5"
            stroke="#f0d9a0"
            strokeWidth="0.4"
            opacity="0.1"
          />
        </pattern>
        <pattern
          id={brassPatinaId}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="4" r="1.1" fill="#4a3820" opacity="0.08" />
          <circle cx="10" cy="9" r="0.8" fill="#2a2010" opacity="0.06" />
          <circle cx="7" cy="2" r="0.55" fill="#e8c878" opacity="0.07" />
          <path
            d="M1 11.5 L5 12.2"
            stroke="#3a2a14"
            strokeWidth="0.45"
            opacity="0.1"
          />
        </pattern>
        <linearGradient id={brassBevelId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2dfa8" stopOpacity="0.7" />
          <stop offset="45%" stopColor="#c9a35a" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#5a4018" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={labelDiscId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e6cc88" />
          <stop offset="55%" stopColor="#c4a056" />
          <stop offset="100%" stopColor="#8a6428" />
        </radialGradient>
      </defs>

      {/* Contact shadow on parchment */}
      <path
        fill="rgba(40, 28, 12, 0.22)"
        fillRule="evenodd"
        d={`M${x + shadowPad} ${y + shadowPad} h${size} v${size} h${-size} Z ${holeRects
          .map(
            (hole) =>
              `M${hole.x + shadowPad * 0.35} ${hole.y + shadowPad * 0.35} h${openingSize} v${openingSize} h${-openingSize} Z`,
          )
          .join(' ')}`}
        opacity="0.85"
      />

      {/* Opaque brass body with openings */}
      <path fill={`url(#${brassFillId})`} fillRule="evenodd" d={platePath} />
      <path fill={`url(#${brassBrushId})`} fillRule="evenodd" d={platePath} />
      <path fill={`url(#${brassPatinaId})`} fillRule="evenodd" d={platePath} />

      {/* Outer bevel highlight + edge */}
      <rect
        x={x + 2.5}
        y={y + 2.5}
        width={size - 5}
        height={size - 5}
        fill="none"
        stroke={`url(#${brassBevelId})`}
        strokeWidth="1.6"
        opacity="0.85"
        rx="1.5"
      />
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        fill="none"
        stroke="#5a4018"
        strokeWidth="2.3"
        rx="2"
      />
      <rect
        x={x + 0.8}
        y={y + 0.8}
        width={size - 1.6}
        height={size - 1.6}
        fill="none"
        stroke="#e8d090"
        strokeWidth="0.7"
        opacity="0.35"
        rx="1.5"
      />

      {/* Recessed rims around openings */}
      {holeRects.map((hole) => (
        <g key={`${hole.openingId}-rim`}>
          <rect
            x={hole.x - 1.1}
            y={hole.y - 1.1}
            width={openingSize + 2.2}
            height={openingSize + 2.2}
            fill="none"
            stroke="#3d2a12"
            strokeWidth="1.5"
            opacity="0.55"
            rx="1"
          />
          <rect
            x={hole.x}
            y={hole.y}
            width={openingSize}
            height={openingSize}
            fill="none"
            stroke="#e8d090"
            strokeWidth="0.65"
            opacity="0.28"
            rx="0.5"
          />
        </g>
      ))}

      {/* Corner ornament flourishes (inspired by drawer stencil; non-clue) */}
      <CornerFlourish cx={x + 18} cy={y + 18} rotate={0} />
      <CornerFlourish cx={x + size - 18} cy={y + 18} rotate={90} />
      <CornerFlourish cx={x + size - 18} cy={y + size - 18} rotate={180} />
      <CornerFlourish cx={x + 18} cy={y + size - 18} rotate={270} />

      {/* Dimensional tip — north-facing when rotation is 0; stays in viewBox */}
      <path
        d={`M${plateCenterX} ${y - 9} L${plateCenterX + 10} ${y + 5} L${plateCenterX} ${y + 1.5} L${plateCenterX - 10} ${y + 5} Z`}
        fill="#d8b870"
        stroke="#5a4018"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d={`M${plateCenterX} ${y - 6.5} L${plateCenterX + 5.5} ${y + 2.5} L${plateCenterX} ${y + 0.5} L${plateCenterX - 5.5} ${y + 2.5} Z`}
        fill="#f0dca0"
        opacity="0.55"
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
              r={9}
              fill={`url(#${labelDiscId})`}
              stroke="#4a3214"
              strokeWidth="1.25"
            />
            <circle
              cx={labelX - 1.5}
              cy={labelY - 2}
              r={3.2}
              fill="#fff6d8"
              opacity="0.28"
            />
            <text
              x={labelX}
              y={labelY + 3.8}
              textAnchor="middle"
              fill="#1e140a"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="Georgia, 'Times New Roman', serif"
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

function CornerFlourish({
  cx,
  cy,
  rotate,
}: {
  cx: number;
  cy: number;
  rotate: number;
}) {
  return (
    <g
      transform={`translate(${cx} ${cy}) rotate(${rotate})`}
      opacity="0.42"
      fill="none"
      stroke="#5a4018"
      strokeWidth="0.85"
      strokeLinecap="round"
    >
      <path d="M0 0 q6 -2 10 4" />
      <path d="M0 0 q-2 6 4 10" />
      <path d="M2.5 2.5 q3 0 5 3" opacity="0.75" />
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

function DestinationGlyph({
  id,
  label,
  cx,
  cy,
  cellSize,
}: DestinationGlyphProps) {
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
            x={-s * 0.95}
            y={-s * 0.8}
            width={s * 1.9}
            height={s * 1.6}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
          />
          {/* Shelves */}
          <path
            d={`M${-s * 0.95} ${-s * 0.25} H${s * 0.95} M${-s * 0.95} ${s * 0.3} H${s * 0.95}`}
            stroke={STROKE}
            strokeWidth="0.9"
            opacity="0.7"
          />
          {/* Book spines */}
          <rect
            x={-s * 0.78}
            y={-s * 0.72}
            width={s * 0.28}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
          <rect
            x={-s * 0.42}
            y={-s * 0.72}
            width={s * 0.22}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
          <rect
            x={-s * 0.12}
            y={-s * 0.72}
            width={s * 0.32}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
          <rect
            x={s * 0.28}
            y={-s * 0.72}
            width={s * 0.24}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
          <rect
            x={-s * 0.7}
            y={-s * 0.18}
            width={s * 0.26}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
          <rect
            x={-s * 0.35}
            y={-s * 0.18}
            width={s * 0.3}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
          <rect
            x={s * 0.05}
            y={-s * 0.18}
            width={s * 0.22}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
          <rect
            x={s * 0.35}
            y={-s * 0.18}
            width={s * 0.28}
            height={s * 0.42}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
        </g>
      );
    case 'window-sill':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s * 1.05}
            y={-s * 0.75}
            width={s * 2.1}
            height={s * 1.35}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.25"
          />
          {/* Outer frame */}
          <rect
            x={-s * 0.88}
            y={-s * 0.58}
            width={s * 1.76}
            height={s * 1.0}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.05"
          />
          {/* Muntins / panes */}
          <path
            d={`M0 ${-s * 0.58} V${s * 0.42} M${-s * 0.88} ${-s * 0.08} H${s * 0.88}`}
            stroke={STROKE}
            strokeWidth="1"
          />
          {/* Sill ledge */}
          <path
            d={`M${-s * 1.05} ${s * 0.6} H${s * 1.05}`}
            stroke={STROKE}
            strokeWidth="1.4"
            strokeLinecap="square"
          />
        </g>
      );
    case 'kitchen':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s * 0.9}
            y={-s * 0.55}
            width={s * 1.8}
            height={s * 1.15}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
            rx="1"
          />
          {/* Stovetop burners */}
          <circle
            cx={-s * 0.35}
            cy={-s * 0.05}
            r={s * 0.24}
            fill="none"
            stroke={STROKE}
            strokeWidth="1"
          />
          <circle
            cx={s * 0.35}
            cy={-s * 0.05}
            r={s * 0.24}
            fill="none"
            stroke={STROKE}
            strokeWidth="1"
          />
          <circle
            cx={-s * 0.35}
            cy={-s * 0.05}
            r={s * 0.08}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.7"
          />
          <circle
            cx={s * 0.35}
            cy={-s * 0.05}
            r={s * 0.08}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.7"
          />
          {/* Pot on left burner */}
          <path
            d={`M${-s * 0.55} ${-s * 0.35} h${s * 0.4} v${-s * 0.12} M${-s * 0.42} ${-s * 0.47} h${s * 0.14}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
        </g>
      );
    case 'mantel':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          {/* Mantel shelf */}
          <path
            d={`M${-s * 1.05} ${s * 0.2} H${s * 1.05}`}
            stroke={STROKE}
            strokeWidth="1.6"
            strokeLinecap="square"
          />
          <path
            d={`M${-s * 0.95} ${s * 0.2} V${s * 0.45} H${s * 0.95} V${s * 0.2}`}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.1"
          />
          {/* Firebox opening */}
          <path
            d={`M${-s * 0.7} ${s * 0.2} V${-s * 0.05} H${s * 0.7} V${s * 0.2}`}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.15"
          />
          {/* Arch / flame suggestion */}
          <path
            d={`M${-s * 0.35} ${-s * 0.05} Q0 ${-s * 0.65} ${s * 0.35} ${-s * 0.05}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.1"
          />
          <path
            d={`M${-s * 0.15} ${s * 0.05} Q0 ${-s * 0.35} ${s * 0.15} ${s * 0.05}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
            opacity="0.75"
          />
        </g>
      );
    case 'door-shelf':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          {/* Small shelf / table */}
          <rect
            x={-s * 0.75}
            y={-s * 0.25}
            width={s * 1.35}
            height={s * 0.75}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.15"
          />
          <path
            d={`M${-s * 0.65} ${s * 0.5} V${s * 0.75} M${s * 0.4} ${s * 0.5} V${s * 0.75}`}
            stroke={STROKE}
            strokeWidth="1.1"
          />
          {/* Door leaf + jamb */}
          <path
            d={`M${s * 0.55} ${-s * 0.95} V${s * 0.75}`}
            stroke={STROKE}
            strokeWidth="1.35"
          />
          <path
            d={`M${s * 0.55} ${-s * 0.95} H${s * 1.0} V${s * 0.55}`}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.1"
          />
          <circle
            cx={s * 0.88}
            cy={-s * 0.15}
            r={s * 0.07}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.85"
          />
        </g>
      );
    case 'bench':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          {/* Seat */}
          <rect
            x={-s}
            y={-s * 0.2}
            width={s * 2}
            height={s * 0.42}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
            rx="1"
          />
          {/* Backrest */}
          <path
            d={`M${-s * 0.95} ${-s * 0.2} V${-s * 0.65} H${s * 0.95} V${-s * 0.2}`}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.1"
          />
          {/* Legs */}
          <path
            d={`M${-s * 0.8} ${s * 0.22} V${s * 0.7} M${s * 0.8} ${s * 0.22} V${s * 0.7}`}
            stroke={STROKE}
            strokeWidth="1.25"
          />
          <path
            d={`M${-s * 0.8} ${s * 0.55} H${s * 0.8}`}
            stroke={STROKE}
            strokeWidth="0.9"
            opacity="0.7"
          />
        </g>
      );
    case 'barrels':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <ellipse
            cx={-s * 0.45}
            cy={0}
            rx={s * 0.42}
            ry={s * 0.58}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.2"
          />
          <ellipse
            cx={s * 0.45}
            cy={0}
            rx={s * 0.42}
            ry={s * 0.58}
            fill={FILL_SOFT}
            stroke={STROKE}
            strokeWidth="1.2"
          />
          {/* Metal hoops */}
          <path
            d={`M${-s * 0.85} ${-s * 0.25} Q${-s * 0.45} ${-s * 0.32} ${-s * 0.05} ${-s * 0.25}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.05"
          />
          <path
            d={`M${-s * 0.85} ${s * 0.25} Q${-s * 0.45} ${s * 0.32} ${-s * 0.05} ${s * 0.25}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.05"
          />
          <path
            d={`M${s * 0.05} ${-s * 0.25} Q${s * 0.45} ${-s * 0.32} ${s * 0.85} ${-s * 0.25}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.05"
          />
          <path
            d={`M${s * 0.05} ${s * 0.25} Q${s * 0.45} ${s * 0.32} ${s * 0.85} ${s * 0.25}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.05"
          />
        </g>
      );
    case 'bar':
      return (
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x={-s}
            y={-s * 0.3}
            width={s * 2}
            height={s * 0.7}
            fill={FILL_MED}
            stroke={STROKE}
            strokeWidth="1.2"
            rx="1"
          />
          {/* Front panel lines */}
          <path
            d={`M${-s * 0.55} ${-s * 0.12} V${s * 0.28} M0 ${-s * 0.12} V${s * 0.28} M${s * 0.55} ${-s * 0.12} V${s * 0.28}`}
            stroke={STROKE}
            strokeWidth="0.85"
            opacity="0.75"
          />
          {/* Top rail */}
          <path
            d={`M${-s} ${-s * 0.3} H${s}`}
            stroke={STROKE}
            strokeWidth="1.5"
          />
          {/* Glasses / mugs on counter */}
          <path
            d={`M${-s * 0.45} ${-s * 0.55} h${s * 0.22} v${s * 0.22} h${-s * 0.22} Z`}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.9"
          />
          <path
            d={`M${s * 0.1} ${-s * 0.58} h${s * 0.2} v${s * 0.25} h${-s * 0.2} Z`}
            fill="none"
            stroke={STROKE}
            strokeWidth="0.9"
          />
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
  const lineHeight = 11.5;

  return (
    <text
      x={x}
      y={y - ((lines.length - 1) * lineHeight) / 2}
      textAnchor="middle"
      fill={INK}
      fontSize="11"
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
    const approxCharWidth = 6.0;
    const maxChars = Math.max(6, Math.floor(maxWidth / approxCharWidth));
    if (label.length <= maxChars) {
      return [label];
    }
    return [...explicit];
  }

  const approxCharWidth = 6.0;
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
      <circle
        cx={0}
        cy={0}
        r={r}
        fill="rgba(255,248,230,0.62)"
        stroke={STROKE}
        strokeWidth="1.45"
      />
      <circle
        cx={0}
        cy={0}
        r={r * 0.55}
        fill="none"
        stroke={STROKE}
        strokeWidth="0.85"
        opacity="0.55"
      />
      <path d={`M0 ${-r + 4} L4 2 L0 ${-6} L-4 2 Z`} fill={INK} />
      <path
        d={`M0 ${r - 4} L3 -1 L0 5 L-3 -1 Z`}
        fill={FILL_MED}
        stroke={STROKE}
        strokeWidth="0.6"
      />
      <path
        d={`M${-r + 4} 0 L-2 3 L-6 0 L-2 -3 Z`}
        fill={FILL_MED}
        stroke={STROKE}
        strokeWidth="0.6"
      />
      <path
        d={`M${r - 4} 0 L2 3 L6 0 L2 -3 Z`}
        fill={FILL_MED}
        stroke={STROKE}
        strokeWidth="0.6"
      />
      <text
        x={0}
        y={-r - 6}
        textAnchor="middle"
        fill={INK}
        fontSize="11"
        fontWeight="700"
      >
        N
      </text>
      <text
        x={0}
        y={r + 14}
        textAnchor="middle"
        fill={INK}
        fontSize="10"
        fontWeight="600"
      >
        S
      </text>
      <text
        x={-r - 9}
        y={4}
        textAnchor="middle"
        fill={INK}
        fontSize="10"
        fontWeight="600"
      >
        W
      </text>
      <text
        x={r + 9}
        y={4}
        textAnchor="middle"
        fill={INK}
        fontSize="10"
        fontWeight="600"
      >
        O
      </text>
    </g>
  );
}
