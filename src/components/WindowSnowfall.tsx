import { useId } from 'react';
import {
  getWindowSnowfallBounds,
  type WindowPane,
} from '../data/windowSnowfall';
import {
  getWindowSnowflakes,
  type SnowFlakeConfig,
  type WindowFlakePreset,
} from './snowfallConfig';

type WindowSnowfallProps = {
  panes: readonly WindowPane[];
  flakePreset?: WindowFlakePreset;
  flakes?: readonly SnowFlakeConfig[];
};

function paneToClipShape(
  pane: WindowPane,
  bounds: { x: number; y: number; width: number; height: number },
) {
  const toLocalX = (x: number) => (x - bounds.x) / bounds.width;
  const toLocalY = (y: number) => (y - bounds.y) / bounds.height;

  if (pane.type === 'rect') {
    return (
      <rect
        key={`pane-${pane.x}-${pane.y}-${pane.width}-${pane.height}`}
        x={toLocalX(pane.x)}
        y={toLocalY(pane.y)}
        width={pane.width / bounds.width}
        height={pane.height / bounds.height}
      />
    );
  }

  const points = pane.points
    .map((point) => `${toLocalX(point.x)},${toLocalY(point.y)}`)
    .join(' ');

  return <polygon key={`pane-${points}`} points={points} />;
}

/**
 * CSS snowfall clipped to configured scene-relative panes.
 * Positioned in scene-image %, absolute — does not affect layout sizing.
 * Unmounts with the scene content layer when leaving the location.
 */
export function WindowSnowfall({
  panes,
  flakePreset = 'cabin',
  flakes,
}: WindowSnowfallProps) {
  const clipId = useId().replace(/:/g, '');
  const bounds = getWindowSnowfallBounds(panes);
  const particleFlakes = flakes ?? getWindowSnowflakes(flakePreset);

  if (bounds.width <= 0 || bounds.height <= 0) {
    return null;
  }

  const clipPathId = `window-snow-clip-${clipId}`;
  const clipUrl = `url(#${clipPathId})`;

  return (
    <div
      className="window-snowfall"
      aria-hidden="true"
      style={{
        left: `${bounds.x}%`,
        top: `${bounds.y}%`,
        width: `${bounds.width}%`,
        height: `${bounds.height}%`,
      }}
    >
      <svg
        className="window-snowfall__defs"
        width={0}
        height={0}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipPathId} clipPathUnits="objectBoundingBox">
            {panes.map((pane) => paneToClipShape(pane, bounds))}
          </clipPath>
        </defs>
      </svg>

      <div
        className="window-snowfall__particles"
        style={{ clipPath: clipUrl, WebkitClipPath: clipUrl }}
      >
        {particleFlakes.map((flake, index) => (
          <span
            key={`window-snow-${index}`}
            className={`window-snowfall__flake window-snowfall__flake--${flake.depth}`}
            style={{
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              ['--window-snow-drift' as string]: `${flake.drift}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
