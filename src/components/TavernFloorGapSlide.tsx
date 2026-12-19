import { useId } from 'react';

/**
 * Subtle metal-framed glass-slide edge inside the tavern floorboard gap.
 * Scene space: 1024×1536 (same as tavern.png). Measured dark cavity ≈
 * x 46–59%, y 81.1–83.0% with a slight left→right downward slope.
 * Visible only while glassSlideTaken is false (wired by SceneView).
 */
export function TavernFloorGapSlide() {
  const uid = useId().replace(/:/g, '');
  const metalId = `${uid}-metal`;
  const sheenId = `${uid}-sheen`;
  const clipId = `${uid}-clip`;

  // Centerline along the upper lip of the dark cavity (px in 1024×1536).
  // Thin strip is built as a filled polygon: top ≈ lip, bottom ≈ into the gap.
  const top = [
    [476, 1248],
    [502, 1253],
    [533, 1260],
    [563, 1266],
    [589, 1272],
    [604, 1275],
  ] as const;
  // ~4.5 px into the cavity (perpendicular to the crack slope).
  const bottom = [
    [603, 1280],
    [588, 1277],
    [562, 1271],
    [532, 1265],
    [501, 1258],
    [475, 1253],
  ] as const;

  const edgePoints = [...top, ...bottom]
    .map(([x, y]) => `${x},${y}`)
    .join(' ');

  // Slightly wider clip so the metal stays inside the painted crack shadow.
  const clipPoints = [
    [472, 1244],
    [505, 1250],
    [535, 1257],
    [565, 1263],
    [592, 1269],
    [608, 1273],
    [607, 1284],
    [590, 1280],
    [562, 1274],
    [532, 1268],
    [500, 1261],
    [471, 1256],
  ]
    .map(([x, y]) => `${x},${y}`)
    .join(' ');

  const centerline = top.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <svg
      className="tavern-floor-gap-slide"
      viewBox="0 0 1024 1536"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="35%">
          <stop offset="0%" stopColor="#9aa3ad" stopOpacity="0.35" />
          <stop offset="35%" stopColor="#d5dde6" stopOpacity="0.72" />
          <stop offset="62%" stopColor="#b7c0c9" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8e97a1" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="42%" stopColor="#f4f7fb" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="58%" stopColor="#e8eef5" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <polygon points={clipPoints} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <polygon
          className="tavern-floor-gap-slide__edge"
          points={edgePoints}
          fill={`url(#${metalId})`}
        />
        <polyline
          className="tavern-floor-gap-slide__sheen"
          points={centerline}
          fill="none"
          stroke={`url(#${sheenId})`}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
