type VillageDetailOverlayProps = {
  onClose: () => void;
};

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
            <rect width="320" height="360" rx="16" fill="#1a2f35" />
            <rect
              x="18"
              y="18"
              width="284"
              height="324"
              rx="12"
              fill="#243a42"
              stroke="#3d5a63"
              strokeWidth="2"
            />

            {/* Paths forming a square */}
            <path
              d="M90 120 H230 V240 H90 Z"
              fill="none"
              stroke="#8f856f"
              strokeWidth="10"
              strokeLinejoin="round"
            />
            <path
              d="M90 120 H230 V240 H90 Z"
              fill="none"
              stroke="#c4b79a"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Buildings */}
            <g>
              <rect x="48" y="78" width="84" height="64" rx="8" fill="#2a4550" stroke="#c9a35a" strokeWidth="2" />
              <text x="90" y="104" textAnchor="middle" fill="#f3ead7" fontSize="12" fontFamily="Segoe UI, sans-serif">
                Bäckerei
              </text>
              <text x="90" y="126" textAnchor="middle" fill="#c9a35a" fontSize="22" fontWeight="700" fontFamily="Segoe UI, sans-serif">
                4
              </text>
            </g>

            <g>
              <rect x="188" y="78" width="84" height="64" rx="8" fill="#2a4550" stroke="#c9a35a" strokeWidth="2" />
              <text x="230" y="104" textAnchor="middle" fill="#f3ead7" fontSize="12" fontFamily="Segoe UI, sans-serif">
                Postamt
              </text>
              <text x="230" y="126" textAnchor="middle" fill="#c9a35a" fontSize="22" fontWeight="700" fontFamily="Segoe UI, sans-serif">
                7
              </text>
            </g>

            <g>
              <rect x="48" y="218" width="84" height="64" rx="8" fill="#2a4550" stroke="#c9a35a" strokeWidth="2" />
              <text x="90" y="244" textAnchor="middle" fill="#f3ead7" fontSize="12" fontFamily="Segoe UI, sans-serif">
                Starthütte
              </text>
              <text x="90" y="266" textAnchor="middle" fill="#c9a35a" fontSize="22" fontWeight="700" fontFamily="Segoe UI, sans-serif">
                1
              </text>
            </g>

            <g>
              <rect x="188" y="218" width="84" height="64" rx="8" fill="#2a4550" stroke="#c9a35a" strokeWidth="2" />
              <text x="230" y="244" textAnchor="middle" fill="#f3ead7" fontSize="12" fontFamily="Segoe UI, sans-serif">
                Glockenturm
              </text>
              <text x="230" y="266" textAnchor="middle" fill="#c9a35a" fontSize="22" fontWeight="700" fontFamily="Segoe UI, sans-serif">
                2
              </text>
            </g>

            {/* Compass */}
            <g transform="translate(160 330)">
              <circle r="22" fill="#16272e" stroke="#c9a35a" strokeWidth="2" />
              <text x="0" y="-8" textAnchor="middle" fill="#f3ead7" fontSize="11" fontWeight="700">
                N
              </text>
              <text x="10" y="4" textAnchor="middle" fill="#c4b79a" fontSize="11" fontWeight="700">
                O
              </text>
              <text x="0" y="16" textAnchor="middle" fill="#c4b79a" fontSize="11" fontWeight="700">
                S
              </text>
              <text x="-10" y="4" textAnchor="middle" fill="#c4b79a" fontSize="11" fontWeight="700">
                W
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
