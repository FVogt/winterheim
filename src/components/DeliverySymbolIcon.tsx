import type { TavernDeliverySymbolId } from '../data/tavernDeliverySymbols';

type DeliverySymbolIconProps = {
  symbolId: TavernDeliverySymbolId;
  title?: string;
  className?: string;
};

/**
 * Deterministic monochrome SVG glyphs for tavern delivery symbols.
 * Avoids platform-colored emoji rendering.
 */
export function DeliverySymbolIcon({
  symbolId,
  title,
  className,
}: DeliverySymbolIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1.35rem"
      height="1.35rem"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {renderSymbol(symbolId)}
    </svg>
  );
}

function renderSymbol(symbolId: TavernDeliverySymbolId) {
  switch (symbolId) {
    case 'crescent':
      return (
        <path
          d="M15.2 4.2a8.2 8.2 0 1 0 0 15.6 7 7 0 1 1 0-15.6z"
          fill="#3b2a18"
        />
      );
    case 'heart':
      return (
        <path
          d="M12 20.2 4.8 13A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 7.2 6.4z"
          fill="#3b2a18"
        />
      );
    case 'star':
      return (
        <path
          d="M12 3.2 14.4 9.1 20.8 9.4 15.8 13.4 17.5 19.8 12 16.4 6.5 19.8 8.2 13.4 3.2 9.4 9.6 9.1z"
          fill="#3b2a18"
        />
      );
    case 'spade':
      return (
        <g fill="#3b2a18">
          <path d="M12 3.2c3.6 3.2 7.2 6.4 7.2 9.4a4.1 4.1 0 0 1-7.2 2.7 4.1 4.1 0 0 1-7.2-2.7c0-3 3.6-6.2 7.2-9.4z" />
          <path d="M10.4 15.2 9.2 20.4h5.6l-1.2-5.2z" />
        </g>
      );
    case 'club':
      return (
        <g fill="#3b2a18">
          <circle cx="12" cy="7.2" r="3.1" />
          <circle cx="7.6" cy="11.6" r="3.1" />
          <circle cx="16.4" cy="11.6" r="3.1" />
          <path d="M10.6 13.4 9.4 20.2h5.2l-1.2-6.8z" />
        </g>
      );
    case 'sun':
      return (
        <g fill="#3b2a18">
          <circle cx="12" cy="12" r="3.4" />
          <g stroke="#3b2a18" strokeWidth="1.6" strokeLinecap="round" fill="none">
            <path d="M12 3.2v2.4M12 18.4v2.4M3.2 12h2.4M18.4 12h2.4M5.8 5.8l1.7 1.7M16.5 16.5l1.7 1.7M18.2 5.8l-1.7 1.7M7.5 16.5l-1.7 1.7" />
          </g>
        </g>
      );
    case 'flower':
      return (
        <g fill="#3b2a18">
          <circle cx="12" cy="6.4" r="2.5" />
          <circle cx="16.8" cy="9.6" r="2.5" />
          <circle cx="15.2" cy="15.2" r="2.5" />
          <circle cx="8.8" cy="15.2" r="2.5" />
          <circle cx="7.2" cy="9.6" r="2.5" />
          <circle cx="12" cy="11.2" r="1.6" />
        </g>
      );
    case 'diamond':
      return (
        <path
          d="M12 3.6 20.4 12 12 20.4 3.6 12z"
          fill="none"
          stroke="#3b2a18"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
    default: {
      const _exhaustive: never = symbolId;
      return _exhaustive;
    }
  }
}
