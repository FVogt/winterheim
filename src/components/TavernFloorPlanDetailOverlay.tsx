import type { StencilOrientation } from '../data/brassStencil';
import { TavernFloorPlanDrawing } from './TavernFloorPlanDrawing';

type TavernFloorPlanDetailOverlayProps = {
  stencilApplied: boolean;
  stencilOrientation: StencilOrientation;
  canApplyStencil: boolean;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onApplyStencil: () => void;
  onRemoveStencil: () => void;
  onClose: () => void;
};

export function TavernFloorPlanDetailOverlay({
  stencilApplied,
  stencilOrientation,
  canApplyStencil,
  onRotateLeft,
  onRotateRight,
  onApplyStencil,
  onRemoveStencil,
  onClose,
}: TavernFloorPlanDetailOverlayProps) {
  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Bauplan des Gasthauses"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel floor-plan-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Bauplan des Gasthauses</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="floor-plan-detail-overlay__parchment">
          <TavernFloorPlanDrawing
            className="floor-plan-detail-overlay__drawing"
            stencilOrientation={stencilApplied ? stencilOrientation : null}
          />
        </div>

        <div className="floor-plan-detail-overlay__controls">
          {stencilApplied ? (
            <>
              <div className="floor-plan-detail-overlay__rotate-row">
                <button
                  type="button"
                  className="overlay__primary floor-plan-detail-overlay__control"
                  onClick={onRotateLeft}
                  aria-label="Schablone nach links drehen"
                >
                  Nach links drehen
                </button>
                <button
                  type="button"
                  className="overlay__primary floor-plan-detail-overlay__control"
                  onClick={onRotateRight}
                  aria-label="Schablone nach rechts drehen"
                >
                  Nach rechts drehen
                </button>
              </div>
              <button
                type="button"
                className="dialogue-panel__topic floor-plan-detail-overlay__control"
                onClick={onRemoveStencil}
              >
                <span className="dialogue-panel__topic-label">
                  Schablone abnehmen
                </span>
              </button>
            </>
          ) : canApplyStencil ? (
            <button
              type="button"
              className="dialogue-panel__topic floor-plan-detail-overlay__control"
              onClick={onApplyStencil}
            >
              <span className="dialogue-panel__topic-label">
                Schablone auflegen
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
