type EvidenceDetailKind =
  | 'footprint'
  | 'shoe-sole'
  | 'paw-trail'
  | 'paw-reference';

type EvidenceDetailOverlayProps = {
  kind: EvidenceDetailKind;
  /** When false, paw-trail caption avoids package/crime-scene spoilers. */
  packageStoryKnown?: boolean;
  onClose: () => void;
};

function PawPrint({
  cx,
  cy,
  scale = 1,
  fill = '#3a2a20',
  stroke = '#d7c4a0',
}: {
  cx: number;
  cy: number;
  scale?: number;
  fill?: string;
  stroke?: string;
}) {
  const s = scale;
  return (
    <g>
      {/* Central pad with distinctive heart-ish notch */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={18 * s}
        ry={14 * s}
        fill={fill}
        stroke={stroke}
        strokeWidth={2}
      />
      <path
        d={`M ${cx - 6 * s} ${cy + 4 * s} Q ${cx} ${cy - 2 * s} ${cx + 6 * s} ${cy + 4 * s}`}
        fill="none"
        stroke={stroke}
        strokeWidth={1.5}
      />
      {/* Four toe pads: outer toes slightly farther — matching signature */}
      <ellipse
        cx={cx - 16 * s}
        cy={cy - 18 * s}
        rx={7 * s}
        ry={9 * s}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.5}
      />
      <ellipse
        cx={cx - 5 * s}
        cy={cy - 24 * s}
        rx={7 * s}
        ry={9 * s}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.5}
      />
      <ellipse
        cx={cx + 5 * s}
        cy={cy - 24 * s}
        rx={7 * s}
        ry={9 * s}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.5}
      />
      <ellipse
        cx={cx + 16 * s}
        cy={cy - 18 * s}
        rx={7 * s}
        ry={9 * s}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.5}
      />
    </g>
  );
}

function TreadIllustration({ kind }: { kind: 'footprint' | 'shoe-sole' }) {
  const title =
    kind === 'footprint' ? 'Fotografierter Schuhabdruck' : 'Sohlenprofil';

  return (
    <svg
      className="evidence-detail-overlay__illustration"
      viewBox="0 0 220 320"
      role="img"
      aria-label={title}
    >
      <rect
        x="8"
        y="8"
        width="204"
        height="304"
        rx="16"
        fill="#1a2f35"
        stroke="#3d5a63"
      />

      <path
        d="M70 36 C98 28, 136 30, 152 48 C168 70, 172 110, 168 150 C164 188, 158 230, 150 262 C142 286, 118 298, 96 294 C74 290, 58 270, 54 244 C48 208, 46 168, 48 128 C50 90, 54 58, 70 36 Z"
        fill="#2c2018"
        stroke="#c9a35a"
        strokeWidth="2"
      />

      <ellipse
        cx="108"
        cy="250"
        rx="28"
        ry="22"
        fill="none"
        stroke="#d7c4a0"
        strokeWidth="3"
      />
      <ellipse
        cx="108"
        cy="250"
        rx="12"
        ry="9"
        fill="#4a3428"
        stroke="#8f856f"
        strokeWidth="1.5"
      />

      <path
        d="M78 210 L108 196 L138 210"
        fill="none"
        stroke="#d7c4a0"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M76 190 L108 176 L140 190"
        fill="none"
        stroke="#d7c4a0"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M74 170 L108 156 L142 170"
        fill="none"
        stroke="#d7c4a0"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M86 132 L126 118"
        stroke="#c4b79a"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M84 116 L128 100"
        stroke="#c4b79a"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M86 100 L124 86"
        stroke="#c4b79a"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M88 70 C98 62, 118 62, 128 70"
        fill="none"
        stroke="#d7c4a0"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M84 82 C96 72, 120 72, 132 82"
        fill="none"
        stroke="#d7c4a0"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <text
        x="110"
        y="30"
        textAnchor="middle"
        fill="#c9a35a"
        fontSize="11"
        fontFamily="Segoe UI, sans-serif"
      >
        {kind === 'footprint' ? 'Spurfoto' : 'Sohle'}
      </text>
    </svg>
  );
}

function PawIllustration({ kind }: { kind: 'paw-trail' | 'paw-reference' }) {
  const title =
    kind === 'paw-trail' ? 'Pfotenspur am Dorfplatz' : 'Vergleichs-Pfotenabdruck';
  const isReference = kind === 'paw-reference';

  return (
    <svg
      className="evidence-detail-overlay__illustration"
      viewBox="0 0 220 320"
      role="img"
      aria-label={title}
    >
      <rect
        x="8"
        y="8"
        width="204"
        height="304"
        rx="16"
        fill="#1a2f35"
        stroke="#3d5a63"
      />

      {isReference ? (
        <>
          {/* Flour-dusted single clear print */}
          <rect
            x="40"
            y="70"
            width="140"
            height="200"
            rx="8"
            fill="#2a241c"
            stroke="#8f856f"
            strokeWidth="1"
          />
          <PawPrint cx={110} cy={180} scale={1.35} fill="#e8dcc4" stroke="#c9a35a" />
        </>
      ) : (
        <>
          {/* Trail leading away */}
          <PawPrint cx={70} cy={250} scale={0.85} />
          <PawPrint cx={110} cy={185} scale={0.95} />
          <PawPrint cx={145} cy={115} scale={1.05} />
          <path
            d="M70 270 Q110 200 145 90"
            fill="none"
            stroke="#5a4a3a"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
        </>
      )}

      <text
        x="110"
        y="30"
        textAnchor="middle"
        fill="#c9a35a"
        fontSize="11"
        fontFamily="Segoe UI, sans-serif"
      >
        {isReference ? 'Vergleich' : 'Spur'}
      </text>
    </svg>
  );
}

export function EvidenceDetailOverlay({
  kind,
  packageStoryKnown = false,
  onClose,
}: EvidenceDetailOverlayProps) {
  const title =
    kind === 'footprint'
      ? 'Fotografierter Schuhabdruck'
      : kind === 'shoe-sole'
        ? 'Schuhsohle'
        : kind === 'paw-trail'
          ? 'Pfotenspuren'
          : 'Pfotenabdrücke';

  const pawTrailCaption = packageStoryKnown
    ? 'Eine Reihe kleiner Pfotenabdrücke führt vom vermutlichen Ablageort des Pakets weg. Das zentrale Ballenmuster mit vier Zehen ist gut erkennbar.'
    : 'Eine Reihe kleiner Pfotenabdrücke führt vom Zaun am Dorfplatz weg. Das zentrale Ballenmuster mit vier Zehen ist gut erkennbar.';

  const caption =
    kind === 'footprint'
      ? 'Auf dem Foto ist ein deutliches Sohlenprofil zu erkennen: runder Absatz, drei schräge Querrillen und wellige Zehenstollen.'
      : kind === 'shoe-sole'
        ? 'Die schmutzige Sohle zeigt dasselbe Profil: runder Absatz, drei schräge Querrillen und wellige Zehenstollen.'
        : kind === 'paw-trail'
          ? pawTrailCaption
          : 'Mehlige Abdrücke mit demselben Ballen- und Zehenmuster wie die Spur am Dorfplatz. Noch fehlt, wem genau sie gehören.';

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel evidence-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">{title}</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="evidence-detail-overlay__scroll">
          {kind === 'paw-trail' || kind === 'paw-reference' ? (
            <PawIllustration kind={kind} />
          ) : (
            <TreadIllustration kind={kind} />
          )}
          <p className="evidence-detail-overlay__caption">{caption}</p>
        </div>
      </div>
    </div>
  );
}
