import { useId } from 'react';
import { FAMILY_PHOTO_IMAGE_SRC } from '../data/items';

/**
 * Personalized family photograph inside the existing wood-storage frame.
 * Scene space: 1024×1536. Inner picture corners (verified against asset):
 * TL (237,778) TR (341,761) BR (374,859) BL (268,882).
 * Visible only while the photo has not been collected.
 */
export function WoodStorageFamilyPhoto() {
  const clipId = useId().replace(/:/g, '');

  // Affine map of a 4:3 image into the frame parallelogram with vertical mat bands
  // (opening ~105×108 is taller than 4:3; contain keeps all five faces visible).
  const transform = 'matrix(104 -17 22.568 75.712 241.216 792.144)';

  return (
    <svg
      className="scene-view__family-photo-layer"
      viewBox="0 0 1024 1536"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <polygon points="237,778 341,761 374,859 268,882" />
        </clipPath>
        <linearGradient
          id={`${clipId}-shade`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="40%"
        >
          <stop offset="0%" stopColor="#fff2d4" stopOpacity="0.12" />
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#2a1810" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <polygon
          points="237,778 341,761 374,859 268,882"
          fill="#e6d2a8"
        />
        <image
          href={FAMILY_PHOTO_IMAGE_SRC}
          width="1"
          height="1"
          preserveAspectRatio="none"
          transform={transform}
        />
        <polygon
          points="237,778 341,761 374,859 268,882"
          fill={`url(#${clipId}-shade)`}
        />
      </g>
    </svg>
  );
}
