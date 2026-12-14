import { useState } from 'react';
import {
  TAVERN_SYMBOL_LOCK_INCORRECT_FEEDBACK,
  TAVERN_SYMBOL_LOCK_SUCCESS_FEEDBACK,
  type TavernSymbolLockWheels,
} from '../data/tavernSymbolLock';
import { TavernSymbolLockPreview } from './TavernSymbolLockPreview';

type BookshelfSideDetailOverlayProps = {
  mechanismDiscovered: boolean;
  lockSolved: boolean;
  wheels: TavernSymbolLockWheels;
  onRevealMechanism: () => void;
  onStepWheel: (index: number, direction: -1 | 1) => void;
  onConfirmLock: () => boolean;
  onClose: () => void;
};

const CONCEALED_DESCRIPTION =
  'Eine kleine Messingverzierung sitzt in der Mitte der Holzvertäfelung. Sie scheint beweglich zu sein.';

const REVEAL_FEEDBACK =
  'Mit einem leisen Klicken bewegt sich ein Teil der Holzvertäfelung. Dahinter kommt ein merkwürdiges Schloss mit fünf Symbolrädern zum Vorschein.';

const REVEALED_IDLE_DESCRIPTION =
  'Hinter der geöffneten Holzabdeckung liegt ein Messingschloss mit fünf Symbolrädern.';

const SOLVED_IDLE_DESCRIPTION =
  'Das Bücherregal wurde entriegelt. Dahinter befindet sich ein geheimer Durchgang.';

export function BookshelfSideDetailOverlay({
  mechanismDiscovered,
  lockSolved,
  wheels,
  onRevealMechanism,
  onStepWheel,
  onConfirmLock,
  onClose,
}: BookshelfSideDetailOverlayProps) {
  const [showRevealFeedback, setShowRevealFeedback] = useState(false);
  const [showSolveFeedback, setShowSolveFeedback] = useState(false);
  const [incorrectFeedback, setIncorrectFeedback] = useState<string | null>(
    null,
  );

  const description = !mechanismDiscovered
    ? CONCEALED_DESCRIPTION
    : showRevealFeedback
      ? REVEAL_FEEDBACK
      : lockSolved
        ? showSolveFeedback
          ? TAVERN_SYMBOL_LOCK_SUCCESS_FEEDBACK
          : SOLVED_IDLE_DESCRIPTION
        : REVEALED_IDLE_DESCRIPTION;

  const handleReveal = () => {
    if (mechanismDiscovered) {
      return;
    }
    setShowRevealFeedback(true);
    onRevealMechanism();
  };

  const handleStepWheel = (index: number, direction: -1 | 1) => {
    if (lockSolved) {
      return;
    }
    setIncorrectFeedback(null);
    onStepWheel(index, direction);
  };

  const handleConfirm = () => {
    if (lockSolved) {
      return;
    }
    const solved = onConfirmLock();
    if (solved) {
      setIncorrectFeedback(null);
      setShowSolveFeedback(true);
      return;
    }
    setIncorrectFeedback(TAVERN_SYMBOL_LOCK_INCORRECT_FEEDBACK);
  };

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Seitenwand des Bücherregals"
    >
      <div className="overlay__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="overlay__panel bookshelf-side-detail-overlay">
        <div className="overlay__header">
          <h2 className="overlay__title">Seitenwand des Bücherregals</h2>
          <button
            type="button"
            className="overlay__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            Schließen
          </button>
        </div>

        <p
          className="bookshelf-side-detail-overlay__description"
          aria-live="polite"
        >
          {description}
        </p>

        <div
          className={[
            'bookshelf-side-detail-overlay__panel',
            mechanismDiscovered
              ? 'bookshelf-side-detail-overlay__panel--revealed'
              : '',
            lockSolved
              ? 'bookshelf-side-detail-overlay__panel--solved'
              : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <BookshelfSidePanelSvg revealed={mechanismDiscovered} />

          {!mechanismDiscovered ? (
            <button
              type="button"
              className="bookshelf-side-detail-overlay__ornament-hit"
              onClick={handleReveal}
              aria-label="Messingverzierung drehen"
            />
          ) : (
            <div className="bookshelf-side-detail-overlay__lock-slot">
              <TavernSymbolLockPreview
                symbols={wheels}
                interactive
                solved={lockSolved}
                onStepWheel={handleStepWheel}
                onConfirm={handleConfirm}
              />
            </div>
          )}
        </div>

        {!mechanismDiscovered ? (
          <button
            type="button"
            className="dialogue-panel__topic bookshelf-side-detail-overlay__action"
            onClick={handleReveal}
          >
            <span className="dialogue-panel__topic-label">
              Messingverzierung drehen
            </span>
          </button>
        ) : incorrectFeedback ? (
          <p
            className="bookshelf-side-detail-overlay__feedback"
            aria-live="polite"
          >
            {incorrectFeedback}
          </p>
        ) : (
          <p
            className="bookshelf-side-detail-overlay__feedback bookshelf-side-detail-overlay__feedback--placeholder"
            aria-hidden="true"
          >
            &nbsp;
          </p>
        )}
      </div>
    </div>
  );
}

function BookshelfSidePanelSvg({ revealed }: { revealed: boolean }) {
  return (
    <svg
      className="bookshelf-side-detail-overlay__drawing"
      viewBox="0 0 280 220"
      role="img"
      aria-label={
        revealed
          ? 'Geöffnete Holzvertäfelung mit Symbolschloss'
          : 'Holzvertäfelung mit Messingverzierung'
      }
    >
      <defs>
        <linearGradient id="bookshelf-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6a4528" />
          <stop offset="45%" stopColor="#4f321c" />
          <stop offset="100%" stopColor="#3a2414" />
        </linearGradient>
        <linearGradient id="bookshelf-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4b06a" />
          <stop offset="55%" stopColor="#b0894a" />
          <stop offset="100%" stopColor="#8a6a32" />
        </linearGradient>
        <pattern
          id="bookshelf-grain"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 6 H12" stroke="rgba(20,10,0,0.18)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect
        x="8"
        y="8"
        width="264"
        height="204"
        rx="8"
        fill="url(#bookshelf-wood)"
        stroke="#2a180e"
        strokeWidth="3"
      />
      <rect
        x="8"
        y="8"
        width="264"
        height="204"
        rx="8"
        fill="url(#bookshelf-grain)"
        opacity="0.55"
      />
      <rect
        x="18"
        y="18"
        width="244"
        height="184"
        rx="4"
        fill="none"
        stroke="rgba(210, 180, 130, 0.22)"
        strokeWidth="2"
      />

      <rect
        x="70"
        y="48"
        width="140"
        height="124"
        rx="3"
        fill="#24160d"
        stroke="#1a1008"
        strokeWidth="1.5"
        opacity={revealed ? 1 : 0}
      />

      <g
        className={
          revealed
            ? 'bookshelf-side-detail-overlay__cover bookshelf-side-detail-overlay__cover--open'
            : 'bookshelf-side-detail-overlay__cover'
        }
      >
        <rect
          x="78"
          y="58"
          width="124"
          height="104"
          rx="3"
          fill="#51341f"
          stroke="rgba(30, 18, 8, 0.35)"
          strokeWidth="1.2"
        />
        <path
          d="M86 70 H194 M86 92 H194 M86 114 H194 M86 136 H194"
          stroke="rgba(20,10,0,0.16)"
          strokeWidth="1"
        />
      </g>

      {revealed ? (
        <g transform="translate(214 42)">
          <BrassOrnament scale={0.7} />
        </g>
      ) : (
        <g transform="translate(140 110)">
          <BrassOrnament />
        </g>
      )}
    </svg>
  );
}

function BrassOrnament({ scale = 1 }: { scale?: number }) {
  const r = 22 * scale;
  return (
    <g>
      <circle
        r={r + 4}
        fill="none"
        stroke="rgba(0,0,0,0.25)"
        strokeWidth="3"
      />
      <circle
        r={r}
        fill="url(#bookshelf-brass)"
        stroke="#6f5424"
        strokeWidth="2"
      />
      <circle
        r={r * 0.55}
        fill="none"
        stroke="#f0d9a0"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path
        d={`M0 ${-r * 0.7} L${r * 0.18} ${-r * 0.12} L0 ${-r * 0.28} L${-r * 0.18} ${-r * 0.12} Z`}
        fill="#5a4020"
      />
      <circle r={3.2 * scale} fill="#5a4020" />
    </g>
  );
}
