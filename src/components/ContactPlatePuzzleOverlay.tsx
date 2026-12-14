import { useState } from 'react';
import {
  CONTACT_PLATE_CLUE_TEXT,
  CONTACT_PLATE_INSTRUCTIONS,
  CONTACT_PLATE_TILES,
  type ContactPlateBoard,
  type ContactPlateCell,
} from '../data/contactPlatePuzzle';
import {
  ContactPlateEdgeSymbol,
  ContactPlateIllustration,
} from './ContactPlateArt';

type ContactPlatePuzzleOverlayProps = {
  board: ContactPlateBoard;
  solved: boolean;
  feedback: string | null;
  onClose: () => void;
  onSwap: (indexA: number, indexB: number) => void;
  onRotate: (index: number, direction: -1 | 1) => void;
  onSubmit: () => void;
  onReadMessage?: (() => void) | null;
};

function cellLabel(cell: ContactPlateCell): string {
  return CONTACT_PLATE_TILES[cell.tileId].illustration;
}

export function ContactPlatePuzzleOverlay({
  board,
  solved,
  feedback,
  onClose,
  onSwap,
  onRotate,
  onSubmit,
  onReadMessage = null,
}: ContactPlatePuzzleOverlayProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePlateTap = (index: number) => {
    if (solved) {
      return;
    }

    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    onSwap(selectedIndex, index);
    setSelectedIndex(index);
  };

  const canRotate = !solved && selectedIndex !== null;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Magischer Bildbetrachter"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={[
          'overlay__panel',
          'contact-plate-overlay',
          solved ? 'contact-plate-overlay--solved' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="overlay__header">
          <h2 className="overlay__title">Magischer Bildbetrachter</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <div className="contact-plate-overlay__scroll">
          <p className="contact-plate-overlay__intro">
            {CONTACT_PLATE_INSTRUCTIONS}
          </p>

          <aside
            className="contact-plate-overlay__clues"
            aria-label="Bildreste"
          >
            <p className="contact-plate-overlay__clue-text">
              {CONTACT_PLATE_CLUE_TEXT}
            </p>
            <div className="contact-plate-overlay__clue-visual" aria-hidden="true">
              <div className="contact-plate-overlay__clue-slot">
                <span className="contact-plate-overlay__clue-slot-label">
                  Oben links
                </span>
                <div className="contact-plate-overlay__clue-plate">
                  <ContactPlateIllustration tileId="A" />
                </div>
              </div>
              <div className="contact-plate-overlay__clue-slot">
                <span className="contact-plate-overlay__clue-slot-label">
                  Oben Mitte
                </span>
                <div className="contact-plate-overlay__clue-plate">
                  <ContactPlateIllustration tileId="B" />
                </div>
              </div>
              <div className="contact-plate-overlay__clue-slot contact-plate-overlay__clue-slot--unknown">
                <span className="contact-plate-overlay__clue-slot-label">?</span>
              </div>
            </div>
          </aside>

          <div
            className="contact-plate-overlay__viewer"
            aria-label="Bildplatten"
          >
            <div className="contact-plate-overlay__frame">
              <div className="contact-plate-overlay__board" role="grid">
                {board.map((cell, index) => {
                  const baseEdges = CONTACT_PLATE_TILES[cell.tileId].edges;
                  const isSelected = selectedIndex === index;
                  const upright = { transform: `rotate(${-cell.rotation}deg)` };
                  return (
                    <button
                      key={`${cell.tileId}-${index}`}
                      type="button"
                      role="gridcell"
                      className={[
                        'contact-plate-overlay__plate',
                        isSelected
                          ? 'contact-plate-overlay__plate--selected'
                          : '',
                        solved ? 'contact-plate-overlay__plate--solved' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-label={cellLabel(cell)}
                      aria-pressed={isSelected}
                      disabled={solved}
                      onClick={() => handlePlateTap(index)}
                    >
                      <span
                        className="contact-plate-overlay__plate-rotate"
                        style={{ transform: `rotate(${cell.rotation}deg)` }}
                      >
                        <span className="contact-plate-overlay__plate-glass">
                          <ContactPlateIllustration
                            tileId={cell.tileId}
                            className="contact-plate-overlay__illustration"
                          />

                          <span
                            className="contact-plate-overlay__edge contact-plate-overlay__edge--n"
                            aria-hidden="true"
                          >
                            <span style={upright}>
                              <ContactPlateEdgeSymbol edge={baseEdges[0]} />
                            </span>
                          </span>
                          <span
                            className="contact-plate-overlay__edge contact-plate-overlay__edge--e"
                            aria-hidden="true"
                          >
                            <span style={upright}>
                              <ContactPlateEdgeSymbol edge={baseEdges[1]} />
                            </span>
                          </span>
                          <span
                            className="contact-plate-overlay__edge contact-plate-overlay__edge--s"
                            aria-hidden="true"
                          >
                            <span style={upright}>
                              <ContactPlateEdgeSymbol edge={baseEdges[2]} />
                            </span>
                          </span>
                          <span
                            className="contact-plate-overlay__edge contact-plate-overlay__edge--w"
                            aria-hidden="true"
                          >
                            <span style={upright}>
                              <ContactPlateEdgeSymbol edge={baseEdges[3]} />
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {!solved ? (
            <div className="contact-plate-overlay__controls">
              <div className="contact-plate-overlay__rotate-row">
                <button
                  type="button"
                  className="contact-plate-overlay__rotate-btn"
                  disabled={!canRotate}
                  onClick={() => {
                    if (selectedIndex !== null) {
                      onRotate(selectedIndex, -1);
                    }
                  }}
                >
                  Nach links drehen
                </button>
                <button
                  type="button"
                  className="contact-plate-overlay__rotate-btn"
                  disabled={!canRotate}
                  onClick={() => {
                    if (selectedIndex !== null) {
                      onRotate(selectedIndex, 1);
                    }
                  }}
                >
                  Nach rechts drehen
                </button>
              </div>
              <button
                type="button"
                className="overlay__primary"
                onClick={onSubmit}
              >
                Anordnung überprüfen
              </button>
            </div>
          ) : null}

          {feedback ? (
            <p
              className={[
                'contact-plate-overlay__feedback',
                solved ? 'contact-plate-overlay__feedback--success' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="status"
            >
              {feedback}
            </p>
          ) : null}

          {solved && onReadMessage ? (
            <button
              type="button"
              className="overlay__primary"
              onClick={onReadMessage}
            >
              Nachricht lesen
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
