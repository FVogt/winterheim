import {
  FRAGMENT_BODY_PATH,
  FRAGMENT_TIP_LENGTH,
  MATCHING_ENGRAVING_Y,
  MATCHING_FRACTURE_PATH,
  MATCHING_FRACTURE_POINTS,
  SHAFT_HEIGHT,
  SPANNER_FRACTURE_PATH,
  SPANNER_FRACTURE_POINTS,
  buildFragmentBodyPath,
  pointsToPath,
} from '../data/fractureGeometry';

type SvgProps = {
  className?: string;
  title?: string;
};

/** Shared brass/gold metal for key and matching fragment. */
const METAL_STROKE = '#f0dca8';
const FRACTURE_EDGE = '#5a3a14';
const GROOVE = '#3d2a12';
const SPANNER_FILL = '#7a8a74';
const SPANNER_STROKE = '#c5d0bc';
const LABEL_FILL = '#c4b79a';

function metalFillUrl(gradientId: string): string {
  return `url(#${gradientId})`;
}

function MetalDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e0c07a" />
        <stop offset="45%" stopColor="#c9a35a" />
        <stop offset="100%" stopColor="#a8843d" />
      </linearGradient>
    </defs>
  );
}

/** Shared tip-local fragment graphic (attachment edge at x≈0). */
function FragmentShape({ metalId }: { metalId: string }) {
  return (
    <g>
      <path
        d={FRAGMENT_BODY_PATH}
        fill={metalFillUrl(metalId)}
        stroke={METAL_STROKE}
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      <path
        d={MATCHING_FRACTURE_PATH}
        fill="none"
        stroke={FRACTURE_EDGE}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <line
        x1={0.2}
        y1={MATCHING_ENGRAVING_Y}
        x2={FRAGMENT_TIP_LENGTH - 1}
        y2={MATCHING_ENGRAVING_Y}
        stroke={GROOVE}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Recognisable damaged W-03 key in tip-local space:
 * circular handle + solid shaft ending at the shared fracture (x≈0).
 * Object labels live in the comparison layout, not on the key itself.
 */
function DamagedKeyShape({ metalId }: { metalId: string }) {
  const shaftLeft = -54;
  const handleCx = shaftLeft - 13;
  const handleCy = SHAFT_HEIGHT / 2;
  const handleOuterR = 12;
  const handleStroke = 5;

  const shaftPath = [
    `M${shaftLeft},0`,
    `L${MATCHING_FRACTURE_POINTS[0][0]},${MATCHING_FRACTURE_POINTS[0][1]}`,
    ...MATCHING_FRACTURE_POINTS.slice(1).map(([x, y]) => `L${x},${y}`),
    `L${shaftLeft},${SHAFT_HEIGHT}`,
    'Z',
  ].join(' ');

  return (
    <g>
      <circle
        cx={handleCx}
        cy={handleCy}
        r={handleOuterR}
        fill="none"
        stroke={METAL_STROKE}
        strokeWidth={handleStroke}
      />
      <circle cx={handleCx} cy={handleCy} r="5" fill="#1a2f35" />

      <path
        d={shaftPath}
        fill={metalFillUrl(metalId)}
        stroke={METAL_STROKE}
        strokeWidth="0.8"
        strokeLinejoin="round"
      />

      <path
        d={MATCHING_FRACTURE_PATH}
        fill="none"
        stroke={FRACTURE_EDGE}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      <line
        x1={shaftLeft + 10}
        y1={MATCHING_ENGRAVING_Y}
        x2={-0.3}
        y2={MATCHING_ENGRAVING_Y}
        stroke={GROOVE}
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Tip-local bounds used to centre comparison compositions. */
const KEY_HANDLE_CX = -67;
const KEY_HANDLE_OUTER = 12 + 2.5; // radius + half stroke
const KEY_LEFT = KEY_HANDLE_CX - KEY_HANDLE_OUTER;
const KEY_RIGHT = 0.4;
const FRAGMENT_RIGHT = FRAGMENT_TIP_LENGTH + 2;

function SpannerShape() {
  const notchDepth = 14;
  const damageCutout = [
    pointsToPath(SPANNER_FRACTURE_POINTS),
    `L${notchDepth},${SHAFT_HEIGHT}`,
    `L${notchDepth},0`,
    'Z',
  ].join(' ');

  return (
    <g>
      <path
        d="M0,0 H46 V16 H0 Z"
        fill={SPANNER_FILL}
        stroke={SPANNER_STROKE}
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
      <circle
        cx="60"
        cy="8"
        r="11"
        fill="none"
        stroke={SPANNER_STROKE}
        strokeWidth="4"
      />
      <circle cx="60" cy="8" r="4.5" fill="#1a2f35" />
      <path d={damageCutout} fill="#1a2f35" stroke="none" />
      <path
        d={SPANNER_FRACTURE_PATH}
        fill="none"
        stroke={FRACTURE_EDGE}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
    </g>
  );
}

function ObjectLabel({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={LABEL_FILL}
      fontSize="11"
      fontFamily="Georgia, 'Times New Roman', serif"
    >
      {children}
    </text>
  );
}

/** Metal fragment — inventory icon. */
export function MetalFragmentSvg({ className, title }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title ?? 'Metallfragment'}
    >
      {title ? <title>{title}</title> : null}
      <MetalDefs id="fracture-metal-fragment-icon" />
      <rect width="64" height="64" rx="12" fill="#243a42" />
      <g transform="translate(18 24) scale(2.1)">
        <FragmentShape metalId="fracture-metal-fragment-icon" />
      </g>
    </svg>
  );
}

/** W-03 key with broken tip — inventory icon. */
export function MaintenanceKeyW03Svg({ className, title }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title ?? 'Wartungsschlüssel W-03'}
    >
      {title ? <title>{title}</title> : null}
      <MetalDefs id="fracture-metal-key-icon" />
      <rect width="64" height="64" rx="12" fill="#243a42" />
      <g transform="translate(58 24) scale(0.42)">
        <DamagedKeyShape metalId="fracture-metal-key-icon" />
      </g>
      <text
        x="10"
        y="56"
        fill={METAL_STROKE}
        fontSize="8"
        fontFamily="Georgia, serif"
        fontWeight="700"
      >
        W-03
      </text>
    </svg>
  );
}

/**
 * Positive comparison: full damaged key + smaller tip fragment beside the break,
 * separated by a small gap. Fragment uses the same local geometry, translated only.
 */
export function MatchingFractureComparisonSvg({ className }: SvgProps) {
  const scale = 2.2;
  const gap = 6;
  const viewW = 320;
  const viewH = 150;
  const padding = 18;

  const localLeft = KEY_LEFT;
  const localRight = gap + FRAGMENT_RIGHT;
  const localWidth = localRight - localLeft;
  const available = viewW - padding * 2;
  const fittedScale = Math.min(scale, available / localWidth);

  const compositionMidLocal = (localLeft + localRight) / 2;
  const originX = viewW / 2 - compositionMidLocal * fittedScale;
  const originY = 58;

  const keyCenterLocalX = (KEY_LEFT + KEY_RIGHT) / 2;
  const fragmentCenterLocalX = gap + FRAGMENT_TIP_LENGTH / 2;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${viewW} ${viewH}`}
      role="img"
      aria-label="Passender Bruchvergleich"
    >
      <MetalDefs id="fracture-metal-match" />
      <rect width={viewW} height={viewH} rx="10" fill="#1a2f35" />

      <ObjectLabel
        x={originX + keyCenterLocalX * fittedScale}
        y={28}
      >
        W-03
      </ObjectLabel>
      <ObjectLabel
        x={originX + fragmentCenterLocalX * fittedScale}
        y={28}
      >
        Fragment
      </ObjectLabel>

      <g transform={`translate(${originX} ${originY}) scale(${fittedScale})`}>
        <DamagedKeyShape metalId="fracture-metal-match" />
        <g transform={`translate(${gap} 0)`}>
          <FragmentShape metalId="fracture-metal-match" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Negative comparison: identical fragment geometry beside Papa's spanner.
 * The spanner fracture does not match the fragment edge.
 */
export function MismatchedFractureComparisonSvg({ className }: SvgProps) {
  const scale = 2.05;
  const viewW = 320;
  const viewH = 150;
  const padding = 18;
  const pairGap = 28;

  const fragmentWidth = FRAGMENT_RIGHT;
  const spannerWidth = 60 + 11 + 2; // jaw centre + ring radius + stroke
  const localWidth = fragmentWidth + pairGap + spannerWidth;
  const fittedScale = Math.min(scale, (viewW - padding * 2) / localWidth);

  const fragmentOriginLocalX = 0;
  const spannerOriginLocalX = fragmentWidth + pairGap;
  const compositionMid =
    (fragmentOriginLocalX +
      fragmentWidth / 2 +
      spannerOriginLocalX +
      spannerWidth / 2) /
    2;
  const originX = viewW / 2 - compositionMid * fittedScale;
  const originY = 56;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${viewW} ${viewH}`}
      role="img"
      aria-label="Nicht passender Bruchvergleich"
    >
      <MetalDefs id="fracture-metal-mismatch" />
      <rect width={viewW} height={viewH} rx="10" fill="#1a2f35" />

      <ObjectLabel
        x={
          originX +
          (fragmentOriginLocalX + FRAGMENT_TIP_LENGTH / 2) * fittedScale
        }
        y={28}
      >
        Fragment
      </ObjectLabel>
      <ObjectLabel
        x={
          originX +
          (spannerOriginLocalX + spannerWidth / 2) * fittedScale
        }
        y={28}
      >
        Schraubenschlüssel
      </ObjectLabel>

      <g
        transform={`translate(${originX + fragmentOriginLocalX * fittedScale} ${originY}) scale(${fittedScale})`}
      >
        <FragmentShape metalId="fracture-metal-mismatch" />
      </g>
      <g
        transform={`translate(${originX + spannerOriginLocalX * fittedScale} ${originY - 4}) scale(${fittedScale})`}
      >
        <SpannerShape />
      </g>
    </svg>
  );
}

export function DamagedSpannerSvg({ className, title }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 72"
      role="img"
      aria-label={title ?? 'Beschädigter Schraubenschlüssel'}
    >
      {title ? <title>{title}</title> : null}
      <g transform="translate(8 20) scale(1.35)">
        <SpannerShape />
      </g>
    </svg>
  );
}

/** Tiny fragment marker for the maintenance key socket. */
export function SocketFragmentMark({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 28 20" aria-hidden="true">
      <MetalDefs id="fracture-metal-socket" />
      <g transform="translate(2 2) scale(1.1)">
        <path
          d={buildFragmentBodyPath()}
          fill={metalFillUrl('fracture-metal-socket')}
          stroke={METAL_STROKE}
          strokeWidth="0.7"
        />
        <path
          d={MATCHING_FRACTURE_PATH}
          fill="none"
          stroke={FRACTURE_EDGE}
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
