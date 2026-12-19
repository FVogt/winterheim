import { publicUrl } from '../assets/publicUrl';
import {
  CONTACT_PLATE_EDGE,
  type ContactPlateEdge,
  type ContactPlateTileId,
} from '../data/contactPlatePuzzle';

/** Supplied 288×288 upright illustrations (zero-degree orientation). */
export const CONTACT_PLATE_ILLUSTRATION_SRC: Record<
  ContactPlateTileId,
  string
> = {
  A: publicUrl('scenes/contact-plates/window.png'),
  B: publicUrl('scenes/contact-plates/house.png'),
  C: publicUrl('scenes/contact-plates/trees.png'),
  D: publicUrl('scenes/contact-plates/gift.png'),
  E: publicUrl('scenes/contact-plates/snowflake.png'),
  F: publicUrl('scenes/contact-plates/bell.png'),
  G: publicUrl('scenes/contact-plates/cup.png'),
  H: publicUrl('scenes/contact-plates/clock.png'),
  I: publicUrl('scenes/contact-plates/heart.png'),
};

export const CONTACT_PLATE_VIEWER_SRC = publicUrl(
  'scenes/contact-plates/viewer.webp',
);

type ContactPlateIllustrationProps = {
  tileId: ContactPlateTileId;
  className?: string;
};

/** Transparent plate illustration (upright / 0°). */
export function ContactPlateIllustration({
  tileId,
  className,
}: ContactPlateIllustrationProps) {
  return (
    <img
      className={className}
      src={CONTACT_PLATE_ILLUSTRATION_SRC[tileId]}
      alt=""
      draggable={false}
    />
  );
}

type ContactPlateEdgeSymbolProps = {
  edge: ContactPlateEdge;
  className?: string;
};

/** Edge contact glyphs — visually distinct from central art. */
export function ContactPlateEdgeSymbol({
  edge,
  className,
}: ContactPlateEdgeSymbolProps) {
  if (edge === CONTACT_PLATE_EDGE.none) {
    return null;
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="100%"
      height="100%"
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      <ContactPlateEdgeGlyph edge={edge} />
    </svg>
  );
}

/**
 * Inline SVG glyph for use inside the viewer drawing (no foreignObject).
 * Local coords: 24×24, origin top-left.
 */
export function ContactPlateEdgeGlyph({ edge }: { edge: ContactPlateEdge }) {
  switch (edge) {
    case CONTACT_PLATE_EDGE.star:
      return (
        <path
          d="M12 3.2 14.4 9.1 20.8 9.4 15.8 13.4 17.5 19.8 12 16.4 6.5 19.8 8.2 13.4 3.2 9.4 9.6 9.1z"
          fill="#2a1f12"
        />
      );
    case CONTACT_PLATE_EDGE.crescent:
      return (
        <path
          d="M15.2 4.2a8.2 8.2 0 1 0 0 15.6 7 7 0 1 1 0-15.6z"
          fill="#2a1f12"
        />
      );
    case CONTACT_PLATE_EDGE.diamond:
      return (
        <path
          d="M12 3.6 20.4 12 12 20.4 3.6 12z"
          fill="none"
          stroke="#2a1f12"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
    default:
      return null;
  }
}
