import type { CSSProperties } from 'react';
import type {
  AmbientLightBulb,
  AmbientLightsConfig,
} from '../data/ambientLights';

type AmbientLightsProps = {
  config: AmbientLightsConfig;
};

function bulbStyle(bulb: AmbientLightBulb): CSSProperties {
  const size = bulb.r * 2;

  return {
    left: `${bulb.x}%`,
    top: `${bulb.y}%`,
    width: `${size}%`,
    height: `${size}%`,
    animationDuration: `${bulb.duration}s`,
    animationDelay: `${bulb.delay}s`,
    ['--al-opacity' as string]: String(bulb.opacity),
  };
}

/**
 * Soft twinkling overlays centered on illustrated Christmas bulbs.
 * Absolute, pointer-events none — does not affect scene layout sizing.
 */
export function AmbientLights({ config }: AmbientLightsProps) {
  if (config.bulbs.length === 0) {
    return null;
  }

  return (
    <div className="ambient-lights" aria-hidden="true">
      {config.bulbs.map((bulb) => (
        <span
          key={bulb.id}
          className="ambient-lights__bulb"
          style={bulbStyle(bulb)}
        />
      ))}
    </div>
  );
}
