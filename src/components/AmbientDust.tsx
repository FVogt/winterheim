import type { CSSProperties } from 'react';
import type {
  AmbientDustConfig,
  AmbientDustParticle,
} from '../data/ambientDust';

type AmbientDustProps = {
  config: AmbientDustConfig;
};

function particleStyle(particle: AmbientDustParticle): CSSProperties {
  return {
    width: `${particle.size}%`,
    animationDuration: `${particle.duration}s`,
    animationDelay: `${particle.delay}s`,
    ['--ad-opacity' as string]: String(particle.opacity),
    ['--ad-x0' as string]: `${particle.x}%`,
    ['--ad-y0' as string]: `${particle.y}%`,
    ['--ad-x1' as string]: `${particle.x + particle.driftX}%`,
    ['--ad-y1' as string]: `${particle.y + particle.driftY}%`,
    ['--ad-x2' as string]: `${particle.x - particle.driftX * 0.55}%`,
    ['--ad-y2' as string]: `${particle.y + particle.driftY * 0.35}%`,
  };
}

/**
 * Warm floating dust motes in illuminated scene volumes.
 * Absolute, pointer-events none — does not affect layout sizing.
 */
export function AmbientDust({ config }: AmbientDustProps) {
  if (config.particles.length === 0) {
    return null;
  }

  return (
    <div className="ambient-dust" aria-hidden="true">
      {config.particles.map((particle) => (
        <span
          key={particle.id}
          className="ambient-dust__mote"
          style={particleStyle(particle)}
        />
      ))}
    </div>
  );
}
