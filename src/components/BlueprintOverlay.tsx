type BlueprintOverlayProps = {
  onClose: () => void;
};

export function BlueprintOverlay({ onClose }: BlueprintOverlayProps) {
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
            Bei acht Umdrehungen des Antriebsrads muss das letzte Zahnrad genau
            drei Umdrehungen ausführen.
          </p>

          <svg
            className="blueprint-overlay__schematic"
            viewBox="0 0 320 260"
            role="img"
            aria-label="Schema des Diagnosemechanismus"
          >
            <rect
              x="8"
              y="8"
              width="304"
              height="244"
              rx="12"
              fill="#1a2f35"
              stroke="#3d5a63"
            />

            <text
              x="24"
              y="36"
              fill="#c9a35a"
              fontSize="12"
              fontFamily="Segoe UI, sans-serif"
            >
              Ebene A
            </text>
            <circle
              cx="70"
              cy="88"
              r="28"
              fill="none"
              stroke="#c4b79a"
              strokeWidth="3"
            />
            <text
              x="70"
              y="92"
              textAnchor="middle"
              fill="#f3ead7"
              fontSize="11"
              fontFamily="Segoe UI, sans-serif"
            >
              12
            </text>
            <text
              x="70"
              y="130"
              textAnchor="middle"
              fill="#8f856f"
              fontSize="10"
              fontFamily="Segoe UI, sans-serif"
            >
              Antrieb
            </text>

            <circle
              cx="150"
              cy="88"
              r="40"
              fill="none"
              stroke="#c9a35a"
              strokeWidth="3"
            />
            <text
              x="150"
              y="92"
              textAnchor="middle"
              fill="#f3ead7"
              fontSize="11"
              fontFamily="Segoe UI, sans-serif"
            >
              24
            </text>
            <text
              x="150"
              y="138"
              textAnchor="middle"
              fill="#8f856f"
              fontSize="10"
              fontFamily="Segoe UI, sans-serif"
            >
              Zwischenrad
            </text>

            <line
              x1="98"
              y1="88"
              x2="110"
              y2="88"
              stroke="#3d5a63"
              strokeWidth="2"
            />

            <line
              x1="150"
              y1="128"
              x2="150"
              y2="168"
              stroke="#c9a35a"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text
              x="168"
              y="152"
              fill="#c9a35a"
              fontSize="10"
              fontFamily="Segoe UI, sans-serif"
            >
              gemeinsame Welle
            </text>

            <text
              x="24"
              y="190"
              fill="#c9a35a"
              fontSize="12"
              fontFamily="Segoe UI, sans-serif"
            >
              Ebene B
            </text>
            <circle
              cx="150"
              cy="208"
              r="26"
              fill="none"
              stroke="#c9a35a"
              strokeWidth="3"
            />
            <text
              x="150"
              y="212"
              textAnchor="middle"
              fill="#f3ead7"
              fontSize="11"
              fontFamily="Segoe UI, sans-serif"
            >
              18
            </text>

            <line
              x1="176"
              y1="208"
              x2="210"
              y2="208"
              stroke="#3d5a63"
              strokeWidth="2"
            />

            <rect
              x="214"
              y="182"
              width="72"
              height="52"
              rx="10"
              fill="none"
              stroke="#c4b79a"
              strokeWidth="3"
              strokeDasharray="5 4"
            />
            <rect
              x="240"
              y="198"
              width="20"
              height="20"
              fill="none"
              stroke="#c9a35a"
              strokeWidth="2"
            />
            <text
              x="250"
              y="170"
              textAnchor="middle"
              fill="#f3ead7"
              fontSize="11"
              fontFamily="Segoe UI, sans-serif"
            >
              ?
            </text>
            <text
              x="250"
              y="248"
              textAnchor="middle"
              fill="#8f856f"
              fontSize="9"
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
