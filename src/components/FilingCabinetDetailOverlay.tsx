import { useState } from 'react';

type FilingCabinetContentId =
  | 'second-letter'
  | 'brass-stencil'
  | 'investigation-files';

type FilingCabinetDetailOverlayProps = {
  secondLetterTaken: boolean;
  brassStencilTaken: boolean;
  onTakeSecondLetter: () => void;
  onTakeBrassStencil: () => void;
  onClose: () => void;
};

const SECOND_LETTER_DESCRIPTION =
  'Ein Stück eines zerrissenen Briefes. Die ausgefranste Kante könnte zu einem anderen Briefstück passen.';

const BRASS_STENCIL_DESCRIPTION =
  'Eine quadratische Messingplatte mit fünf Aussparungen. Neben den Öffnungen sind die Buchstaben A bis E eingraviert. An einer Seite befindet sich eine kleine markierte Spitze.';

const INVESTIGATION_FILES_DESCRIPTION =
  "Mehrere sorgfältig beschriftete Akten. Darunter: 'Die verschwundenen Socken', 'Verdächtige Bewegungen am Kühlschrank' und 'Operation Kristallweizen'. Offenbar nimmt hier jemand seine Arbeit sehr ernst.";

export function FilingCabinetDetailOverlay({
  secondLetterTaken,
  brassStencilTaken,
  onTakeSecondLetter,
  onTakeBrassStencil,
  onClose,
}: FilingCabinetDetailOverlayProps) {
  const [selectedId, setSelectedId] = useState<FilingCabinetContentId | null>(
    null,
  );

  const selectedDescription =
    selectedId === 'second-letter'
      ? SECOND_LETTER_DESCRIPTION
      : selectedId === 'brass-stencil'
        ? BRASS_STENCIL_DESCRIPTION
        : selectedId === 'investigation-files'
          ? INVESTIGATION_FILES_DESCRIPTION
          : null;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Aktenschrank"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel letter-tray-overlay filing-cabinet-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Aktenschrank</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <p className="letter-tray-overlay__intro">
          In der geöffneten Schublade liegen mehrere Dinge. Tippe auf eines, um
          es genauer zu untersuchen.
        </p>

        <div className="letter-tray-overlay__list">
          <button
            type="button"
            className={[
              'letter-tray-overlay__item',
              selectedId === 'second-letter'
                ? 'filing-cabinet-detail-overlay__item--selected'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => setSelectedId('second-letter')}
          >
            <span className="letter-tray-overlay__item-title">
              Zweite Briefhälfte
            </span>
            <span className="letter-tray-overlay__item-preview">
              {secondLetterTaken
                ? 'Bereits aufgenommen.'
                : 'Zerrissenes Briefstück.'}
            </span>
          </button>

          <button
            type="button"
            className={[
              'letter-tray-overlay__item',
              selectedId === 'brass-stencil'
                ? 'filing-cabinet-detail-overlay__item--selected'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => setSelectedId('brass-stencil')}
          >
            <span className="letter-tray-overlay__item-title">
              Messingschablone
            </span>
            <span className="letter-tray-overlay__item-preview">
              {brassStencilTaken
                ? 'Bereits aufgenommen.'
                : 'Messingplatte mit Aussparungen.'}
            </span>
          </button>

          <button
            type="button"
            className={[
              'letter-tray-overlay__item',
              selectedId === 'investigation-files'
                ? 'filing-cabinet-detail-overlay__item--selected'
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => setSelectedId('investigation-files')}
          >
            <span className="letter-tray-overlay__item-title">
              Ermittlungsakten
            </span>
            <span className="letter-tray-overlay__item-preview">
              Sorgfältig beschriftete Akten.
            </span>
          </button>
        </div>

        {selectedDescription ? (
          <div className="filing-cabinet-detail-overlay__detail" aria-live="polite">
            <p className="filing-cabinet-detail-overlay__detail-text">
              {selectedDescription}
            </p>

            {selectedId === 'second-letter' && !secondLetterTaken ? (
              <button
                type="button"
                className="dialogue-panel__topic filing-cabinet-detail-overlay__take"
                onClick={onTakeSecondLetter}
              >
                <span className="dialogue-panel__topic-label">Mitnehmen</span>
              </button>
            ) : null}

            {selectedId === 'brass-stencil' && !brassStencilTaken ? (
              <button
                type="button"
                className="dialogue-panel__topic filing-cabinet-detail-overlay__take"
                onClick={onTakeBrassStencil}
              >
                <span className="dialogue-panel__topic-label">Mitnehmen</span>
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
