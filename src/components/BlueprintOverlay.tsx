type BlueprintOverlayProps = {
  onClose: () => void;
};

/** Simple readable spur-gear outline for the workshop schematic. */
function gearOutlinePath(
  cx: number,
  cy: number,
  teeth: number,
  pitchRadius: number,
  toothDepth: number,
  rootInset: number,
): string {
  const tipR = pitchRadius + toothDepth;
  const rootR = Math.max(pitchRadius - rootInset, pitchRadius * 0.72);
  const step = (Math.PI * 2) / teeth;
  const tipHalf = step * 0.18;
  const rootHalf = step * 0.32;
  const parts: string[] = [];

  for (let i = 0; i < teeth; i += 1) {
    const base = i * step - Math.PI / 2;
    const angles = [
      { a: base - rootHalf, r: rootR },
      { a: base - tipHalf, r: tipR },
      { a: base + tipHalf, r: tipR },
      { a: base + rootHalf, r: rootR },
    ];

    for (const point of angles) {
      const x = cx + Math.cos(point.a) * point.r;
      const y = cy + Math.sin(point.a) * point.r;
      parts.push(
        `${parts.length === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`,
      );
    }
  }

  parts.push('Z');
  return parts.join(' ');
}

type SchematicGearProps = {
  cx: number;
  cy: number;
  teeth: number;
  pitchRadius: number;
  toothDepth?: number;
  rootInset?: number;
  hubRadius: number;
  ringRadius: number;
  stroke: string;
};

function SchematicGear({
  cx,
  cy,
  teeth,
  pitchRadius,
  toothDepth = 4.2,
  rootInset = 3.2,
  hubRadius,
  ringRadius,
  stroke,
}: SchematicGearProps) {
  return (
    <g>
      <path
        d={gearOutlinePath(cx, cy, teeth, pitchRadius, toothDepth, rootInset)}
        fill="rgba(26, 47, 53, 0.92)"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle
        cx={cx}
        cy={cy}
        r={ringRadius}
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
        opacity="0.85"
      />
      <circle
        cx={cx}
        cy={cy}
        r={hubRadius}
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
      />
      <text
        x={cx}
        y={cy + 4.5}
        textAnchor="middle"
        fill="#f3ead7"
        fontSize="13"
        fontWeight="700"
        fontFamily="Segoe UI, sans-serif"
      >
        {teeth}
      </text>
    </g>
  );
}

export function BlueprintOverlay({ onClose }: BlueprintOverlayProps) {
  // Pitch radii proportional to tooth counts so 12 and 24 mesh visually.
  const gear12 = { cx: 78, cy: 98, teeth: 12, pitch: 24, hub: 5.5, ring: 10 };
  const gear24 = {
    cx: gear12.cx + gear12.pitch + 44,
    cy: 98,
    teeth: 24,
    pitch: 44,
    hub: 7,
    ring: 13,
  };
  const gear18 = {
    cx: gear24.cx,
    cy: 208,
    teeth: 18,
    pitch: 33,
    hub: 6,
    ring: 11.5,
  };

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Technischer Bauplan"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel blueprint-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Technischer Bauplan</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="blueprint-overlay__scroll">
          <p className="blueprint-overlay__requirement">
            Bei acht Umdrehungen des Eingangsrads (Antrieb) muss das letzte Zahnrad genau
            drei Umdrehungen ausführen.
          </p>

          <svg
            className="blueprint-overlay__schematic"
            viewBox="0 0 340 280"
            role="img"
            aria-label="Schema des Diagnosemechanismus"
          >
            <defs>
              <pattern
                id="blueprint-grid"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 16 0 L 0 0 0 16"
                  fill="none"
                  stroke="#2d454c"
                  strokeWidth="0.6"
                  opacity="0.55"
                />
              </pattern>
            </defs>

            <rect
              x="10"
              y="10"
              width="320"
              height="260"
              rx="12"
              fill="#1a2f35"
              stroke="#3d5a63"
            />
            <rect
              x="10"
              y="10"
              width="320"
              height="260"
              rx="12"
              fill="url(#blueprint-grid)"
              opacity="0.55"
            />

            <text
              x="24"
              y="34"
              fill="#c9a35a"
              fontSize="13"
              fontWeight="650"
              fontFamily="Segoe UI, sans-serif"
            >
              Ebene A
            </text>

            <SchematicGear
              cx={gear12.cx}
              cy={gear12.cy}
              teeth={gear12.teeth}
              pitchRadius={gear12.pitch}
              hubRadius={gear12.hub}
              ringRadius={gear12.ring}
              stroke="#c4b79a"
            />
            <text
              x={gear12.cx}
              y={gear12.cy + gear12.pitch + 18}
              textAnchor="middle"
              fill="#d8c9a4"
              fontSize="11"
              fontFamily="Segoe UI, sans-serif"
            >
              Antrieb
            </text>

            <SchematicGear
              cx={gear24.cx}
              cy={gear24.cy}
              teeth={gear24.teeth}
              pitchRadius={gear24.pitch}
              hubRadius={gear24.hub}
              ringRadius={gear24.ring}
              stroke="#c9a35a"
            />
            {/* Label kept to the right so it does not collide with the shaft. */}
            <text
              x={gear24.cx + gear24.pitch + 14}
              y={gear24.cy + 4}
              fill="#d8c9a4"
              fontSize="11"
              fontFamily="Segoe UI, sans-serif"
            >
              Zwischenrad
            </text>

            {/* Shared shaft between levels — clear of the Zwischenrad label. */}
            <line
              x1={gear24.cx}
              y1={gear24.cy + gear24.hub}
              x2={gear18.cx}
              y2={gear18.cy - gear18.hub}
              stroke="#c9a35a"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text
              x={gear24.cx + 14}
              y={(gear24.cy + gear18.cy) / 2 + 4}
              fill="#c9a35a"
              fontSize="11"
              fontFamily="Segoe UI, sans-serif"
            >
              gemeinsame Welle
            </text>

            <text
              x="24"
              y="178"
              fill="#c9a35a"
              fontSize="13"
              fontWeight="650"
              fontFamily="Segoe UI, sans-serif"
            >
              Ebene B
            </text>

            <SchematicGear
              cx={gear18.cx}
              cy={gear18.cy}
              teeth={gear18.teeth}
              pitchRadius={gear18.pitch}
              hubRadius={gear18.hub}
              ringRadius={gear18.ring}
              stroke="#c9a35a"
            />

            {/* Neutral unknown placeholder — no tooth geometry or scale hint. */}
            <line
              x1={gear18.cx + gear18.pitch + 8}
              y1={gear18.cy}
              x2="236"
              y2={gear18.cy}
              stroke="#3d5a63"
              strokeWidth="2"
            />
            <rect
              x="238"
              y={gear18.cy - 30}
              width="78"
              height="60"
              rx="10"
              fill="none"
              stroke="#c4b79a"
              strokeWidth="2.4"
              strokeDasharray="5 4"
            />
            <rect
              x="267"
              y={gear18.cy - 10}
              width="20"
              height="20"
              fill="none"
              stroke="#c9a35a"
              strokeWidth="2"
            />
            <text
              x="277"
              y={gear18.cy - 38}
              textAnchor="middle"
              fill="#f3ead7"
              fontSize="14"
              fontWeight="700"
              fontFamily="Segoe UI, sans-serif"
            >
              ?
            </text>
            <text
              x="277"
              y={gear18.cy + 46}
              textAnchor="middle"
              fill="#d8c9a4"
              fontSize="10"
              fontFamily="Segoe UI, sans-serif"
            >
              quadratische Öffnung
            </text>
          </svg>

          <p className="blueprint-overlay__note">
            Das 24er- und das 18er-Zahnrad sitzen starr auf derselben Welle,
            aber auf unterschiedlichen Ebenen.
          </p>
        </div>
      </div>
    </div>
  );
}
