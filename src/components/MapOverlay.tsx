import { useState } from 'react';
import type { MapLocationDefinition } from '../data/map';

type MapOverlayProps = {
  locations: MapLocationDefinition[];
  currentSceneId: string;
  isLocationAccessible: (location: MapLocationDefinition) => boolean;
  onClose: () => void;
  onTravel: (location: MapLocationDefinition) => void;
};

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
          <svg
            className="map-overlay__art"
            viewBox="0 0 320 400"
            role="img"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mapParchment" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#e8d7b0" />
                <stop offset="100%" stop-color="#d4c094" />
              </linearGradient>
            </defs>
            <rect width="320" height="400" rx="14" fill="url(#mapParchment)" />
            <rect
              x="12"
              y="12"
              width="296"
              height="376"
              rx="10"
              fill="none"
              stroke="#8b6914"
              strokeWidth="2"
            />
            <ellipse cx="160" cy="210" rx="118" ry="92" fill="#c5d2b0" opacity="0.55" />
            <path
              d="M70 288 L160 192 L90 112"
              fill="none"
              stroke="#8b6914"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.55"
            />
            <path
              d="M160 192 L237 96"
              fill="none"
              stroke="#8b6914"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <g opacity="0.35" fill="#5a4630">
              <rect x="78" y="92" width="28" height="22" rx="2" />
              <polygon points="78,92 92,78 106,92" />
              <rect x="228" y="78" width="18" height="40" rx="2" />
              <polygon points="228,78 237,64 246,78" />
              <rect x="148" y="170" width="24" height="18" rx="2" />
            </g>
          </svg>

          {locations.map((location) => {
            const isCurrent =
              location.sceneId !== null && location.sceneId === currentSceneId;
            const isAccessible = isLocationAccessible(location);
            const isLocked = !isAccessible;

            const markerClass = [
              'map-marker',
              isCurrent ? 'map-marker--current' : '',
              isLocked ? 'map-marker--locked' : '',
              isAccessible && !isCurrent ? 'map-marker--accessible' : '',
            ]
              .filter(Boolean)
              .join(' ');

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
                <span className="map-marker__pin" aria-hidden="true" />
                <span className="map-marker__label">{location.label}</span>
                {isCurrent ? <span className="map-marker__badge">Hier</span> : null}
                {isLocked ? (
                  <span className="map-marker__badge map-marker__badge--locked">
                    Gesperrt
                  </span>
                ) : null}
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
