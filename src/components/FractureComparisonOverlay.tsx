import {
  NEGATIVE_COMPARISON_TEXT,
  POSITIVE_COMPARISON_TEXT,
} from '../data/fractureGeometry';
import {
  MatchingFractureComparisonSvg,
  MismatchedFractureComparisonSvg,
} from './FractureSvgs';

type FractureComparisonOverlayProps = {
  variant: 'match' | 'mismatch';
  onClose: () => void;
};

export function FractureComparisonOverlay({
  variant,
  onClose,
}: FractureComparisonOverlayProps) {
  const isMatch = variant === 'match';

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={isMatch ? 'Passender Bruchvergleich' : 'Nicht passender Vergleich'}
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel fracture-comparison-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">
            {isMatch ? 'Bruchvergleich' : 'Werkzeugvergleich'}
          </h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="fracture-comparison-overlay__body">
          {isMatch ? (
            <MatchingFractureComparisonSvg className="fracture-comparison-overlay__art" />
          ) : (
            <MismatchedFractureComparisonSvg className="fracture-comparison-overlay__art" />
          )}
          <p className="fracture-comparison-overlay__text">
            {isMatch ? POSITIVE_COMPARISON_TEXT : NEGATIVE_COMPARISON_TEXT}
          </p>
        </div>
      </div>
    </div>
  );
}
