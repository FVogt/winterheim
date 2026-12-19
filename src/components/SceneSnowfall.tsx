import {
  SCENE_SNOWFLAKES,
  TITLE_SNOWFLAKES,
  type SnowFlakeConfig,
} from './snowfallConfig';

type SceneSnowfallProps = {
  /** `title` uses title-screen particle density; default is village outdoor. */
  intensity?: 'scene' | 'title';
  flakes?: readonly SnowFlakeConfig[];
};

/**
 * Layered outdoor snowfall clipped to the letterboxed scene image area.
 * Static CSS animation — no per-frame React state. pointer-events none.
 */
export function SceneSnowfall({
  intensity = 'scene',
  flakes,
}: SceneSnowfallProps) {
  const particleFlakes =
    flakes ?? (intensity === 'title' ? TITLE_SNOWFLAKES : SCENE_SNOWFLAKES);

  return (
    <div className="scene-snowfall" aria-hidden="true">
      {particleFlakes.map((flake, index) => (
        <span
          key={`scene-snow-${index}`}
          className={`scene-snowfall__flake scene-snowfall__flake--${flake.depth}`}
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            ['--scene-snow-drift' as string]: `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
