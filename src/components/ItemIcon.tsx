import { FAMILY_PHOTO_IMAGE_SRC, type ItemId } from '../data/items';

type ItemIconProps = {
  itemId: ItemId;
  iconSrc: string;
  className?: string;
  alt?: string;
};

/**
 * Inventory / socket icon renderer.
 * Family photo uses a CSS wooden frame around the approved PNG
 * (not an external image reference inside an SVG loaded as img).
 */
export function ItemIcon({
  itemId,
  iconSrc,
  className,
  alt = '',
}: ItemIconProps) {
  if (itemId === 'family-photo') {
    return (
      <span
        className={['item-icon', 'item-icon--family-photo', className]
          .filter(Boolean)
          .join(' ')}
      >
        <span className="item-icon__family-frame" aria-hidden="true">
          <img
            className="item-icon__family-image"
            src={FAMILY_PHOTO_IMAGE_SRC}
            alt={alt}
            draggable={false}
          />
        </span>
      </span>
    );
  }

  return (
    <img
      className={className}
      src={iconSrc}
      alt={alt}
      draggable={false}
    />
  );
}
