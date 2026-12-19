type VillageDetailOverlayProps = {
  onClose: () => void;
};

/** Shared plaque under a miniature building: name + large number. */
function BuildingPlaque({
  x,
  y,
  name,
  number,
}: {
  x: number;
  y: number;
  name: string;
  number: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="-38"
        y="0"
        width="76"
        height="36"
        rx="6"
        fill="#3a2818"
        stroke="#c9a35a"
        strokeWidth="1.75"
      />
      <rect
        x="-34"
        y="3"
        width="68"
        height="30"
        rx="4"
        fill="#5a3d24"
        stroke="#e6d3a4"
        strokeWidth="0.75"
        opacity="0.95"
      />
      <text
        x="0"
        y="14"
        textAnchor="middle"
        fill="#f3ead7"
        fontSize="10"
        fontFamily="Segoe UI, sans-serif"
      >
        {name}
      </text>
      <text
        x="0"
        y="32"
        textAnchor="middle"
        fill="#f0c86a"
        fontSize="18"
        fontWeight="700"
        fontFamily="Segoe UI, sans-serif"
      >
        {number}
      </text>
    </g>
  );
}

/** Soft golden window panes. */
function WindowGlow({
  x,
  y,
  w = 7,
  h = 8,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
}) {
  return (
    <g className="village-map__window">
      <rect
        x={x - 1.5}
        y={y - 1.5}
        width={w + 3}
        height={h + 3}
        rx="1.5"
        fill="#f0b45a"
        opacity="0.35"
      />
      <rect x={x} y={y} width={w} height={h} rx="1" fill="#ffe29a" />
      <rect
        x={x + 1}
        y={y + 1}
        width={w - 2}
        height={h * 0.35}
        rx="0.5"
        fill="#fff6d4"
        opacity="0.7"
      />
    </g>
  );
}

function FirTree({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-2" y="10" width="4" height="8" rx="1" fill="#5a3d24" />
      <path d="M0 -14 L12 4 H-12 Z" fill="#2f5a45" />
      <path d="M0 -8 L10 8 H-10 Z" fill="#3a6e52" />
      <path d="M0 -2 L8 12 H-8 Z" fill="#4a8260" />
      <ellipse cx="0" cy="-10" rx="5" ry="2.2" fill="#f4f7fb" opacity="0.9" />
      <ellipse cx="-4" cy="0" rx="3.5" ry="1.6" fill="#f4f7fb" opacity="0.75" />
      <ellipse cx="4" cy="6" rx="3.2" ry="1.5" fill="#f4f7fb" opacity="0.7" />
    </g>
  );
}

export function VillageDetailOverlay({ onClose }: VillageDetailOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Miniaturdorf"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel village-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Miniaturdorf</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="village-detail-overlay__map" aria-hidden="false">
          <svg
            className="village-map"
            viewBox="0 0 320 360"
            role="img"
            aria-label="Dorfplan mit vier Gebäuden, Wegen und Kompass"
          >
            <defs>
              <linearGradient id="vd-landscape" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a3344" />
                <stop offset="22%" stopColor="#243f4f" />
                <stop offset="40%" stopColor="#3d5a68" />
                <stop offset="55%" stopColor="#6f8794" />
                <stop offset="68%" stopColor="#a9bec9" />
                <stop offset="82%" stopColor="#d7e3ea" />
                <stop offset="100%" stopColor="#eef4f8" />
              </linearGradient>
              <linearGradient id="vd-snow-field" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8f0f5" stopOpacity="0" />
                <stop offset="28%" stopColor="#e8f0f5" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#eef4f8" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#f4f8fb" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="vd-wood" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5e3a" />
                <stop offset="100%" stopColor="#5c3a22" />
              </linearGradient>
              <linearGradient id="vd-path" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d8c9a4" />
                <stop offset="100%" stopColor="#b9a57c" />
              </linearGradient>
              <radialGradient id="vd-magical" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#ffe6a8" stopOpacity="0.22" />
                <stop offset="70%" stopColor="#c9a35a" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#c9a35a" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Wooden model base / frame */}
            <rect width="320" height="360" rx="16" fill="#3a2818" />
            <rect
              x="8"
              y="8"
              width="304"
              height="344"
              rx="14"
              fill="url(#vd-wood)"
              stroke="#c9a35a"
              strokeWidth="2"
            />
            <rect
              x="16"
              y="16"
              width="288"
              height="328"
              rx="12"
              fill="#4a3220"
              stroke="#2a1a10"
              strokeWidth="1.5"
            />

            {/* Inner winter scene — continuous sky-to-snow landscape */}
            <rect
              x="22"
              y="22"
              width="276"
              height="278"
              rx="10"
              fill="url(#vd-landscape)"
            />
            <path
              d="M22 168
                 C58 152, 96 160, 128 154
                 C152 149, 172 146, 196 152
                 C228 160, 258 150, 298 158
                 L298 300 L22 300 Z"
              fill="url(#vd-snow-field)"
            />
            <path
              d="M22 198
                 C70 186, 110 194, 160 188
                 C210 182, 250 192, 298 186
                 L298 300 L22 300 Z"
              fill="#f2f6f9"
              opacity="0.55"
            />
            {/* Soft magical wash over the village ground */}
            <ellipse
              className="village-map__magic"
              cx="160"
              cy="180"
              rx="110"
              ry="90"
              fill="url(#vd-magical)"
            />

            {/* Light snow drifts */}
            <ellipse cx="55" cy="255" rx="28" ry="8" fill="#f7fafc" opacity="0.5" />
            <ellipse cx="265" cy="250" rx="30" ry="9" fill="#f7fafc" opacity="0.45" />
            <ellipse cx="160" cy="268" rx="42" ry="10" fill="#f7fafc" opacity="0.35" />

            {/* Connecting paths — same square as before */}
            <path
              d="M90 120 H230 V240 H90 Z"
              fill="none"
              stroke="#8a7350"
              strokeWidth="14"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M90 120 H230 V240 H90 Z"
              fill="none"
              stroke="url(#vd-path)"
              strokeWidth="8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M90 120 H230 V240 H90 Z"
              fill="none"
              stroke="#f4f7fb"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray="3 5"
              opacity="0.55"
            />

            {/* Decorative fir trees — clear of plaques and path corners */}
            <FirTree x={38} y={155} scale={0.85} />
            <FirTree x={282} y={158} scale={0.8} />
            <FirTree x={42} y={205} scale={0.7} />
            <FirTree x={278} y={208} scale={0.72} />

            {/* ——— Bäckerei (top left) ——— */}
            <g transform="translate(90 78)">
              <ellipse cx="0" cy="28" rx="36" ry="7" fill="#c5d4de" opacity="0.55" />
              {/* Building body */}
              <rect x="-28" y="-6" width="56" height="34" rx="3" fill="#7a4e32" stroke="#3a2818" strokeWidth="1.25" />
              <path d="M-34 -6 L0 -28 L34 -6 Z" fill="#5c3a22" stroke="#2a1a10" strokeWidth="1.25" />
              <path d="M-30 -8 L0 -24 L30 -8" fill="none" stroke="#f4f7fb" strokeWidth="3.5" strokeLinecap="round" />
              {/* Chimney */}
              <rect x="14" y="-30" width="8" height="14" rx="1" fill="#6a4530" />
              <rect x="12" y="-32" width="12" height="4" rx="1" fill="#f4f7fb" />
              {/* Door + windows */}
              <rect x="-6" y="8" width="12" height="18" rx="1.5" fill="#3a2818" />
              <WindowGlow x={-22} y={2} w={8} h={9} />
              <WindowGlow x={12} y={2} w={8} h={9} />
              {/* Bakery sign — bread */}
              <g transform="translate(0 -4)">
                <rect x="-14" y="-6" width="28" height="12" rx="2" fill="#c9a35a" stroke="#5c3a22" strokeWidth="1" />
                <ellipse cx="-4" cy="0" rx="5" ry="2.8" fill="#e8c48a" />
                <ellipse cx="5" cy="0" rx="4.5" ry="2.5" fill="#d4a86a" />
              </g>
            </g>
            <BuildingPlaque x={90} y={112} name="Bäckerei" number="4" />

            {/* ——— Postamt (top right) ——— */}
            <g transform="translate(230 78)">
              <ellipse cx="0" cy="28" rx="36" ry="7" fill="#c5d4de" opacity="0.55" />
              <rect x="-28" y="-4" width="56" height="32" rx="3" fill="#5a6e7a" stroke="#2a3a42" strokeWidth="1.25" />
              <path d="M-34 -4 L0 -26 L34 -4 Z" fill="#3d505a" stroke="#1a2a30" strokeWidth="1.25" />
              <path d="M-30 -6 L0 -22 L30 -6" fill="none" stroke="#f4f7fb" strokeWidth="3.5" strokeLinecap="round" />
              <rect x="-6" y="8" width="12" height="18" rx="1.5" fill="#2a1a10" />
              <WindowGlow x={-22} y={2} w={8} h={9} />
              <WindowGlow x={12} y={2} w={8} h={9} />
              {/* Envelope symbol */}
              <g transform="translate(0 -2)">
                <rect x="-11" y="-7" width="22" height="14" rx="1.5" fill="#f3ead7" stroke="#c9a35a" strokeWidth="1.25" />
                <path d="M-11 -7 L0 2 L11 -7" fill="none" stroke="#c9a35a" strokeWidth="1.25" />
              </g>
            </g>
            <BuildingPlaque x={230} y={112} name="Postamt" number="7" />

            {/* ——— Starthütte (bottom left) ——— */}
            <g transform="translate(90 218)">
              <ellipse cx="0" cy="28" rx="34" ry="7" fill="#c5d4de" opacity="0.55" />
              <rect x="-26" y="-2" width="52" height="30" rx="2.5" fill="#8b5e3a" stroke="#3a2818" strokeWidth="1.25" />
              {/* Log lines */}
              <line x1="-24" y1="6" x2="24" y2="6" stroke="#6a4530" strokeWidth="1" opacity="0.7" />
              <line x1="-24" y1="14" x2="24" y2="14" stroke="#6a4530" strokeWidth="1" opacity="0.7" />
              <path d="M-32 -2 L0 -24 L32 -2 Z" fill="#6a4530" stroke="#2a1a10" strokeWidth="1.25" />
              <path d="M-28 -4 L0 -20 L28 -4" fill="none" stroke="#f4f7fb" strokeWidth="3.5" strokeLinecap="round" />
              <rect x="10" y="-26" width="7" height="12" rx="1" fill="#5c3a22" />
              <rect x="8" y="-28" width="11" height="3.5" rx="1" fill="#f4f7fb" />
              <rect x="-6" y="8" width="12" height="18" rx="1.5" fill="#3a2818" />
              <circle cx="3" cy="17" r="1.2" fill="#c9a35a" />
              <WindowGlow x={-20} y={4} w={8} h={9} />
              <WindowGlow x={10} y={4} w={8} h={9} />
            </g>
            <BuildingPlaque x={90} y={252} name="Starthütte" number="1" />

            {/* ——— Glockenturm (bottom right) ——— */}
            <g transform="translate(230 210)">
              <ellipse cx="0" cy="36" rx="34" ry="7" fill="#c5d4de" opacity="0.55" />
              {/* Taller tower body */}
              <rect x="-16" y="-28" width="32" height="64" rx="2" fill="#6a5a4a" stroke="#3a2818" strokeWidth="1.25" />
              <rect x="-20" y="-36" width="40" height="12" rx="2" fill="#5a4a3a" stroke="#2a1a10" strokeWidth="1" />
              {/* Spire */}
              <path d="M-14 -36 L0 -58 L14 -36 Z" fill="#4a3a2a" stroke="#2a1a10" strokeWidth="1.25" />
              <path d="M-10 -38 L0 -52 L10 -38" fill="none" stroke="#f4f7fb" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="0" cy="-58" r="2.2" fill="#c9a35a" />
              {/* Clock face */}
              <circle cx="0" cy="-12" r="10" fill="#f3ead7" stroke="#c9a35a" strokeWidth="1.75" />
              <circle cx="0" cy="-12" r="1.4" fill="#3a2818" />
              <line x1="0" y1="-12" x2="0" y2="-19" stroke="#3a2818" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="-12" x2="5" y2="-10" stroke="#3a2818" strokeWidth="1.25" strokeLinecap="round" />
              {/* Door + side windows */}
              <rect x="-7" y="16" width="14" height="18" rx="1.5" fill="#2a1a10" />
              <WindowGlow x={-13} y={4} w={6} h={8} />
              <WindowGlow x={7} y={4} w={6} h={8} />
              <WindowGlow x={-5} y={-30} w={10} h={6} />
            </g>
            <BuildingPlaque x={230} y={252} name="Glockenturm" number="2" />

            {/* Compass — same position and orientation; labels clear of needle */}
            <g transform="translate(160 330)">
              <circle r="24" fill="#3a2818" stroke="#c9a35a" strokeWidth="2" />
              <circle r="19" fill="#1a2f35" stroke="#8b5e3a" strokeWidth="1.25" />
              <polygon points="0,-8 3.2,-1 0,1 -3.2,-1" fill="#c9a35a" />
              <polygon points="0,8 3.2,1 0,-1 -3.2,1" fill="#6a7a82" />
              <circle cx="0" cy="0" r="2" fill="#f3ead7" />
              <text
                x="0"
                y="-13.5"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f3ead7"
                fontSize="10"
                fontWeight="700"
                fontFamily="Segoe UI, sans-serif"
              >
                N
              </text>
              <text
                x="14"
                y="1"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f3ead7"
                fontSize="10"
                fontWeight="700"
                fontFamily="Segoe UI, sans-serif"
              >
                O
              </text>
              <text
                x="0"
                y="15"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f3ead7"
                fontSize="10"
                fontWeight="700"
                fontFamily="Segoe UI, sans-serif"
              >
                S
              </text>
              <text
                x="-14"
                y="1"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f3ead7"
                fontSize="10"
                fontWeight="700"
                fontFamily="Segoe UI, sans-serif"
              >
                W
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
