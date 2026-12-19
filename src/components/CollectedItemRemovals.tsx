import {
  isCollectedItemRemovalVisible,
  type CollectedItemRemovalsConfig,
} from '../data/collectedItemRemovals';
import type { ProgressFlags } from '../game/types';

type CollectedItemRemovalsProps = {
  config: CollectedItemRemovalsConfig;
  progressFlags: ProgressFlags;
};

/**
 * Localized PNG cover patches for collected / alternate scene object states.
 * Absolute, pointer-events none — letterboxed image space only.
 * Later config entries paint above earlier ones within the removal layer.
 */
export function CollectedItemRemovals({
  config,
  progressFlags,
}: CollectedItemRemovalsProps) {
  const visible = config.patches.filter((patch) =>
    isCollectedItemRemovalVisible(patch, progressFlags),
  );

  if (visible.length === 0) {
    return null;
  }

  return (
    <div className="scene-view__removal-layer" aria-hidden="true">
      {visible.map((patch) => (
        <img
          key={patch.id}
          className="scene-view__removal-patch"
          src={patch.patchSrc}
          alt=""
          draggable={false}
          style={{
            left: `${patch.rect.x}%`,
            top: `${patch.rect.y}%`,
            width: `${patch.rect.width}%`,
            height: `${patch.rect.height}%`,
          }}
        />
      ))}
    </div>
  );
}
