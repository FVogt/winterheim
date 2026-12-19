import type { CSSProperties } from 'react';
import type {
  AmbientSteamConfig,
  AmbientSteamWisp,
} from '../data/ambientSteam';

type AmbientSteamProps = {
  config: AmbientSteamConfig;
};

function wispStyle(wisp: AmbientSteamWisp): CSSProperties {
  return {
    width: `${wisp.rx * 2}%`,
    height: `${wisp.ry * 2}%`,
    animationDuration: `${wisp.duration}s`,
    animationDelay: `${wisp.delay}s`,
    ['--as-opacity' as string]: String(wisp.opacity),
    ['--as-x0' as string]: `${wisp.x}%`,
    ['--as-y0' as string]: `${wisp.y}%`,
    ['--as-xMid' as string]: `${wisp.x + wisp.midDrift}%`,
    ['--as-yMid' as string]: `${wisp.y - wisp.rise * 0.45}%`,
    ['--as-x1' as string]: `${wisp.x + wisp.drift}%`,
    ['--as-y1' as string]: `${wisp.y - wisp.rise}%`,
  };
}

/**
 * Rising steam wisps for espresso machines / hot drinks.
 * Absolute, pointer-events none — does not affect scene layout sizing.
 * Sized and blended for mobile readability against dark wood.
 */
export function AmbientSteam({ config }: AmbientSteamProps) {
  if (config.wisps.length === 0) {
    return null;
  }

  return (
    <div className="ambient-steam" aria-hidden="true">
      {config.wisps.map((wisp) => (
        <span
          key={wisp.id}
          className="ambient-steam__wisp"
          style={wispStyle(wisp)}
        />
      ))}
    </div>
  );
}
