import { useState, type ReactNode } from 'react';
import type { MapLocationDefinition, MapLocationId } from '../data/map';

type MapOverlayProps = {
  locations: MapLocationDefinition[];
  currentSceneId: string;
  isLocationAccessible: (location: MapLocationDefinition) => boolean;
  onClose: () => void;
  onTravel: (location: MapLocationDefinition) => void;
};

function LocationIcon({ id }: { id: MapLocationId }) {
  switch (id) {
    case 'start-cabin':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.55" />
          <rect x="7" y="14" width="18" height="12" rx="1.5" fill="#8b5e3a" stroke="#3a2818" strokeWidth="1" />
          <path d="M5 14 L16 5 L27 14 Z" fill="#6a4530" stroke="#2a1a10" strokeWidth="1" />
          <path d="M7 13 L16 7 L25 13" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <rect x="13" y="18" width="6" height="8" rx="0.8" fill="#3a2818" />
          <rect x="9" y="17" width="4" height="4" rx="0.5" fill="#ffe29a" />
          <rect x="19" y="17" width="4" height="4" rx="0.5" fill="#ffe29a" />
        </svg>
      );
    case 'bakery':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.55" />
          <rect x="6" y="13" width="20" height="13" rx="1.5" fill="#7a4e32" stroke="#3a2818" strokeWidth="1" />
          <path d="M4 13 L16 4 L28 13 Z" fill="#5c3a22" stroke="#2a1a10" strokeWidth="1" />
          <path d="M6 12 L16 6 L26 12" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <rect x="10" y="10" width="12" height="6" rx="1" fill="#c9a35a" stroke="#5c3a22" strokeWidth="0.75" />
          <ellipse cx="13" cy="13" rx="2.2" ry="1.3" fill="#e8c48a" />
          <ellipse cx="19" cy="13" rx="2" ry="1.2" fill="#d4a86a" />
          <rect x="13" y="18" width="6" height="8" rx="0.8" fill="#3a2818" />
        </svg>
      );
    case 'village-square':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.45" />
          <rect x="15" y="10" width="2.2" height="16" rx="0.8" fill="#6a4530" />
          <path d="M8 12 L16 6 L24 12 L16 14 Z" fill="#c9a35a" stroke="#5c3a22" strokeWidth="0.9" />
          <path d="M16 6 L16 14" stroke="#5c3a22" strokeWidth="0.75" />
          <path d="M22 18 L26 10 L30 18 Z" fill="#2f5a45" />
          <path d="M22 22 L26 15 L30 22 Z" fill="#3a6e52" />
          <rect x="25" y="22" width="2" height="5" fill="#5a3d24" />
          <ellipse cx="26" cy="11" rx="2.5" ry="1.2" fill="#f4f7fb" opacity="0.85" />
        </svg>
      );
    case 'clock-tower':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="29" rx="9" ry="2" fill="#c5b48a" opacity="0.5" />
          <rect x="11" y="10" width="10" height="17" rx="1" fill="#6a5a4a" stroke="#3a2818" strokeWidth="1" />
          <path d="M9 10 L16 2 L23 10 Z" fill="#4a3a2a" stroke="#2a1a10" strokeWidth="1" />
          <path d="M11 9 L16 4 L21 9" fill="none" stroke="#f4f7fb" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="16" cy="14" r="3.6" fill="#f3ead7" stroke="#c9a35a" strokeWidth="1" />
          <line x1="16" y1="14" x2="16" y2="11.4" stroke="#3a2818" strokeWidth="1" strokeLinecap="round" />
          <line x1="16" y1="14" x2="18.2" y2="14.8" stroke="#3a2818" strokeWidth="0.9" strokeLinecap="round" />
          <rect x="13.5" y="21" width="5" height="6" rx="0.6" fill="#2a1a10" />
        </svg>
      );
    case 'post-office':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.5" />
          <rect x="6" y="13" width="20" height="13" rx="1.5" fill="#5a6e7a" stroke="#2a3a42" strokeWidth="1" />
          <path d="M4 13 L16 5 L28 13 Z" fill="#3d505a" stroke="#1a2a30" strokeWidth="1" />
          <path d="M6 12 L16 7 L26 12" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <rect x="10" y="15" width="12" height="8" rx="1" fill="#f3ead7" stroke="#c9a35a" strokeWidth="0.9" />
          <path d="M10 15 L16 20 L22 15" fill="none" stroke="#c9a35a" strokeWidth="0.9" />
        </svg>
      );
    case 'clockmaker-workshop':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.5" />
          <rect x="7" y="14" width="18" height="12" rx="1.5" fill="#6a5a48" stroke="#3a2818" strokeWidth="1" />
          <path d="M5 14 L16 6 L27 14 Z" fill="#4a3c30" stroke="#2a1a10" strokeWidth="1" />
          <path d="M7 13 L16 8 L25 13" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="19" r="4" fill="#f3ead7" stroke="#c9a35a" strokeWidth="1" />
          <circle cx="16" cy="19" r="0.8" fill="#3a2818" />
          <line x1="16" y1="19" x2="16" y2="16.2" stroke="#3a2818" strokeWidth="1" />
        </svg>
      );
    case 'detective-office':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.5" />
          <rect x="7" y="12" width="18" height="14" rx="1.5" fill="#4a5560" stroke="#2a3238" strokeWidth="1" />
          <path d="M5 12 L16 4 L27 12 Z" fill="#3a444c" stroke="#1a2228" strokeWidth="1" />
          <path d="M7 11 L16 6 L25 11" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="18" r="4.2" fill="none" stroke="#c9a35a" strokeWidth="1.4" />
          <line x1="19" y1="21" x2="22.5" y2="24.5" stroke="#c9a35a" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'gym':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.5" />
          <rect x="5" y="14" width="22" height="12" rx="2" fill="#4a5a52" stroke="#2a3832" strokeWidth="1" />
          <path d="M4 14 L16 7 L28 14 Z" fill="#3a4a44" stroke="#1a2822" strokeWidth="1" />
          <path d="M6 13 L16 9 L26 13" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <rect x="8" y="18" width="4" height="4" rx="0.6" fill="#c9a35a" />
          <rect x="20" y="18" width="4" height="4" rx="0.6" fill="#c9a35a" />
          <rect x="13" y="19" width="6" height="2" rx="0.5" fill="#e6d3a4" />
        </svg>
      );
    case 'wood-storage':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.5" />
          <rect x="6" y="16" width="20" height="10" rx="1" fill="#7a5a38" stroke="#3a2818" strokeWidth="1" />
          <path d="M5 16 L16 9 L27 16 Z" fill="#5c3a22" stroke="#2a1a10" strokeWidth="1" />
          <path d="M7 15 L16 11 L25 15" fill="none" stroke="#f4f7fb" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="9" y="19" width="14" height="2.2" rx="0.5" fill="#9a7348" />
          <rect x="9" y="22.5" width="14" height="2.2" rx="0.5" fill="#8a6340" />
        </svg>
      );
    case 'tavern':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.5" />
          <rect x="5" y="13" width="22" height="13" rx="1.5" fill="#6a4530" stroke="#3a2818" strokeWidth="1" />
          <path d="M3 13 L16 4 L29 13 Z" fill="#4a3220" stroke="#2a1a10" strokeWidth="1" />
          <path d="M5 12 L16 6 L27 12" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <rect x="13" y="18" width="6" height="8" rx="0.8" fill="#2a1a10" />
          <rect x="8" y="16" width="4" height="4" rx="0.5" fill="#ffe29a" />
          <rect x="20" y="16" width="4" height="4" rx="0.5" fill="#ffe29a" />
          <path d="M11 10 L16 7 L21 10" fill="none" stroke="#c9a35a" strokeWidth="1.2" />
        </svg>
      );
    case 'cafe':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="11" ry="2.5" fill="#c5b48a" opacity="0.5" />
          <rect x="7" y="14" width="18" height="12" rx="1.5" fill="#7a5a48" stroke="#3a2818" strokeWidth="1" />
          <path d="M5 14 L16 6 L27 14 Z" fill="#5a4034" stroke="#2a1a10" strokeWidth="1" />
          <path d="M7 13 L16 8 L25 13" fill="none" stroke="#f4f7fb" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="16" cy="19" rx="4" ry="3" fill="#f3ead7" stroke="#c9a35a" strokeWidth="0.9" />
          <path d="M20 18 Q24 18 23 22" fill="none" stroke="#c9a35a" strokeWidth="1" />
          <rect x="14" y="22" width="4" height="2" rx="0.4" fill="#c9a35a" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="28" rx="10" ry="2.2" fill="#c5b48a" opacity="0.5" />
          <rect x="8" y="14" width="16" height="12" rx="1.5" fill="#6a5a48" stroke="#3a2818" strokeWidth="1" />
          <path d="M6 14 L16 7 L26 14 Z" fill="#4a3c30" stroke="#2a1a10" strokeWidth="1" />
        </svg>
      );
  }
}

function MapArt() {
  // Taller parchment so Chapter 1–5 markers keep readable spacing.
  // Route topology unchanged: cabin → square → bakery, square → tower.
  return (
    <svg
      className="map-overlay__art"
      viewBox="0 0 320 440"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mapParchment" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe0be" />
          <stop offset="45%" stopColor="#e4d1a6" />
          <stop offset="100%" stopColor="#d4bc88" />
        </linearGradient>
        <linearGradient id="mapSnowField" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f4ea" stopOpacity="0.15" />
          <stop offset="55%" stopColor="#e8f0f4" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#dce8ee" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="mapPath" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a88840" />
          <stop offset="100%" stopColor="#7a5e28" />
        </linearGradient>
        <radialGradient id="mapGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff6d4" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff6d4" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Parchment board */}
      <rect width="320" height="440" rx="14" fill="url(#mapParchment)" />
      <rect
        x="8"
        y="8"
        width="304"
        height="424"
        rx="12"
        fill="none"
        stroke="#8b6914"
        strokeWidth="2.5"
      />
      <rect
        x="14"
        y="14"
        width="292"
        height="412"
        rx="9"
        fill="none"
        stroke="#c9a35a"
        strokeWidth="1"
        opacity="0.65"
      />

      {/* Soft winter ground wash */}
      <ellipse cx="160" cy="230" rx="128" ry="118" fill="url(#mapSnowField)" />
      <ellipse cx="160" cy="220" rx="108" ry="86" fill="#c5d2b0" opacity="0.28" />

      {/* Decorative snow drifts — kept clear of marker clusters */}
      <ellipse cx="100" cy="330" rx="28" ry="9" fill="#f7fafc" opacity="0.32" />
      <ellipse cx="230" cy="345" rx="30" ry="9" fill="#f7fafc" opacity="0.28" />

      {/* Route: Starthütte → Dorfplatz → Bäckerei */}
      <path
        d="M51 343 L154 176 L51 88"
        fill="none"
        stroke="#5a4630"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.28"
      />
      <path
        d="M51 343 L154 176 L51 88"
        fill="none"
        stroke="url(#mapPath)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <path
        d="M51 343 L154 176 L51 88"
        fill="none"
        stroke="#f4f0e2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="3 5"
        opacity="0.55"
      />
      {/* Route: Dorfplatz → Glockenturm */}
      <path
        d="M154 176 L256 70"
        fill="none"
        stroke="#5a4630"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.28"
      />
      <path
        d="M154 176 L256 70"
        fill="none"
        stroke="url(#mapPath)"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M154 176 L256 70"
        fill="none"
        stroke="#f4f0e2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="3 5"
        opacity="0.55"
      />

      {/* Soft ambient glow near Dorfplatz */}
      <ellipse cx="154" cy="176" rx="36" ry="28" fill="url(#mapGlow)" />

      {/* Decorative fir clusters (corners, clear of markers) */}
      <g opacity="0.8">
        <path d="M28 290 L36 268 L44 290 Z" fill="#2f5a45" />
        <path d="M30 298 L36 280 L42 298 Z" fill="#3a6e52" />
        <rect x="34.5" y="298" width="3" height="6" fill="#5a3d24" />
        <ellipse cx="36" cy="270" rx="4" ry="1.6" fill="#f4f7fb" opacity="0.75" />

        <path d="M284 300 L292 276 L300 300 Z" fill="#2f5a45" />
        <path d="M286 308 L292 288 L298 308 Z" fill="#3a6e52" />
        <rect x="290.5" y="308" width="3" height="6" fill="#5a3d24" />
        <ellipse cx="292" cy="278" rx="4" ry="1.6" fill="#f4f7fb" opacity="0.75" />
      </g>

      {/* Title cartouche */}
      <g transform="translate(160 34)">
        <rect
          x="-54"
          y="-14"
          width="108"
          height="28"
          rx="6"
          fill="#f3ead7"
          stroke="#8b6914"
          strokeWidth="1.5"
          opacity="0.92"
        />
        <text
          x="0"
          y="5"
          textAnchor="middle"
          fill="#5a3d24"
          fontSize="13"
          fontWeight="700"
          fontFamily="Segoe UI, sans-serif"
          letterSpacing="0.06em"
        >
          Winterheim
        </text>
      </g>
    </svg>
  );
}

export function MapOverlay({
  locations,
  currentSceneId,
  isLocationAccessible,
  onClose,
  onTravel,
}: MapOverlayProps) {
  const [feedback, setFeedback] = useState<string | null>(null);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Karte">
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel map-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Dorfkarte</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="map-overlay__canvas" aria-label="Karte von Winterheim">
          <MapArt />

          {locations.map((location) => {
            const isCurrent =
              location.sceneId !== null && location.sceneId === currentSceneId;
            const isAccessible = isLocationAccessible(location);
            const isLocked = !isAccessible;
            const plaqueAbove = location.plaquePosition === 'above';

            const markerClass = [
              'map-marker',
              plaqueAbove ? 'map-marker--plaque-above' : '',
              isCurrent ? 'map-marker--current' : '',
              isLocked ? 'map-marker--locked' : '',
              isAccessible && !isCurrent ? 'map-marker--accessible' : '',
            ]
              .filter(Boolean)
              .join(' ');

            let statusBadge: ReactNode = null;
            if (isCurrent) {
              statusBadge = (
                <span className="map-marker__badge map-marker__badge--here">
                  Hier
                </span>
              );
            } else if (isLocked) {
              statusBadge = (
                <span className="map-marker__badge map-marker__badge--locked">
                  Gesperrt
                </span>
              );
            }

            const labelContent = location.labelLines ? (
              location.labelLines.map((line) => (
                <span key={line} className="map-marker__label-line">
                  {line}
                </span>
              ))
            ) : (
              location.label
            );

            return (
              <button
                key={location.id}
                type="button"
                className={markerClass}
                style={{ left: `${location.x}%`, top: `${location.y}%` }}
                aria-label={
                  isCurrent
                    ? `${location.label}, aktueller Ort`
                    : isLocked
                      ? `${location.label}, gesperrt`
                      : `${location.label}, reisen`
                }
                onClick={() => {
                  setFeedback(null);

                  if (isCurrent) {
                    onClose();
                    return;
                  }

                  if (isLocked || !location.sceneId) {
                    setFeedback(location.lockedMessage);
                    return;
                  }

                  onTravel(location);
                }}
              >
                <span className="map-marker__icon" aria-hidden="true">
                  <LocationIcon id={location.id} />
                </span>
                <span className="map-marker__plaque">
                  <span className="map-marker__label">{labelContent}</span>
                  {statusBadge}
                </span>
              </button>
            );
          })}
        </div>

        <p className="map-overlay__feedback" aria-live="polite">
          {feedback ?? 'Wähle einen Ort auf der Karte.'}
        </p>
      </div>
    </div>
  );
}
