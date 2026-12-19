import type { CSSProperties } from 'react';
import type {
  AmbientSnowGlobeConfig,
  AmbientSnowGlobeGlint,
  AmbientSnowGlobeSpark,
} from '../data/ambientSnowGlobe';

type AmbientSnowGlobeProps = {
  config: AmbientSnowGlobeConfig;
};

function sparkStyle(spark: AmbientSnowGlobeSpark): CSSProperties {
  return {
    width: `${spark.size}%`,
    animationDuration: `${spark.duration}s`,
    animationDelay: `${spark.delay}s`,
    ['--asg-opacity' as string]: String(spark.opacity),
    ['--asg-x0' as string]: `${spark.x}%`,
    ['--asg-y0' as string]: `${spark.y}%`,
    ['--asg-x1' as string]: `${spark.x + spark.driftX}%`,
    ['--asg-y1' as string]: `${spark.y + spark.driftY}%`,
  };
}

function glintStyle(glint: AmbientSnowGlobeGlint): CSSProperties {
  return {
    left: `${glint.x}%`,
    top: `${glint.y}%`,
    width: `${glint.rx * 2}%`,
    height: `${glint.ry * 2}%`,
    animationDuration: `${glint.duration}s`,
    animationDelay: `${glint.delay}s`,
    ['--asg-opacity' as string]: String(glint.opacity),
  };
}

/**
 * Decorative snow-globe glass glints + clipped interior sparkles.
 * Absolute, pointer-events none — preserves painted tree / inspection hotspot.
 */
export function AmbientSnowGlobe({ config }: AmbientSnowGlobeProps) {
  const { clip } = config;
  const clipPath = `ellipse(${clip.rx}% ${clip.ry}% at ${clip.cx}% ${clip.cy}%)`;

  return (
    <div className="ambient-snow-globe" aria-hidden="true">
      <div
        className="ambient-snow-globe__interior"
        style={{ clipPath, WebkitClipPath: clipPath }}
      >
        {config.sparks.map((spark) => (
          <span
            key={spark.id}
            className="ambient-snow-globe__spark"
            style={sparkStyle(spark)}
          />
        ))}
      </div>
      {config.glints.map((glint) => (
        <span
          key={glint.id}
          className="ambient-snow-globe__glint"
          style={glintStyle(glint)}
        />
      ))}
    </div>
  );
}
