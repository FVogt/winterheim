import {
  CONTACT_PLATE_EDGE,
  type ContactPlateEdge,
  type ContactPlateTileId,
} from '../data/contactPlatePuzzle';

type ContactPlateIllustrationProps = {
  tileId: ContactPlateTileId;
  className?: string;
};

/** Central monochrome SVG for each glass plate. */
export function ContactPlateIllustration({
  tileId,
  className,
}: ContactPlateIllustrationProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      {renderIllustration(tileId)}
    </svg>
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
      viewBox="-2 -2 28 28"
      width="100%"
      height="100%"
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      {renderEdge(edge)}
    </svg>
  );
}

function strokeProps(fill = false) {
  return {
    fill: fill ? '#2a1f12' : 'none',
    stroke: '#2a1f12',
    strokeWidth: 1.6,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  };
}

function renderEdge(edge: ContactPlateEdge) {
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

function renderIllustration(tileId: ContactPlateTileId) {
  const s = strokeProps();
  switch (tileId) {
    case 'A': // Fenster
      return (
        <g {...s}>
          <rect x="10" y="10" width="28" height="28" rx="1.5" />
          <path d="M24 10v28M10 24h28" />
        </g>
      );
    case 'B': // Haus
      return (
        <g {...s}>
          <path d="M8 22 24 8l16 14" />
          <path d="M12 22v16h24V22" />
          <rect x="20" y="28" width="8" height="10" />
        </g>
      );
    case 'C': // Tannen
      return (
        <g {...s}>
          <path d="M24 6 14 20h6l-8 10h8l-6 10h20l-6-10h8l-8-10h6z" />
          <path d="M24 36v6" />
        </g>
      );
    case 'D': // Geschenk
      return (
        <g {...s}>
          <rect x="10" y="18" width="28" height="20" rx="1" />
          <path d="M10 26h28M24 18v20" />
          <path d="M18 18c0-4 3-7 6-7s6 3 6 7" />
        </g>
      );
    case 'E': // Schneeflocke
      return (
        <g {...s}>
          <path d="M24 8v32M10 16l28 16M10 32l28-16" />
          <path d="M24 14l-3-3M24 14l3-3M24 34l-3 3M24 34l3 3" />
          <path d="M14 18l-4 0M14 18l0-4M34 30l4 0M34 30l0 4" />
          <path d="M14 30l-4 0M14 30l0 4M34 18l4 0M34 18l0-4" />
        </g>
      );
    case 'F': // Glocke
      return (
        <g {...s}>
          <path d="M16 20c0-6 3.5-10 8-10s8 4 8 10c0 6 2 8 2 8H14s2-2 2-8z" />
          <path d="M20 38h8" />
          <circle cx="24" cy="8" r="2" fill="#2a1f12" stroke="none" />
        </g>
      );
    case 'G': // Tasse
      return (
        <g {...s}>
          <path d="M12 16h20v14a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" />
          <path d="M32 20h4a5 5 0 0 1 0 10h-4" />
          <path d="M10 40h24" />
        </g>
      );
    case 'H': // Uhr
      return (
        <g {...s}>
          <circle cx="24" cy="24" r="14" />
          <path d="M24 14v10l7 4" />
          <circle cx="24" cy="24" r="1.5" fill="#2a1f12" stroke="none" />
        </g>
      );
    case 'I': // Herz
      return (
        <path
          d="M24 38 12.5 26.5A7.5 7.5 0 0 1 24 15.5a7.5 7.5 0 0 1 11.5 11z"
          fill="none"
          stroke="#2a1f12"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      );
    default: {
      const _exhaustive: never = tileId;
      return _exhaustive;
    }
  }
}
