import { useEffect, useState } from 'react';
import { publicUrl } from '../assets/publicUrl';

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

const DRAWER_BASE_SRC = publicUrl('scenes/drawer-base.webp');
const DRAWER_LETTER_SRC = publicUrl('scenes/drawer-letter.png');
const DRAWER_STENCIL_SRC = publicUrl('scenes/drawer-stencil.png');

const SECOND_LETTER_DESCRIPTION =
  'Ein Stück eines zerrissenen Briefes. Die ausgefranste Kante könnte zu einem anderen Briefstück passen.';

const BRASS_STENCIL_DESCRIPTION =
  'Eine quadratische Messingplatte mit fünf Aussparungen. Neben den Öffnungen sind die Buchstaben A bis E eingraviert. An einer Seite befindet sich eine kleine markierte Spitze.';

const INVESTIGATION_FILES_DESCRIPTION =
  "Mehrere sorgfältig beschriftete Akten. Darunter: 'Die verschwundenen Socken', 'Verdächtige Bewegungen am Kühlschrank' und 'Operation Kristallweizen'. Offenbar nimmt hier jemand seine Arbeit sehr ernst.";

const HOTSPOTS: ReadonlyArray<{
  id: FilingCabinetContentId;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}> = [
  {
    id: 'second-letter',
    label: 'Zweite Briefhälfte',
    x: 12,
    y: 6,
    width: 36,
    height: 44,
  },
  {
    id: 'brass-stencil',
    label: 'Messingschablone',
    x: 58,
    y: 3,
    width: 27,
    height: 44,
  },
  {
    id: 'investigation-files',
    label: 'Ermittlungsakten',
    x: 20,
    y: 51,
    width: 57,
    height: 40,
  },
];

function drawerIntroText(
  secondLetterTaken: boolean,
  brassStencilTaken: boolean,
): string {
  if (secondLetterTaken && brassStencilTaken) {
    return 'In der Schublade liegen nur noch die Ermittlungsakten.';
  }

  if (!secondLetterTaken && !brassStencilTaken) {
    return 'In der geöffneten Schublade liegen mehrere Dinge. Tippe auf eines, um es genauer zu untersuchen.';
  }

  if (!secondLetterTaken) {
    return 'In der geöffneten Schublade liegen noch die zweite Briefhälfte und die Ermittlungsakten. Tippe auf eines, um es genauer zu untersuchen.';
  }

  return 'In der geöffneten Schublade liegen noch die Messingschablone und die Ermittlungsakten. Tippe auf eines, um es genauer zu untersuchen.';
}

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

  useEffect(() => {
    if (selectedId === 'second-letter' && secondLetterTaken) {
      setSelectedId(null);
    } else if (selectedId === 'brass-stencil' && brassStencilTaken) {
      setSelectedId(null);
    }
  }, [selectedId, secondLetterTaken, brassStencilTaken]);

  const selectedDescription =
    selectedId === 'second-letter'
      ? SECOND_LETTER_DESCRIPTION
      : selectedId === 'brass-stencil'
        ? BRASS_STENCIL_DESCRIPTION
        : selectedId === 'investigation-files'
          ? INVESTIGATION_FILES_DESCRIPTION
          : null;

  const visibleHotspots = HOTSPOTS.filter((hotspot) => {
    if (hotspot.id === 'second-letter') {
      return !secondLetterTaken;
    }
    if (hotspot.id === 'brass-stencil') {
      return !brassStencilTaken;
    }
    return true;
  });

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
          {drawerIntroText(secondLetterTaken, brassStencilTaken)}
        </p>

        <div className="filing-cabinet-detail-overlay__stage">
          <img
            className="filing-cabinet-detail-overlay__layer"
            src={DRAWER_BASE_SRC}
            alt=""
            draggable={false}
          />
          {!secondLetterTaken ? (
            <img
              className="filing-cabinet-detail-overlay__layer"
              src={DRAWER_LETTER_SRC}
              alt=""
              draggable={false}
            />
          ) : null}
          {!brassStencilTaken ? (
            <img
              className="filing-cabinet-detail-overlay__layer"
              src={DRAWER_STENCIL_SRC}
              alt=""
              draggable={false}
            />
          ) : null}

          {visibleHotspots.map((hotspot) => {
            const isSelected = selectedId === hotspot.id;
            return (
              <button
                key={hotspot.id}
                type="button"
                className={[
                  'filing-cabinet-detail-overlay__hotspot',
                  isSelected
                    ? 'filing-cabinet-detail-overlay__hotspot--selected'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                  width: `${hotspot.width}%`,
                  height: `${hotspot.height}%`,
                }}
                aria-label={hotspot.label}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(hotspot.id)}
              />
            );
          })}
        </div>

        {selectedDescription ? (
          <div
            className="filing-cabinet-detail-overlay__detail"
            aria-live="polite"
          >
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
