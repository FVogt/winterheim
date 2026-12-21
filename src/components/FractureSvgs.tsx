import {
  FRAGMENT_BODY_PATH,
  FRAGMENT_TIP_LENGTH,
  MATCHING_ENGRAVING_Y,
  MATCHING_FRACTURE_PATH,
  MATCHING_FRACTURE_POINTS,
  SHAFT_HEIGHT,
  SPANNER_FRACTURE_PATH,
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
const LABEL_FILL = '#ffe3aa';

function metalFillUrl(gradientId: string): string {
  return `url(#${gradientId})`;
}

function MetalDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#985220" />
        <stop offset=".18" stopColor="#ffe5a0" />
        <stop offset=".36" stopColor="#cf9142" />
        <stop offset=".62" stopColor="#ffdc84" />
        <stop offset=".91" stopColor="#99602b" />
        <stop offset="1" stopColor="#efbb68" />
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
        stroke={metalFillUrl(metalId)}
        strokeWidth={handleStroke}
      />
      <circle cx={handleCx} cy={handleCy} r="9" stroke="#ffe2a1" strokeWidth=".6" fill="none" />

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

      <rect x="-53" y="-2" width="7" height="20" rx="1" fill={metalFillUrl(metalId)} stroke={GROOVE} strokeWidth=".6" />
      <path d="M-51 -1v18 M-48 -1v18" stroke={METAL_STROKE} strokeWidth=".8" />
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
  return (
    <g>
      <path
        d={`${SPANNER_FRACTURE_PATH} H50 V0 Z`}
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
      <rect x="9" y="4" width="33" height="8" rx="4" fill="#485954" stroke={SPANNER_STROKE} strokeWidth=".7" />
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

/** Both lenses trace the source polylines at the same scale. */
function ComparisonPlate({ left, right }: { left: string; right: string }) {
  return (
    <g aria-hidden="true">
      <rect width="320" height="256" fill="#143337" />
      {Array.from({ length: 31 }, (_, i) => (
        <path key={i} d={`M${10 + i * 10} 110v${i % 5 ? 4 : 9}`} stroke="#d4ae71" />
      ))}
      <path d="M10 110H310 M10 133H85 M235 133H310" stroke="#d4ae71" />
      <ObjectLabel x={160} y={138}>Bruchprofile · Detail</ObjectLabel>
      {[left, right].map((edge, index) => (
        <g key={index} transform={`translate(${index ? 234 : 86} 198)`}>
          <circle r="49" fill="#091e24" stroke="#ad7442" strokeWidth="5" />
          <circle r="47" fill="none" stroke="#ffe3a2" strokeWidth="1.5" />
          {[-30, -15, 0, 15, 30].map(y => (
            <path key={y} d={`M-32 ${y}h64`} stroke="#467078" strokeDasharray="3 2" />
          ))}
          <path d="M0 -46V46" stroke="#799798" strokeDasharray="2 3" />
          <path d={edge} transform="translate(0 -38) scale(4.75)" fill="none"
            stroke="#ffe09b" strokeWidth=".8" strokeLinejoin="round" />
          <path d="M-39 -13Q-32 -34 -13 -39" stroke="#fff9dd" opacity=".5" strokeWidth="3" fill="none" />
        </g>
      ))}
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
      fontSize="14"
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
      <g transform="translate(18 12) scale(2.5)">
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
  const viewH = 256;
  const padding = 18;

  const localLeft = KEY_LEFT;
  const localRight = gap + FRAGMENT_RIGHT;
  const localWidth = localRight - localLeft;
  const available = viewW - padding * 2;
  const fittedScale = Math.min(scale, available / localWidth);

  const compositionMidLocal = (localLeft + localRight) / 2;
  const originX = viewW / 2 - compositionMidLocal * fittedScale;
  const originY = 54;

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
      <ComparisonPlate left={MATCHING_FRACTURE_PATH} right={MATCHING_FRACTURE_PATH} />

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
  const viewH = 256;
  const padding = 18;
  const pairGap = 28;

  const fragmentWidth = FRAGMENT_RIGHT;
  const spannerWidth = 60 + 11 + 2; // jaw centre + ring radius + stroke
  const localWidth = fragmentWidth + pairGap + spannerWidth;
  const fittedScale = Math.min(scale, (viewW - padding * 2) / localWidth);

  const fragmentOriginLocalX = 0;
  const spannerOriginLocalX = fragmentWidth + pairGap;
  const compositionMid = localWidth / 2;
  const originX = viewW / 2 - compositionMid * fittedScale;
  const originY = 54;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${viewW} ${viewH}`}
      role="img"
      aria-label="Nicht passender Bruchvergleich"
    >
      <MetalDefs id="fracture-metal-mismatch" />
      <ComparisonPlate left={MATCHING_FRACTURE_PATH} right={SPANNER_FRACTURE_PATH} />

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
    <svg className={className} width="30" height="30" viewBox="-4 -2 20 20" aria-hidden="true">
      <MetalDefs id="fracture-metal-socket" />
      <FragmentShape metalId="fracture-metal-socket" />
    </svg>
  );
}
