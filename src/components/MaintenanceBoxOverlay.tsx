import { useLayoutEffect, useRef } from 'react';
import {
  MAINTENANCE_BOX_CLOSED_INTRO,
  MAINTENANCE_BOX_NEED_SCREWDRIVER,
  MAINTENANCE_BOX_OPEN_INTRO,
  MAINTENANCE_INDICATORS,
  type MaintenanceIndicatorId,
} from '../data/maintenanceBox';
import type { ItemId } from '../data/items';
import { SocketFragmentMark } from './FractureSvgs';

type MaintenanceBoxOverlayProps = {
  opened: boolean;
  selectedItemId: ItemId | null;
  feedback: string | null;
  eventStripDiscovered: boolean;
  discoveredIndicatorIds: readonly MaintenanceIndicatorId[];
  fragmentPresent: boolean;
  leftHeartHalfPresent: boolean;
  emergencyReleaseAvailable: boolean;
  emergencyReleaseActivated: boolean;
  emergencyReleaseSolved: boolean;
  scrollTop: number;
  onClose: () => void;
  onCoverActivate: () => void;
  onInspectEventStrip: () => void;
  onInspectIndicator: (id: MaintenanceIndicatorId) => void;
  onInspectKeySocket: () => void;
  onTakeMetalFragment: () => void;
  onTakeLeftHeartHalf: () => void;
  onActivateEmergencyRelease: () => void;
  onScrollTopChange: (scrollTop: number) => void;
};

function stateToneClass(state: string): string {
  if (state === 'Ausgelöst') {
    return 'maintenance-box-overlay__indicator--triggered';
  }
  if (state === 'Neutral') {
    return 'maintenance-box-overlay__indicator--neutral';
  }
  return 'maintenance-box-overlay__indicator--marked';
}

function ClosedCoverArt() {
  return (
    <svg
      className="maintenance-box-overlay__cover-art"
      viewBox="0 0 280 300"
      role="img"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="10"
        width="260"
        height="280"
        rx="12"
        className="maintenance-box-overlay__frame"
      />
      <rect
        x="28"
        y="28"
        width="224"
        height="244"
        rx="8"
        className="maintenance-box-overlay__cover"
      />
      {[
        [48, 48],
        [232, 48],
        [48, 252],
        [232, 252],
        [140, 48],
        [140, 252],
      ].map(([cx, cy], index) => (
        <g key={index}>
          <circle
            cx={cx}
            cy={cy}
            r="10"
            className="maintenance-box-overlay__screw"
          />
          <line
            x1={cx - 6}
            y1={cy}
            x2={cx + 6}
            y2={cy}
            className="maintenance-box-overlay__screw-slot"
          />
        </g>
      ))}
      <text
        x="140"
        y="160"
        textAnchor="middle"
        className="maintenance-box-overlay__cover-label"
      >
        WARTUNG
      </text>
    </svg>
  );
}

function OpenCabinet({
  onInspectEventStrip,
  onInspectIndicator,
  onInspectKeySocket,
  onTakeMetalFragment,
  onTakeLeftHeartHalf,
  onActivateEmergencyRelease,
  eventStripDiscovered,
  discoveredIndicatorIds,
  fragmentPresent,
  leftHeartHalfPresent,
  emergencyReleaseAvailable,
  emergencyReleaseActivated,
  emergencyReleaseSolved,
}: {
  onInspectEventStrip: () => void;
  onInspectIndicator: (id: MaintenanceIndicatorId) => void;
  onInspectKeySocket: () => void;
  onTakeMetalFragment: () => void;
  onTakeLeftHeartHalf: () => void;
  onActivateEmergencyRelease: () => void;
  eventStripDiscovered: boolean;
  discoveredIndicatorIds: readonly MaintenanceIndicatorId[];
  fragmentPresent: boolean;
  leftHeartHalfPresent: boolean;
  emergencyReleaseAvailable: boolean;
  emergencyReleaseActivated: boolean;
  emergencyReleaseSolved: boolean;
}) {
  const discovered = new Set(discoveredIndicatorIds);

  return (
    <div className="maintenance-box-overlay__cabinet">
      <button
        type="button"
        className="maintenance-box-overlay__part maintenance-box-overlay__part--strip"
        onClick={onInspectEventStrip}
        aria-label="Mechanischen Ereignisstreifen lesen"
      >
        <span className="maintenance-box-overlay__part-kicker">
          Ereignisstreifen
        </span>
        <span className="maintenance-box-overlay__strip-paper" aria-hidden="true">
          <span className="maintenance-box-overlay__strip-row">
            23:56 · Innerer Umschaltimpuls
          </span>
          <span className="maintenance-box-overlay__strip-row">
            23:58 · Äußere Wartungsklappe
          </span>
          <span className="maintenance-box-overlay__strip-row maintenance-box-overlay__strip-row--cut">
            23:59 · Sicherheitsabschaltung
          </span>
        </span>
        <span className="maintenance-box-overlay__part-action">
          {eventStripDiscovered ? 'Erneut lesen' : 'Lesen'}
        </span>
      </button>

      <div className="maintenance-box-overlay__indicators">
        {MAINTENANCE_INDICATORS.map((indicator) => (
          <button
            key={indicator.id}
            type="button"
            className={[
              'maintenance-box-overlay__part',
              'maintenance-box-overlay__part--indicator',
              stateToneClass(indicator.state),
            ].join(' ')}
            onClick={() => onInspectIndicator(indicator.id)}
            aria-label={`${indicator.label} untersuchen`}
          >
            <span className="maintenance-box-overlay__indicator-top">
              <svg
                className="maintenance-box-overlay__dial"
                viewBox="0 0 40 40"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  className="maintenance-box-overlay__dial-rim"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="13"
                  className="maintenance-box-overlay__dial-face"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="20"
                  y2="9"
                  className="maintenance-box-overlay__dial-needle"
                  transform={
                    indicator.state === 'Neutral'
                      ? 'rotate(-40 20 20)'
                      : indicator.state === 'Ausgelöst'
                        ? 'rotate(55 20 20)'
                        : 'rotate(18 20 20)'
                  }
                />
                <circle
                  cx="20"
                  cy="20"
                  r="2.2"
                  className="maintenance-box-overlay__dial-pivot"
                />
              </svg>
              <span className="maintenance-box-overlay__indicator-code">
                {indicator.code}
              </span>
            </span>
            <span className="maintenance-box-overlay__indicator-label">
              {indicator.label}
            </span>
            <span className="maintenance-box-overlay__indicator-state">
              {indicator.state}
            </span>
            <span className="maintenance-box-overlay__part-action">
              {discovered.has(indicator.id) ? 'Erneut prüfen' : 'Untersuchen'}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="maintenance-box-overlay__part maintenance-box-overlay__part--socket"
        onClick={onInspectKeySocket}
        aria-label="Schlüsselaufnahme untersuchen"
      >
        <span className="maintenance-box-overlay__socket-visual" aria-hidden="true">
          <svg viewBox="0 0 120 72" className="maintenance-box-overlay__socket-art">
            <rect
              x="8"
              y="8"
              width="104"
              height="56"
              rx="8"
              className="maintenance-box-overlay__socket-plate"
            />
            <circle
              cx="44"
              cy="36"
              r="16"
              className="maintenance-box-overlay__socket-hole"
            />
            <rect
              x="40"
              y="28"
              width="8"
              height="24"
              rx="1.5"
              className="maintenance-box-overlay__socket-slot"
            />
            <path
              d="M68 24 h36 v8 h-12 v8 h12 v8 H68 z"
              className="maintenance-box-overlay__socket-lock"
            />
            {fragmentPresent ? (
              <g transform="translate(78 30)">
                <SocketFragmentMark />
              </g>
            ) : null}
          </svg>
        </span>
        <span className="maintenance-box-overlay__socket-copy">
          <span className="maintenance-box-overlay__part-kicker">
            Schlüsselaufnahme
          </span>
          <span className="maintenance-box-overlay__socket-status">
            {fragmentPresent
              ? 'Sicherheitssperre aktiv · Fragment sichtbar'
              : 'Sicherheitssperre aktiv · blockiert'}
          </span>
        </span>
      </button>

      {fragmentPresent ? (
        <button
          type="button"
          className="overlay__primary maintenance-box-overlay__take-fragment"
          onClick={onTakeMetalFragment}
        >
          Metallfragment nehmen
        </button>
      ) : null}

      {emergencyReleaseAvailable ? (
        <button
          type="button"
          className="maintenance-box-overlay__part maintenance-box-overlay__part--emergency"
          onClick={onActivateEmergencyRelease}
          aria-label="Mechanische Notentriegelung"
        >
          <span
            className="maintenance-box-overlay__emergency-visual"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 96 56"
              className="maintenance-box-overlay__emergency-art"
            >
              <rect
                x="6"
                y="8"
                width="84"
                height="40"
                rx="8"
                className="maintenance-box-overlay__emergency-plate"
              />
              <circle
                cx="34"
                cy="28"
                r="12"
                className="maintenance-box-overlay__emergency-slot"
              />
              <circle
                cx="34"
                cy="28"
                r="3.5"
                className="maintenance-box-overlay__emergency-hub"
              />
              <rect
                x="48"
                y="22"
                width="30"
                height="12"
                rx="3"
                className="maintenance-box-overlay__emergency-slot"
              />
            </svg>
          </span>
          <span className="maintenance-box-overlay__socket-copy">
            <span className="maintenance-box-overlay__part-kicker">
              Notentriegelung
            </span>
            <span className="maintenance-box-overlay__socket-status">
              {emergencyReleaseSolved
                ? 'Entriegelt'
                : emergencyReleaseActivated
                  ? 'Mechanismus bereit'
                  : 'Separater Notmechanismus · Kurbel erforderlich'}
            </span>
          </span>
          <span className="maintenance-box-overlay__part-action">
            {emergencyReleaseActivated || emergencyReleaseSolved
              ? 'Öffnen'
              : 'Kurbel ansetzen'}
          </span>
        </button>
      ) : null}

      <button
        type="button"
        className={[
          'maintenance-box-overlay__part',
          'maintenance-box-overlay__part--compartment',
          leftHeartHalfPresent
            ? 'maintenance-box-overlay__part--compartment-filled'
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={leftHeartHalfPresent ? onTakeLeftHeartHalf : undefined}
        disabled={!leftHeartHalfPresent}
        aria-label={
          leftHeartHalfPresent
            ? 'Unteres Fach öffnen und Holzstück nehmen'
            : 'Unteres Fach — leer'
        }
      >
        <span className="maintenance-box-overlay__compartment-visual" aria-hidden="true">
          <svg
            viewBox="0 0 160 48"
            className="maintenance-box-overlay__compartment-art"
          >
            <rect
              x="4"
              y="6"
              width="152"
              height="36"
              rx="6"
              className="maintenance-box-overlay__compartment-frame"
            />
            <rect
              x="10"
              y="12"
              width="140"
              height="24"
              rx="3"
              className="maintenance-box-overlay__compartment-inner"
            />
            {leftHeartHalfPresent ? (
              <path
                d="M78 30
                   C70 24 66 18 70 15
                   C73 12.5 76 14 78 17
                   C80 14 83 12.5 86 15
                   C90 18 86 24 78 30 Z"
                className="maintenance-box-overlay__compartment-heart"
              />
            ) : null}
          </svg>
        </span>
        <span className="maintenance-box-overlay__socket-copy">
          <span className="maintenance-box-overlay__part-kicker">
            Unteres Fach
          </span>
          <span className="maintenance-box-overlay__socket-status">
            {leftHeartHalfPresent
              ? 'Ein kleines Holzstück liegt darin'
              : 'Leer'}
          </span>
        </span>
        <span className="maintenance-box-overlay__part-action">
          {leftHeartHalfPresent ? 'Holzstück nehmen' : 'Nichts weiter'}
        </span>
      </button>
    </div>
  );
}

export function MaintenanceBoxOverlay({
  opened,
  selectedItemId,
  feedback,
  eventStripDiscovered,
  discoveredIndicatorIds,
  fragmentPresent,
  leftHeartHalfPresent,
  emergencyReleaseAvailable,
  emergencyReleaseActivated,
  emergencyReleaseSolved,
  scrollTop,
  onClose,
  onCoverActivate,
  onInspectEventStrip,
  onInspectIndicator,
  onInspectKeySocket,
  onTakeMetalFragment,
  onTakeLeftHeartHalf,
  onActivateEmergencyRelease,
  onScrollTopChange,
}: MaintenanceBoxOverlayProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const initialScrollTopRef = useRef(scrollTop);

  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (!node) {
      return;
    }
    node.scrollTop = initialScrollTopRef.current;
  }, []);

  const coverHint =
    selectedItemId === 'screwdriver'
      ? 'Schraubendreher ausgewählt — tippe auf die Abdeckung.'
      : MAINTENANCE_BOX_NEED_SCREWDRIVER;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Äußerer Wartungskasten"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={[
          'overlay__panel',
          'maintenance-box-overlay',
          opened ? 'maintenance-box-overlay--opened' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="overlay__header">
          <h2 className="overlay__title">Äußerer Wartungskasten</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div
          className="maintenance-box-overlay__scroll"
          ref={scrollRef}
          onScroll={(event) => {
            onScrollTopChange(event.currentTarget.scrollTop);
          }}
        >
          <p className="maintenance-box-overlay__intro">
            {opened ? MAINTENANCE_BOX_OPEN_INTRO : MAINTENANCE_BOX_CLOSED_INTRO}
          </p>

          {!opened ? (
            <>
              <button
                type="button"
                className="maintenance-box-overlay__cover-button"
                onClick={onCoverActivate}
                aria-label="Verschraubte Abdeckung untersuchen"
              >
                <div className="maintenance-box-overlay__cabinet maintenance-box-overlay__cabinet--closed">
                  <ClosedCoverArt />
                </div>
              </button>
              <p className="maintenance-box-overlay__hint">{coverHint}</p>
            </>
          ) : (
            <OpenCabinet
              onInspectEventStrip={onInspectEventStrip}
              onInspectIndicator={onInspectIndicator}
              onInspectKeySocket={onInspectKeySocket}
              onTakeMetalFragment={onTakeMetalFragment}
              onTakeLeftHeartHalf={onTakeLeftHeartHalf}
              onActivateEmergencyRelease={onActivateEmergencyRelease}
              eventStripDiscovered={eventStripDiscovered}
              discoveredIndicatorIds={discoveredIndicatorIds}
              fragmentPresent={fragmentPresent}
              leftHeartHalfPresent={leftHeartHalfPresent}
              emergencyReleaseAvailable={emergencyReleaseAvailable}
              emergencyReleaseActivated={emergencyReleaseActivated}
              emergencyReleaseSolved={emergencyReleaseSolved}
            />
          )}

          {feedback ? (
            <p className="maintenance-box-overlay__feedback" role="status">
              {feedback}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
