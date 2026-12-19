import type { CSSProperties } from 'react';
import type {
  AmbientFireConfig,
  AmbientFireLayer,
  AmbientFireSpark,
} from '../data/ambientFire';
import type { ProgressFlags } from '../game/types';

type AmbientFireProps = {
  config: AmbientFireConfig;
  /** Used to gate layers that declare `requireTrue`. */
  progressFlags?: ProgressFlags;
};

function clipPolygon(points: AmbientFireConfig['openingClip']): string | undefined {
  if (!points || points.length < 3) {
    return undefined;
  }

  return `polygon(${points
    .map((point) => `${point.x}% ${point.y}%`)
    .join(', ')})`;
}

function layerShellStyle(layer: AmbientFireLayer): CSSProperties {
  const rotate = layer.rotateDeg ?? 0;

  return {
    left: `${layer.x}%`,
    top: `${layer.y}%`,
    width: `${layer.rx * 2}%`,
    height: `${layer.ry * 2}%`,
    transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
  };
}

function layerBlobStyle(layer: AmbientFireLayer): CSSProperties {
  return {
    animationDuration: `${layer.duration}s`,
    animationDelay: `${layer.delay}s`,
    ['--af-opacity' as string]: String(layer.opacity),
    ['--af-scale-amp' as string]: String(layer.scaleAmp ?? 0),
  };
}

function sparkStyle(spark: AmbientFireSpark): CSSProperties {
  // Animate left/top in scene % (transform % would be relative to the tiny spark).
  return {
    width: `${spark.size}px`,
    height: `${spark.size}px`,
    animationDuration: `${spark.duration}s`,
    animationDelay: `${spark.delay}s`,
    ['--af-spark-opacity' as string]: String(spark.opacity),
    ['--af-spark-x0' as string]: `${spark.x}%`,
    ['--af-spark-y0' as string]: `${spark.y}%`,
    ['--af-spark-x1' as string]: `${spark.x + spark.drift}%`,
    ['--af-spark-y1' as string]: `${spark.y - spark.rise}%`,
  };
}

function isLayerVisible(
  layer: AmbientFireLayer,
  progressFlags: ProgressFlags | undefined,
): boolean {
  if (!layer.requireTrue) {
    return true;
  }
  return progressFlags?.[layer.requireTrue] === true;
}

function FireLayer({ layer }: { layer: AmbientFireLayer }) {
  return (
    <span className="ambient-fire__layer" style={layerShellStyle(layer)}>
      <span
        className={`ambient-fire__blob ambient-fire__blob--${layer.kind}`}
        style={layerBlobStyle(layer)}
      />
    </span>
  );
}

/**
 * Lightweight atmospheric fire / warm-light overlay.
 * Absolute, pointer-events none — does not affect scene layout sizing.
 * Scene positions and intensities live in ambientFire data configs.
 */
export function AmbientFire({ config, progressFlags }: AmbientFireProps) {
  const clip = clipPolygon(config.openingClip);
  const visible = config.layers.filter((layer) =>
    isLayerVisible(layer, progressFlags),
  );
  const clipped = visible.filter((layer) => layer.clipped);
  const free = visible.filter((layer) => !layer.clipped);
  const sparks = config.sparks ?? [];

  return (
    <div className="ambient-fire" aria-hidden="true">
      {free.map((layer) => (
        <FireLayer key={layer.id} layer={layer} />
      ))}

      {clipped.length > 0 || sparks.length > 0 ? (
        <div
          className="ambient-fire__clip"
          style={clip ? { clipPath: clip, WebkitClipPath: clip } : undefined}
        >
          {clipped.map((layer) => (
            <FireLayer key={layer.id} layer={layer} />
          ))}
          {sparks.map((spark) => (
            <span
              key={spark.id}
              className="ambient-fire__spark"
              style={sparkStyle(spark)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
