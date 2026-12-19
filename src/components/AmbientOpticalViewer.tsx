import type { CSSProperties } from 'react';
import type {
  AmbientOpticalViewerConfig,
  AmbientOpticalViewerLayer,
  AmbientOpticalViewerSpark,
  OpticalViewerVisualState,
} from '../data/ambientOpticalViewer';
import { resolveOpticalViewerVisualState } from '../data/ambientOpticalViewer';
import type { ProgressFlags } from '../game/types';

type AmbientOpticalViewerProps = {
  config: AmbientOpticalViewerConfig;
  progressFlags: ProgressFlags;
};

function layerShellStyle(layer: AmbientOpticalViewerLayer): CSSProperties {
  return {
    left: `${layer.x}%`,
    top: `${layer.y}%`,
    width: `${layer.rx * 2}%`,
    height: `${layer.ry * 2}%`,
    transform: 'translate(-50%, -50%)',
  };
}

function layerBlobStyle(layer: AmbientOpticalViewerLayer): CSSProperties {
  return {
    animationDuration: `${layer.duration}s`,
    animationDelay: `${layer.delay}s`,
    ['--aov-opacity' as string]: String(layer.opacity),
    ['--aov-scale-amp' as string]: String(layer.scaleAmp ?? 0.04),
  };
}

function sparkStyle(spark: AmbientOpticalViewerSpark): CSSProperties {
  return {
    width: `${spark.size}%`,
    animationDuration: `${spark.duration}s`,
    animationDelay: `${spark.delay}s`,
    ['--aov-opacity' as string]: String(spark.opacity),
    ['--aov-x0' as string]: `${spark.x}%`,
    ['--aov-y0' as string]: `${spark.y}%`,
    ['--aov-x1' as string]: `${spark.x + spark.driftX}%`,
    ['--aov-y1' as string]: `${spark.y + spark.driftY}%`,
  };
}

function ViewerLayers({
  layers,
  state,
}: {
  layers: readonly AmbientOpticalViewerLayer[];
  state: Exclude<OpticalViewerVisualState, 'off'>;
}) {
  return (
    <>
      {layers.map((layer) => (
        <span
          key={layer.id}
          className="ambient-optical-viewer__layer"
          style={layerShellStyle(layer)}
        >
          <span
            className={`ambient-optical-viewer__blob ambient-optical-viewer__blob--${layer.kind} ambient-optical-viewer__blob--${state}`}
            style={layerBlobStyle(layer)}
          />
        </span>
      ))}
    </>
  );
}

/**
 * Flag-driven optical-viewer lighting for the preparation room.
 * off → no overlay; installed → warm display glow; solved → stronger golden
 * glow + clipped sparks. pointer-events none; does not affect layout.
 */
export function AmbientOpticalViewer({
  config,
  progressFlags,
}: AmbientOpticalViewerProps) {
  const state = resolveOpticalViewerVisualState(progressFlags);
  if (state === 'off') {
    return null;
  }

  const active = state === 'solved' ? config.solved : config.installed;
  const { display } = config;
  const clipPath = `ellipse(${display.rx}% ${display.ry}% at ${display.cx}% ${display.cy}%)`;
  const sparks = state === 'solved' ? (active.sparks ?? []) : [];

  return (
    <div
      className={`ambient-optical-viewer ambient-optical-viewer--${state}`}
      aria-hidden="true"
    >
      <ViewerLayers layers={active.layers} state={state} />
      {sparks.length > 0 ? (
        <div
          className="ambient-optical-viewer__interior"
          style={{ clipPath, WebkitClipPath: clipPath }}
        >
          {sparks.map((spark) => (
            <span
              key={spark.id}
              className="ambient-optical-viewer__spark"
              style={sparkStyle(spark)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
